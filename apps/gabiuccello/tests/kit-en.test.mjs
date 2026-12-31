// La venta en inglés de punta a punta: checkout, entrega, mails, seguimiento y páginas generadas.
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";
import { _resetMemoria, store } from "../api/_lib/store.js";
import { correrSeguimiento } from "../api/_lib/seguimiento.js";
import { linkBaja } from "../api/_lib/mails.js";
import { EXTRAS, KIT, PACKS, activos } from "../api/_lib/catalogo.js";

const DIA = 86400e3;
const ES = /[áéíóúñ¿¡]|\b(kit está|tu proyecto|para que|pedidos|sesión|gracias)\b/i;
let mock, sitio;
before(async () => { mock = await iniciarMock(); envDePrueba(mock.url, "memory"); sitio = await iniciarSitio(); });
after(async () => { await sitio.cerrar(); await mock.cerrar(); });
beforeEach(() => {
  _resetMemoria();
  for (const k of ["sesiones", "usuarios", "idem", "repos", "colaboradores"]) mock.st[k].clear();
  for (const k of ["checkouts", "invitaciones", "mails", "generados"]) mock.st[k].length = 0;
  process.env.EXTRAS_ACTIVOS = "sesion,marketing,video,cerebro,ecommerce";
  process.env.CLIENTE_CODIGO = ""; process.env.CLIENTE_BENEFICIO = "";
  mock.st.usuarios.set("buyer-dev", { login: "Buyer-Dev", type: "User" });
});
const get = async p => { const r = await fetch(sitio.url + p); return { status: r.status, body: await r.json() }; };
const post = async (p, d) => { const r = await fetch(sitio.url + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); return { status: r.status, body: await r.json() }; };
const pagina = f => fs.readFile(new URL(`../${f}`, import.meta.url), "utf8");
const pagar = url => {
  const s = mock.st.sesiones.get(url.split("/").pop());
  Object.assign(s, { status: "complete", payment_status: "paid", customer_details: { email: "buyer@example.test" } });
  return s;
};
const comprar = async extras => {
  const r = await post("/api/checkout", { extras, lang: "en" });
  assert.equal(r.status, 200);
  const s = pagar(r.body.url);
  const ok = await post("/api/github-usuario", { session_id: s.id, github: "buyer-dev" });
  assert.equal(ok.status, 200);
  return { s, ok, rec: await store().get(`stripe:${s.id}`) };
};
const mailsEnIngles = () => { for (const m of mock.st.mails) { assert.doesNotMatch(m.subject + m.text + (m.html || ""), ES); assert.doesNotMatch(m.subject + m.text, /—|undefined|null|NaN/); } };

