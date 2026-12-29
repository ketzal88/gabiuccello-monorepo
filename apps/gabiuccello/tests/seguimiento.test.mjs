// Seguimiento a compradores: qué mail sale cada día, a quién y con qué oferta.
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import Stripe from "stripe";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";
import { _resetMemoria, store } from "../api/_lib/store.js";
import { correrSeguimiento, esHabil } from "../api/_lib/seguimiento.js";
import { linkBaja, ofertaSesionCliente } from "../api/_lib/mails.js";

const DIA = 86400e3;
const COMPRA = Date.parse("2027-01-04T15:00:00Z"); // lunes
const dia = n => COMPRA + n * DIA + 3600e3;
let mock, sitio, n = 0;

before(async () => { mock = await iniciarMock(); envDePrueba(mock.url, "memory"); sitio = await iniciarSitio(); });
after(async () => { await sitio.cerrar(); await mock.cerrar(); });
beforeEach(() => {
  _resetMemoria(); mock.st.mails.length = 0; mock.st.idem.clear();
  process.env.EXTRAS_ACTIVOS = "sesion,marketing,cerebro,ecommerce";
  process.env.CRON_SECRET = "cron_test"; process.env.CLIENTE_CODIGO = ""; process.env.CLIENTE_BENEFICIO = "";
});

const compra = async (campos = {}) => {
  const pago = `cs_test_${String(++n).padStart(16, "0")}`, cuando = new Date(COMPRA).toISOString();
  const { rec } = await store().insertIfAbsent({ id: `stripe:${pago}`, medio: "stripe", pago_id: pago, producto: "framework", sesion: false, packs: [],
    email: "comprador@ejemplo.test", github_usuario: "dev", copia_repo: "dueno/code-framework-dev", invitacion_estado: "enviada", mails: {}, creado_en: cuando, ...campos });
  return rec;
};
// El registro anota la hora real de envío: acá se corrige para simular el paso de los días.
const correrHasta = async (hasta) => {
  const salidas = [];
  for (let d = 0; d <= hasta; d++) {
    const antes = mock.st.mails.length;
    await correrSeguimiento(dia(d));
    for (const r of await store().desde("2000")) {
      const mails = Object.fromEntries(Object.entries(r.mails).map(([t, m]) => [t, m.dia === undefined ? { ...m, dia: d, enviado_en: new Date(dia(d)).toISOString() } : m]));
      await store().patch(r.id, { mails });
    }
    for (const m of mock.st.mails.slice(antes)) salidas.push([d, m.subject]);
  }
  return salidas;
};
const limpio = () => { for (const m of mock.st.mails) assert.doesNotMatch(m.text + m.subject, /—|undefined|null|NaN/); };

test("Recorrido completo de quien compró solo el kit: un mail por fecha, en días hábiles", async () => {
  await compra();
  const s = await correrHasta(59);
  assert.deepEqual(s.map(x => x[1]), ["Una semana con el kit", "Los packs que le faltan a tu kit", "¿Qué armaste con el kit?", "Una idea para tu próximo proyecto"]);
  assert.deepEqual(s.map(x => x[0]), [7, 14, 21, 45]);
  for (const [d] of s) assert.ok(esHabil(dia(d)));
  assert.match(mock.st.mails[0].text, /te queda en USD 50 hasta el 18\/1, con este link: \S+\/api\/sesion-cliente\?c=/);
  assert.match(mock.st.mails[1].text, /Marketing[\s\S]*Segundo cerebro[\s\S]*Ecommerce/);
  for (const m of mock.st.mails) { assert.match(m.text, /\/api\/baja\?c=/); assert.match(m.headers["List-Unsubscribe"], /^<https:.*\/api\/baja/); }
  assert.doesNotMatch(mock.st.mails[3].text, /con el código/);
  limpio();
});