test("EN: el checkout sale en inglés, con el kit y la sesión", async () => {
  await comprar(["sesion"]);
  const f = mock.st.checkouts[0];
  assert.equal(f.locale, "en");
  assert.equal(f["metadata[lang]"], "en");
  assert.match(f.success_url, /\/framework\/thanks\.html\?session_id=/);
  assert.match(f.cancel_url, /\/en\/kit\//);
  assert.deepEqual([0, 1].map(i => [f[`line_items[${i}][price_data][product_data][name]`], f[`line_items[${i}][price_data][unit_amount]`]]), [["Build with AI Kit", "5000"], ["1-hour 1:1 session", "5000"]]);
});

test("EN: el kit con packs cobra el precio con descuento y entrega las plantillas en inglés", async () => {
  const { s, ok, rec } = await comprar(["marketing", "ecommerce"]);
  const f = mock.st.checkouts[0];
  assert.deepEqual([0, 1, 2].map(n => [f[`line_items[${n}][price_data][product_data][name]`], f[`line_items[${n}][price_data][unit_amount]`]]),
    [["Build with AI Kit", "5000"], ["Marketing Pack", "500"], ["Ecommerce Pack", "500"]]);
  assert.deepEqual(rec.packs, ["marketing", "ecommerce"]);
  assert.deepEqual(mock.st.generados.map(g => g.plantilla.split("/").pop()), ["code-framework-en", "code-framework-pack-marketing-en", "code-framework-pack-ecommerce-en"]);
  assert.equal(rec.packs_entrega.marketing.repo, "dueno/marketing-pack-buyer-dev");
  assert.equal(rec.packs_entrega.ecommerce.repo, "dueno/ecommerce-pack-buyer-dev");
  assert.deepEqual(ok.body.ofertas.map(o => o.id), activos(true).filter(id => !["sesion", "marketing", "ecommerce"].includes(id)));
  assert.doesNotMatch(JSON.stringify([ok.body.packs, ok.body.ofertas]), ES);
  mailsEnIngles();
  assert.ok(mock.st.mails.some(m => /Marketing Pack/.test(m.text) && /Ecommerce Pack/.test(m.text)));
  assert.equal((await get(`/api/pago?session_id=${s.id}`)).body.packs.length, 2);
});

test("EN: el pack suelto vuelve a la página en inglés y se entrega", async () => {
  const r = await post("/api/checkout", { pack: "cerebro", lang: "en" });
  assert.equal(r.status, 200);
  const f = mock.st.checkouts[0];
  assert.match(f.success_url, /\/framework\/pack-en\.html\?session_id=/);
  assert.equal(f["line_items[0][price_data][unit_amount]"], "900");
  const s = pagar(r.body.url);
  assert.equal((await post("/api/github-usuario", { session_id: s.id, github: "buyer-dev" })).status, 200);
  assert.deepEqual(mock.st.generados.map(g => g.plantilla.split("/").pop()), ["code-framework-pack-cerebro-en"]);
  assert.ok(mock.st.mails.length >= 1);
  assert.ok(mock.st.mails.some(m => m.text.includes("/framework/pack-en.html") || /second-brain-buyer-dev/.test(m.text)));
  mailsEnIngles();
});

test("EN: la Fábrica de videos se cobra y se entrega en inglés", { skip: !EXTRAS.video.activoEn }, async () => {
  const { rec } = await comprar(["video"]);
  assert.equal(mock.st.checkouts[0]["line_items[1][price_data][product_data][name]"], "Viral Video Factory");
  assert.equal(mock.st.checkouts[0]["line_items[1][price_data][unit_amount]"], "900");
  assert.equal(rec.packs_entrega.video.repo, "dueno/video-factory-buyer-dev");
  assert.ok(mock.st.generados.some(g => g.plantilla.endsWith("/code-framework-pack-video-en")));
  mailsEnIngles();
  assert.equal((await post("/api/checkout", { pack: "video", lang: "en" })).status, 200);
  assert.equal(mock.st.checkouts.at(-1)["line_items[0][price_data][unit_amount]"], "1500");
});

test("EN: un pack apagado en inglés no se vende, ni con el kit ni suelto", async () => {
  for (const id of PACKS.filter(x => !EXTRAS[x].activoEn)) {
    for (const b of [{ extras: [id] }, { pack: id }]) assert.equal((await post("/api/checkout", { ...b, lang: "en" })).status, 400, id);
  }
  assert.equal(mock.st.checkouts.length, 0);
});

test("EN: el Black del mes sale en inglés y cobra el precio del mail", async () => {
  const cuando = Date.now() - 30 * DIA;
  await store().insertIfAbsent({ id: "stripe:cs_test_black", medio: "stripe", pago_id: "cs_test_black", producto: "framework", idioma: "en", sesion: true, packs: ["marketing"],
    email: "buyer@example.test", github_usuario: "dev", copia_repo: "dueno/build-with-ai-kit-dev", invitacion_estado: "enviada", mails: {}, creado_en: new Date(cuando).toISOString() });
  const black = () => mock.st.mails.find(m => m.text.includes("/api/black?"));
  for (let n = 0; n < 12 && !black(); n++) {
    await correrSeguimiento(Date.now() + n * 3600e3);
    const r = await store().get("stripe:cs_test_black");
    await store().patch(r.id, { mails: Object.fromEntries(Object.entries(r.mails).map(([k, m]) => [k, { ...m, enviado_en: new Date(cuando).toISOString() }])) });
  }
  assert.ok(black(), "no salió el mail");
  assert.match(black().subject, /33% off/);
  assert.doesNotMatch(black().text, /Marketing Pack/);
  assert.equal(/Viral Video Factory: USD 10 instead of USD 15/.test(black().text), EXTRAS.video.activoEn);
  mailsEnIngles();
  const link = new URL(black().text.match(/https?:\S+\/api\/black\?\S+p=cerebro\S*/)[0]);
  const r = await fetch(sitio.url + link.pathname + link.search, { redirect: "manual" });
  assert.equal(r.status, 303);
  const f = mock.st.checkouts.at(-1);
  assert.equal(f["line_items[0][price_data][unit_amount]"], "600");
  assert.equal(f.locale, "en");
  assert.match(f.success_url, /pack-en\.html/);
  assert.match(f.cancel_url, /\/en\/kit\//);
});

test("EN: entrega la copia de la plantilla en inglés y los mails salen en inglés", async () => {
  const { s, ok, rec } = await comprar(["sesion"]);
  assert.equal(rec.idioma, "en");
  assert.equal(rec.copia_repo, "dueno/build-with-ai-kit-buyer-dev");
  assert.match(mock.st.generados[0].plantilla, /\/code-framework-en$/);
  assert.deepEqual(ok.body.ofertas.map(o => o.id), activos(true).filter(id => id !== "sesion"));
  assert.equal(ok.body.agenda, "https://agenda.test/sesion");
  assert.ok(mock.st.mails.length >= 2);
  mailsEnIngles();
  assert.equal((await get(`/api/pago?session_id=${s.id}`)).body.pagado, true);
});

test("EN: el seguimiento va en inglés y ofrece solo los packs que se venden", async () => {
  const cuando = Date.parse("2027-01-04T15:00:00Z");
  const { rec } = await store().insertIfAbsent({ id: "stripe:cs_test_en", medio: "stripe", pago_id: "cs_test_en", producto: "framework", idioma: "en", sesion: false, packs: [],
    email: "buyer@example.test", github_usuario: "dev", copia_repo: "dueno/build-with-ai-kit-dev", invitacion_estado: "enviada", mails: {}, creado_en: new Date(cuando).toISOString() });
  for (let d = 0; d <= 59; d++) {
    await correrSeguimiento(cuando + d * DIA + 3600e3);
    const r = await store().get(rec.id);
    await store().patch(rec.id, { mails: Object.fromEntries(Object.entries(r.mails).map(([t, m]) => [t, m.dia === undefined ? { ...m, dia: d, enviado_en: new Date(cuando + d * DIA + 3600e3).toISOString() } : m])) });
  }
  assert.ok(mock.st.mails.length >= 3);
  mailsEnIngles();
  assert.ok(mock.st.mails.some(m => /Marketing Pack/.test(m.text)));
  if (!EXTRAS.video.activoEn) for (const m of mock.st.mails) assert.doesNotMatch(m.text, /Viral Video/);
  const baja = await (await fetch(sitio.url + new URL(linkBaja(rec)).pathname + new URL(linkBaja(rec)).search)).text();
  assert.match(baja, /<html lang="en"/);
  assert.doesNotMatch(baja, ES);
});

test("EN: la sesión suelta comprada en inglés avisa el idioma", async () => {
  mock.st.sesiones.set("cs_test_sesioneningles00001", { id: "cs_test_sesioneningles00001", object: "checkout.session", status: "complete", payment_status: "paid", amount_total: 15000, currency: "usd",
    payment_link: "plink_sesion", client_reference_id: "en", created: Math.floor(Date.now() / 1000), customer_details: { email: "buyer@example.test" } });
  assert.equal((await get("/api/pago?tipo=sesion&session_id=cs_test_sesioneningles00001")).body.idioma, "en");
});

test("EN: la landing cobra lo mismo que el servidor, con los mismos packs y sin pesos", async () => {
  const html = await pagina("en/kit/index.html");
  const C = new Function(`return ${html.match(/const CONFIG = (\{[\s\S]*?\n\});/)[1]}`)();
  assert.equal(C.kit, KIT.usd);
  assert.deepEqual(C.extras.map(x => [x.id, x.usd, x.despues, x.activo, x.nombre]).sort(),
    Object.entries(EXTRAS).map(([id, x]) => [id, x.usdConKit ?? x.usd, x.usdConKit ? x.usd : undefined, x.activoEn, id === "sesion" ? "1-hour 1:1 session with me" : x.nombreEn]).sort());
  assert.equal(/Viral Video Factory USD/.test(html), EXTRAS.video.activoEn);
  assert.doesNotMatch(html, /Mercado Pago|data-checkout-ars>|buy\.stripe\.com/);
  assert.match(html, /JSON\.stringify\(\{ extras, lang: "en" \}\)/);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(ld["@graph"].find(x => x["@type"] === "FAQPage").mainEntity.map(q => [q.name, q.acceptedAnswer.text]),
    [...html.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m => [m[1], m[2]]));
});

test("Kit ES y EN: hreflang recíproco y vibe coding en el título", async () => {
  const tags = h => [...h.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]]);
  const [es, en] = [await pagina("kit-construi-con-ia/index.html"), await pagina("en/kit/index.html")];
  assert.equal(tags(es).length, 3);
  assert.deepEqual(tags(es), tags(en));
  for (const h of [es, en]) assert.match(h.match(/<title>(.*?)<\/title>/)[1], /vibe coding/i);
});