test("Con sesión: no se la ofrece en la semana 1 y al mes ofrece otra", async () => {
  await compra({ sesion: true, packs: ["marketing", "cerebro", "ecommerce"] });
  const s = await correrHasta(59);
  assert.deepEqual(s.map(x => x[1]), ["Una semana con el kit", "¿Qué armaste con el kit?", "¿Seguimos con tu proyecto?", "Una idea para tu próximo proyecto"]);
  assert.doesNotMatch(mock.st.mails[0].text, /sesion-cliente/);
  assert.match(mock.st.mails[0].text, /agenda\.test/);
  limpio();
});

test("No ofrece lo que compró después, aunque sea en otra compra y con el mail en mayúsculas", async () => {
  await compra();
  const luego = new Date(COMPRA + 3 * DIA).toISOString();
  await compra({ producto: "pack", packs: ["marketing"], email: "Comprador@Ejemplo.test", creado_en: luego });
  await compra({ producto: "sesion", sesion: true, creado_en: luego });
  await correrHasta(20);
  assert.equal(mock.st.mails.length, 2);
  assert.doesNotMatch(mock.st.mails[0].text, /sesion-cliente/);
  assert.doesNotMatch(mock.st.mails[1].text, /Pack de Marketing/);
  assert.match(mock.st.mails[1].text, /Pack de Ecommerce/);
});

test("Sin usuario de GitHub: solo el recordatorio, sin ofertas ni reseña", async () => {
  await compra({ github_usuario: null, copia_repo: null });
  const s = await correrHasta(59);
  assert.deepEqual(s.map(x => x[1]), ["Todavía no tenés acceso al kit"]);
  assert.doesNotMatch(mock.st.mails[0].text, /USD/);
  limpio();
});

test("Correr dos veces el mismo día no repite, y los programados con el flujo viejo no salen de nuevo", async () => {
  await compra({ mails: { dia7: { id: "x", programado: new Date(dia(7)).toISOString(), enviado_en: new Date(COMPRA).toISOString() } } });
  await correrSeguimiento(dia(8));
  assert.equal(mock.st.mails.length, 0);
  await correrSeguimiento(dia(14)); await correrSeguimiento(dia(14));
  assert.deepEqual(mock.st.mails.map(m => m.subject), ["Los packs que le faltan a tu kit"]);
});

test("Días no hábiles: no sale nada", async () => {
  await compra();
  assert.equal((await correrSeguimiento(Date.parse("2027-01-16T13:00:00Z"))).motivo, "no_habil"); // sábado
  assert.equal(esHabil(Date.parse("2027-02-08T13:00:00Z")), false); // Carnaval
  assert.equal(mock.st.mails.length, 0);
});

test("Código de cliente: aparece solo si está cargado y si le falta algún pack", async () => {
  process.env.CLIENTE_CODIGO = "CLIENTE"; process.env.CLIENTE_BENEFICIO = "20% de descuento";
  await compra();
  await compra({ email: "otra@ejemplo.test", packs: ["marketing", "cerebro", "ecommerce"] });
  await correrSeguimiento(dia(45));
  const texto = m => mock.st.mails.find(x => x.to === m).text;
  assert.match(texto("comprador@ejemplo.test"), /20% de descuento en los packs que te faltan con el código CLIENTE/);
  assert.doesNotMatch(texto("otra@ejemplo.test"), /CLIENTE/);
});

test("Baja: abrir el link no alcanza, el botón sí, y después no sale nada", async () => {
  const rec = await compra();
  const u = new URL(linkBaja(rec)), url = sitio.url + u.pathname + u.search;
  assert.equal((await fetch(url)).status, 200);
  assert.equal((await store().get(rec.id)).baja_en, undefined);
  assert.equal((await fetch(url.slice(0, -1) + (url.endsWith("0") ? "1" : "0"), { method: "POST" })).status, 400);
  assert.equal((await fetch(url, { method: "POST" })).status, 200);
  assert.ok((await store().get(rec.id)).baja_en);
  await correrHasta(59);
  assert.equal(mock.st.mails.length, 0);
});

test("Cron: exige el secreto y, sin secreto cargado, está apagado", async () => {
  const pedir = h => fetch(`${sitio.url}/api/cron-mails`, { headers: h }).then(r => r.status);
  assert.equal(await pedir({}), 401);
  assert.equal(await pedir({ Authorization: "Bearer cron_test" }), 200);
  process.env.CRON_SECRET = "";
  assert.equal(await pedir({ Authorization: "Bearer " }), 503);
});