test("Blog: todos los artículos llevan un banner del kit en su idioma", async () => {
  for (const [dir, url] of [["blog", "/kit-construi-con-ia/"], ["en/blog", "/en/kit/"]]) {
    for (const d of await fs.readdir(new URL(`../${dir}/`, import.meta.url), { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const h = await pagina(`${dir}/${d.name}/index.html`).catch(() => "");
      if (!h.includes('<article class="post">')) continue;
      assert.equal(h.split('class="kitb"').length, 2, d.name);
      assert.ok(h.includes(`${url}?utm_source=blog`) && h.includes("utm_content=banner"), d.name);
    }
  }
});

test("la landing en inglés muestra los testimonios con subtítulos en inglés", async () => {
  const rutas = [...new Set((await pagina("en/kit/index.html")).match(/\/assets\/testimonios\/[\w-]+\.(mp4|jpg)/g))];
  assert.equal(rutas.length, 6);
  for (const r of rutas) {
    assert.match(r, /-en\.(mp4|jpg)$/);
    assert.ok((await fs.stat(new URL(`..${r}`, import.meta.url))).size > 10000, r);
  }
});

test("EN: las páginas de compra generadas no tienen textos en español", async () => {
  for (const f of ["framework/thanks.html", "framework/pack-en.html", "en/kit/index.html"]) {
    const vis = (await pagina(f)).replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\s\/\/ .*$/gm, "");
    assert.deepEqual(vis.split("\n").filter(l => /[áéíóúñ¿¡]/i.test(l) && !/hreflang|Español|Hacé tu pedido|Andrés|SIN SEÑAL/.test(l)).map(l => l.trim().slice(0, 160)), [], f);
  }
});