test("Sesión suelta: queda registrada sin mails y no abre el kit", async () => {
  const s = { id: `cs_test_${crypto.randomBytes(12).toString("hex")}`, object: "checkout.session", status: "complete", payment_status: "paid", amount_total: 15000,
    currency: "usd", payment_link: "plink_sesion", created: 1798000000, customer_details: { email: "comprador@ejemplo.test" } };
  mock.st.sesiones.set(s.id, s);
  const payload = JSON.stringify({ id: "evt_s", object: "event", type: "checkout.session.completed", data: { object: s } });
  const firma = new Stripe("sk_test_mock").webhooks.generateTestHeaderString({ payload, secret: "whsec_test_mock" });
  const r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": firma }, body: payload });
  assert.equal(r.status, 200);
  assert.equal((await store().get(`stripe:${s.id}`)).producto, "sesion");
  assert.equal(mock.st.mails.length, 0);
  const kit = await (await fetch(`${sitio.url}/api/pago?session_id=${s.id}`)).json();
  assert.equal(kit.pagado, false);
  const gh = await fetch(`${sitio.url}/api/github-usuario`, { method: "POST", body: JSON.stringify({ session_id: s.id, github: "dev" }) });
  assert.equal(gh.status, 403);
  const ses = await (await fetch(`${sitio.url}/api/pago?tipo=sesion&session_id=${s.id}`)).json();
  assert.equal(ses.pagado, true);
});

test("Sesión a precio de cliente: cobra USD 50, queda registrada, abre la agenda y no se repite", async () => {
  const rec = await compra();
  const ir = u => { const x = new URL(u); return fetch(sitio.url + x.pathname + x.search, { redirect: "manual" }); };
  const o = ofertaSesionCliente(rec);
  const r = await ir(o.url);
  assert.equal(r.status, 303);
  const f = mock.st.checkouts.at(-1);
  assert.equal(r.headers.get("location"), `https://checkout.stripe.com/c/pay/${f.id}`);
  assert.equal(f["line_items[0][price_data][unit_amount]"], "5000");
  assert.equal(f.customer_email, rec.email);
  assert.equal(f.allow_promotion_codes, undefined);
  const s = Object.assign(mock.st.sesiones.get(f.id), { status: "complete", payment_status: "paid", customer_details: { email: rec.email } });
  const payload = JSON.stringify({ id: "evt_sc", object: "event", type: "checkout.session.completed", data: { object: s } });
  const firma = new Stripe("sk_test_mock").webhooks.generateTestHeaderString({ payload, secret: "whsec_test_mock" });
  assert.equal((await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": firma }, body: payload })).status, 200);
  assert.equal((await store().get(`stripe:${s.id}`)).producto, "sesion");
  assert.equal((await (await fetch(`${sitio.url}/api/pago?session_id=${s.id}`)).json()).pagado, false);
  assert.equal((await (await fetch(`${sitio.url}/api/pago?tipo=sesion&session_id=${s.id}`)).json()).agenda, "https://agenda.test/sesion");
  const otra = await ir(o.url);
  assert.equal(otra.status, 200);
  assert.match(await otra.text(), /Ya tenés tu sesión/);
});

test("Sesión a precio de cliente: vencida o con el link tocado no cobra USD 50", async () => {
  const rec = await compra(), antes = mock.st.checkouts.length;
  const ir = u => { const x = new URL(u); return fetch(sitio.url + x.pathname + x.search, { redirect: "manual" }); };
  const vencida = await ir(ofertaSesionCliente(rec, Date.now() - 9 * DIA).url);
  assert.equal(vencida.status, 410);
  assert.match(await vencida.text(), /USD 150/);
  assert.equal((await ir(ofertaSesionCliente(rec, Date.now() - 9 * DIA).url.replace(/v=\d/, "v=9"))).status, 400);
  assert.equal(mock.st.checkouts.length, antes);
});
