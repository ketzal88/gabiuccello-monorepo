// Tests del post-compra con Stripe, Mercado Pago, GitHub y Resend simulados. Correr: npm test
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import Stripe from "stripe";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";
import { _resetMemoria, store } from "../api/_lib/store.js";

const stripe = new Stripe("sk_test_mock");
const H = 3600e3;
let mock, sitio;

before(async () => {
  mock = await iniciarMock();
  envDePrueba(mock.url, "memory");
  sitio = await iniciarSitio();
});
after(async () => { await sitio.cerrar(); await mock.cerrar(); });
beforeEach(() => {
  _resetMemoria();
  for (const k of ["sesiones", "pagos", "usuarios", "idem", "filas", "repos", "colaboradores"]) mock.st[k].clear();
  for (const k of ["preferencias", "checkouts", "invitaciones", "mails", "llamadas", "generados"]) mock.st[k].length = 0;
  mock.st.fallarGenerate = false; mock.st.fallarCheckout = false;
  process.env.EXTRAS_ACTIVOS = "sesion,marketing,video,cerebro,ecommerce";
  process.env.MP_WEBHOOK_SECRET = "";
});

// ---------- helpers ----------
const MONTOS = { plink_framework: 5000, plink_combo: 10000, plink_sesion: 15000, plink_pack: 900 };
const nuevaSesion = ({ link = "plink_framework", pagado = true, email = "comprador@ejemplo.test", monto, precios } = {}) => {
  const id = `cs_test_${crypto.randomBytes(12).toString("hex")}`;
  const s = {
    id, object: "checkout.session", status: "complete", payment_status: pagado ? "paid" : "unpaid",
    amount_total: monto ?? MONTOS[link] ?? 40000, currency: "usd", payment_link: link,
    created: Math.floor(Date.now() / 1000), customer_details: { email },
  };
  if (precios) Object.defineProperty(s, "_precios", { value: precios, enumerable: false });
  mock.st.sesiones.set(id, s);
  return s;
};
const webhookStripe = async (sesion, { secreto = "whsec_test_mock", tipo = "checkout.session.completed" } = {}) => {
  const payload = JSON.stringify({ id: `evt_${crypto.randomBytes(6).toString("hex")}`, object: "event", type: tipo, data: { object: sesion } });
  const header = stripe.webhooks.generateTestHeaderString({ payload, secret: secreto });
  const r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": header, "Content-Type": "application/json" }, body: payload });
  return { status: r.status, body: await r.json() };
};
const get = async p => { const r = await fetch(sitio.url + p); return { status: r.status, body: await r.json() }; };
const post = async (p, data, headers = {}) => {
  const r = await fetch(sitio.url + p, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(data) });
  return { status: r.status, body: await r.json() };
};
const pagoMp = (estado, { monto = 82500, ref } = {}) => {
  const id = String(1000000000 + Math.floor(Math.random() * 1e8));
  const p = {
    id: Number(id), status: estado, currency_id: "ARS", transaction_amount: monto,
    external_reference: ref || `cf.${crypto.randomBytes(12).toString("hex")}`,
    date_created: new Date().toISOString(), date_approved: estado === "approved" ? new Date().toISOString() : null,
    payer: { email: "comprador@ejemplo.test" },
  };
  mock.st.pagos.set(id, p);
  return p;
};

// ---------- Stripe ----------
test("Stripe: framework solo registra sin sesión, ofrece la sesión y programa los 3 mails", async () => {
  const s = nuevaSesion();
  const r = await webhookStripe(s);
  assert.equal(r.status, 200);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.medio, "stripe");
  assert.equal(rec.monto, 50);
  assert.equal(rec.sesion, false);
  assert.equal(rec.invitacion_estado, "pendiente");
  assert.deepEqual(Object.keys(rec.mails).sort(), ["bienvenida", "dia2", "recordatorio_github"]);
  const [bienvenida, ...programados] = mock.st.mails;
  assert.equal(bienvenida.scheduled_at, null);
  assert.doesNotMatch(bienvenida.text, /agenda\.test/);
  assert.match(bienvenida.text, new RegExp(`session_id=${s.id}`));
  assert.equal(programados.length, 2);
  for (const m of programados) assert.ok(Date.parse(m.scheduled_at) > Date.now() + 23 * H);
  const p = await get(`/api/pago?session_id=${s.id}`);
  assert.equal(p.body.sesion, false);
  assert.equal(p.body.agenda, null);
  assert.equal(p.body.sesion_url, "https://sesion.test/usd150");
});

test("Stripe: combo USD 100 registra con sesión, agenda en página y mails", async () => {
  const s = nuevaSesion({ link: "plink_combo" });
  await webhookStripe(s);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.monto, 100);
  assert.equal(rec.sesion, true);
  assert.deepEqual(Object.keys(rec.mails).sort(), ["bienvenida", "dia2", "recordatorio_github"]);
  assert.equal(mock.st.mails.length, 3);
  assert.match(mock.st.mails[0].text, /agenda\.test\/sesion/);
  for (const m of mock.st.mails) assert.doesNotMatch(m.text + m.subject, /—|undefined|null/);
  const p = await get(`/api/pago?session_id=${s.id}`);
  assert.equal(p.body.sesion, true);
  assert.equal(p.body.agenda, "https://agenda.test/sesion");
});

test("Stripe: firma inválida se rechaza y no registra nada", async () => {
  const s = nuevaSesion();
  const r = await webhookStripe(s, { secreto: "whsec_otro" });
  assert.equal(r.status, 400);
  assert.equal(await store().get(`stripe:${s.id}`), null);
  assert.equal(mock.st.mails.length, 0);
  const sinFirma = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", body: "{}" });
  assert.equal(sinFirma.status, 400);
});

test("Stripe: webhook repetido no duplica compra ni mails", async () => {
  const s = nuevaSesion();
  await webhookStripe(s);
  await webhookStripe(s);
  await webhookStripe(s, { tipo: "checkout.session.async_payment_succeeded" });
  assert.equal(mock.st.mails.length, 3);
  const p = await get(`/api/pago?session_id=${s.id}`); // gracias.html después del webhook
  assert.equal(p.body.pagado, true);
  assert.equal(mock.st.mails.length, 3);
});

test("Stripe: compra de otro link no da acceso al framework", async () => {
  const s = nuevaSesion({ link: "plink_otro" });
  const r = await webhookStripe(s);
  assert.equal(r.body.ignorado, "otro_producto");
  assert.equal((await get(`/api/pago?session_id=${s.id}`)).body.pagado, false);
  assert.equal(mock.st.mails.length, 0);
});

test("Stripe: gracias.html confirma con Stripe aunque el webhook no haya llegado", async () => {
  const s = nuevaSesion();
  const r = await get(`/api/pago?session_id=${s.id}`);
  assert.equal(r.body.pagado, true);
  assert.equal(r.body.agenda, null);
  assert.equal(r.body.email, "comprador@ejemplo.test");
  await webhookStripe(s); // llega después: no duplica
  assert.equal(mock.st.mails.length, 3);
});

test("Stripe: sesión sin pagar no da acceso", async () => {
  const s = nuevaSesion({ pagado: false });
  assert.equal((await webhookStripe(s)).body.ignorado, "pendiente");
  assert.equal((await get(`/api/pago?session_id=${s.id}`)).body.pagado, false);
});

// ---------- sesión suelta ----------
test("Sesión suelta: pago del link de USD 150 devuelve la agenda y no da acceso al framework", async () => {
  const s = nuevaSesion({ link: "plink_sesion" });
  const r = await get(`/api/pago?tipo=sesion&session_id=${s.id}`);
  assert.equal(r.body.pagado, true);
  assert.equal(r.body.agenda, "https://agenda.test/sesion");
  assert.equal((await webhookStripe(s)).body.ok, true);
  assert.equal((await store().get(`stripe:${s.id}`)).producto, "sesion");
  assert.equal((await get(`/api/pago?session_id=${s.id}`)).body.pagado, false);
  assert.equal(mock.st.mails.length, 0);
});

test("Sesión suelta: otro link, sin pagar o inventada no devuelven agenda", async () => {
  const fw = nuevaSesion();
  const r1 = await get(`/api/pago?tipo=sesion&session_id=${fw.id}`);
  assert.equal(r1.body.pagado, false);
  assert.equal(r1.body.agenda, undefined);
  const imp = nuevaSesion({ link: "plink_sesion", pagado: false });
  assert.equal((await get(`/api/pago?tipo=sesion&session_id=${imp.id}`)).body.pagado, false);
  assert.equal((await get("/api/pago?tipo=sesion&session_id=cs_test_inventado1234567890")).body.pagado, false);
});

// ---------- Mercado Pago ----------
test("MP: la preferencia sale del servidor con monto, back_urls y auto_return, sin aceptar datos del cliente", async () => {
  const r = await post("/api/mp-preferencia", { visita: Date.now(), monto: 1 });
  assert.equal(r.status, 200);
  assert.match(r.body.url, /mercadopago\.com\.ar/);
  const pref = mock.st.preferencias[0];
  assert.equal(pref.items[0].unit_price, 82500);
  assert.equal(pref.items[0].currency_id, "ARS");
  assert.equal(pref.auto_return, "approved");
  assert.equal(pref.back_urls.success, "https://gabiuccello.com/framework/gracias.html");
  assert.equal(pref.notification_url, "https://gabiuccello.com/api/mp-webhook");
  assert.match(pref.external_reference, /^cf\.[a-f0-9]{24}$/);
});

test("MP: pago aprobado registra, programa mails y el webhook repetido no duplica", async () => {
  const p = pagoMp("approved");
  const r1 = await post("/api/mp-webhook", { type: "payment", action: "payment.created", data: { id: String(p.id) } });
  assert.equal(r1.status, 200);
  const r2 = await fetch(`${sitio.url}/api/mp-webhook?topic=payment&id=${p.id}`, { method: "POST" }); // formato viejo (IPN)
  assert.equal(r2.status, 200);
  const rec = await store().get(`mp:${p.id}`);
  assert.equal(rec.medio, "mercadopago");
  assert.equal(rec.monto, 82500);
  assert.equal(rec.sesion, false);
  assert.equal(mock.st.mails.length, 3);
  assert.match(mock.st.mails[0].text, /payment_id=\d+&external_reference=cf\./);
  const g = await get(`/api/pago?payment_id=${p.id}&external_reference=${p.external_reference}`);
  assert.equal(g.body.pagado, true);
});

test("MP: pendiente y rechazado no dan acceso ni mandan mails", async () => {
  const pend = pagoMp("in_process");
  const rech = pagoMp("rejected");
  assert.equal((await post("/api/mp-webhook", { type: "payment", data: { id: String(pend.id) } })).body.ignorado, "pendiente");
  assert.equal((await post("/api/mp-webhook", { type: "payment", data: { id: String(rech.id) } })).body.ignorado, "no_pagado");
  assert.equal((await get(`/api/pago?payment_id=${pend.id}&external_reference=${pend.external_reference}`)).body.motivo, "pendiente");
  assert.equal((await get(`/api/pago?payment_id=${rech.id}&external_reference=${rech.external_reference}`)).body.motivo, "no_pagado");
  assert.equal(await store().get(`mp:${pend.id}`), null);
  assert.equal(mock.st.mails.length, 0);
});

test("MP: monto menor, pago ajeno o referencia que no coincide no dan acceso", async () => {
  const barato = pagoMp("approved", { monto: 100 });
  assert.equal((await post("/api/mp-webhook", { type: "payment", data: { id: String(barato.id) } })).body.ignorado, "monto_invalido");
  const ajeno = pagoMp("approved", { ref: "pedido-123" });
  assert.equal((await post("/api/mp-webhook", { type: "payment", data: { id: String(ajeno.id) } })).body.ignorado, "otro_producto");
  const ok = pagoMp("approved");
  const otraRef = `cf.${"0".repeat(24)}`;
  assert.equal((await get(`/api/pago?payment_id=${ok.id}&external_reference=${otraRef}`)).body.pagado, false);
  assert.equal((await get(`/api/pago?payment_id=${ok.id}`)).body.pagado, false);
});

test("MP: con secreto configurado, firma inválida se rechaza y la válida pasa", async () => {
  process.env.MP_WEBHOOK_SECRET = "mp_secreto_test";
  const p = pagoMp("approved");
  const mal = await post(`/api/mp-webhook?data.id=${p.id}&type=payment`, { type: "payment", data: { id: String(p.id) } }, { "x-signature": "ts=1,v1=abc", "x-request-id": "req-1" });
  assert.equal(mal.status, 401);
  const ts = String(Date.now());
  const v1 = crypto.createHmac("sha256", "mp_secreto_test").update(`id:${p.id};request-id:req-2;ts:${ts};`).digest("hex");
  const bien = await post(`/api/mp-webhook?data.id=${p.id}&type=payment`, { type: "payment", data: { id: String(p.id) } }, { "x-signature": `ts=${ts},v1=${v1}`, "x-request-id": "req-2" });
  assert.equal(bien.status, 200);
  assert.ok(await store().get(`mp:${p.id}`));
});

// ---------- GitHub ----------
const nuncaALaPlantilla = () => assert.ok(mock.st.invitaciones.every(i => i.repo !== "dueno/code-framework"), "nadie se invita a la plantilla");

test("GitHub: usuario inexistente no crea copia ni invita", async () => {
  mock.st.usuarios.set("una-org", { login: "una-org", type: "Organization" });
  const s = nuevaSesion();
  await webhookStripe(s);
  const no = await post("/api/github-usuario", { session_id: s.id, github: "no-existe-123" });
  assert.equal(no.status, 404);
  assert.equal(no.body.error, "usuario_no_existe");
  assert.equal((await post("/api/github-usuario", { session_id: s.id, github: "una-org" })).body.error, "usuario_no_existe");
  assert.equal((await post("/api/github-usuario", { session_id: s.id, github: "mal usuario!" })).status, 400);
  assert.equal(mock.st.generados.length, 0);
  assert.equal(mock.st.invitaciones.length, 0);
  assert.equal((await store().get(`stripe:${s.id}`)).invitacion_estado, "pendiente");
});

const CREAR = "https://github.com/new?template_owner=dueno&template_name=code-framework-comprador-dev&owner=@me&name=mi-proyecto&visibility=private";

test("GitHub: si no se puede marcar la copia como plantilla no invita, y el reintento la completa", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion();
  await webhookStripe(s);
  mock.st.fallarPatch = true;
  const r = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  mock.st.fallarPatch = false;
  assert.equal(r.status, 502);
  assert.equal(mock.st.invitaciones.length, 0);
  const r2 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r2.status, 200);
  assert.equal(mock.st.generados.length, 1, "reusa la copia");
  assert.equal(mock.st.repos.get("dueno/code-framework-comprador-dev").is_template, true);
});

test("GitHub: copia nueva privada desde la plantilla, invita solo a la copia y cancela el recordatorio", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion();
  await webhookStripe(s);

  const ok = await post("/api/github-usuario", { session_id: s.id, github: "@comprador-dev" });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.invitacion_estado, "enviada");
  assert.equal(ok.body.github_usuario, "Comprador-Dev");
  assert.equal(ok.body.repo_url, "https://github.com/dueno/code-framework-comprador-dev");
  assert.equal(ok.body.invitaciones_url, "https://github.com/dueno/code-framework-comprador-dev/invitations");
  assert.equal(mock.st.generados.length, 1);
  assert.deepEqual(mock.st.generados[0], { plantilla: "dueno/code-framework", owner: "dueno", name: "code-framework-comprador-dev", description: "Kit Construí con IA", private: true, include_all_branches: false });
  assert.deepEqual(mock.st.invitaciones, [{ repo: "dueno/code-framework-comprador-dev", login: "comprador-dev", permiso: "pull" }]);
  assert.equal(mock.st.repos.get("dueno/code-framework-comprador-dev").is_template, true, "la copia queda como plantilla");
  assert.equal(ok.body.crear_url, CREAR);
  nuncaALaPlantilla();
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.copia_repo, "dueno/code-framework-comprador-dev");

  const recordatorio = mock.st.mails.find(m => m.subject === "Falta tu usuario de GitHub");
  assert.equal(recordatorio.cancelado, true);
  const acceso = mock.st.mails.filter(m => m.subject === "Tu kit está listo");
  assert.equal(acceso.length, 1);
  assert.match(acceso[0].text, /github\.com\/dueno\/code-framework-comprador-dev\/invitations/);
  assert.ok(acceso[0].text.includes(CREAR), "el mail lleva el link para crear el proyecto propio");

  // otro usuario para la misma compra: no
  assert.equal((await post("/api/github-usuario", { session_id: s.id, github: "otro" })).status, 409);
});

test("GitHub: reintento y copia ya existente se reusan y se reinvita, sin generar otra", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  mock.st.repos.set("dueno/code-framework-comprador-dev", { name: "code-framework-comprador-dev", full_name: "dueno/code-framework-comprador-dev", private: true, template_repository: { full_name: "dueno/code-framework" } });
  const s = nuevaSesion();
  await webhookStripe(s);

  const r1 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r1.status, 200);
  assert.equal(mock.st.generados.length, 0, "no llama a generate si la copia existe");
  const r2 = await post("/api/github-usuario", { session_id: s.id, github: "Comprador-Dev" });
  assert.equal(r2.status, 200);
  assert.equal(mock.st.generados.length, 0);
  assert.equal(mock.st.invitaciones.length, 2, "cada reintento reinvita");
  assert.ok(mock.st.invitaciones.every(i => i.permiso === "pull"), "siempre solo lectura");
  assert.equal(mock.st.repos.get("dueno/code-framework-comprador-dev").is_template, true, "la copia vieja también queda como plantilla");
  assert.equal(r2.body.invitacion_estado, "ya_tenia_acceso");
  nuncaALaPlantilla();
  assert.equal(mock.st.mails.filter(m => m.subject === "Tu kit está listo").length, 1, "el mail de acceso sale una vez");
});

test("GitHub: repo con ese nombre que no viene de la plantilla da conflicto y no invita", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  mock.st.repos.set("dueno/code-framework-comprador-dev", { name: "code-framework-comprador-dev", full_name: "dueno/code-framework-comprador-dev", private: false, template_repository: null });
  const s = nuevaSesion();
  await webhookStripe(s);
  const r = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r.status, 409);
  assert.equal(r.body.error, "copia_conflicto");
  assert.equal(mock.st.invitaciones.length, 0);
});

test("GitHub: si generate falla responde 502, queda pendiente y el reintento funciona", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion();
  await webhookStripe(s);
  mock.st.fallarGenerate = true;
  const r = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r.status, 502);
  assert.equal(r.body.error, "copia_fallo");
  assert.equal(mock.st.invitaciones.length, 0);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.invitacion_estado, "pendiente");
  assert.equal(rec.github_usuario ?? null, null);
  assert.equal(rec.mails.recordatorio_github.cancelado ?? false, false, "el recordatorio sigue programado");

  mock.st.fallarGenerate = false;
  const r2 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r2.status, 200);
  assert.equal(r2.body.invitacion_estado, "enviada");
  nuncaALaPlantilla();
});

test("GitHub: MP sin mail del pagador lo toma del formulario y manda los mails sin recordatorio", async () => {
  mock.st.usuarios.set("compradora", { login: "compradora", type: "User" });
  const p = pagoMp("approved");
  delete p.payer.email;
  await post("/api/mp-webhook", { type: "payment", data: { id: String(p.id) } });
  assert.equal(mock.st.mails.length, 0);
  const r = await post("/api/github-usuario", { payment_id: String(p.id), external_reference: p.external_reference, github: "compradora", email: "nueva@ejemplo.test" });
  assert.equal(r.status, 200);
  const asuntos = mock.st.mails.map(m => m.subject);
  assert.deepEqual(asuntos, ["Tu acceso al Kit Construí con IA", "Tu primer pedido"]);
  assert.match(mock.st.mails[0].text, /Ya cargaste tu usuario de GitHub \(compradora\)/);
  assert.match(mock.st.mails[0].text, /github\.com\/dueno\/code-framework-compradora/);
  assert.equal(mock.st.mails[0].to, "nueva@ejemplo.test");
});

// ---------- gracias.html sin pago ----------
test("gracias.html sin pago: la API no confirma, no invita y la página no trae la agenda ni la plantilla", async () => {
  assert.equal((await get("/api/pago")).body.pagado, false);
  assert.equal((await get("/api/pago?session_id=cs_test_inventado1234567890")).body.motivo, "no_encontrado");
  assert.equal((await get("/api/pago?session_id=../../etc")).body.motivo, "no_encontrado");
  const g = await post("/api/github-usuario", { session_id: "cs_test_inventado1234567890", github: "alguien" });
  assert.equal(g.status, 403);
  assert.equal(mock.st.invitaciones.length, 0);
  const html = await fs.readFile(new URL("../framework/gracias.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /calendar\.google\.com/);
  assert.doesNotMatch(html, /github\.com\/[^/"]+\/code-framework/);
  assert.match(html, /\/api\/pago/);
});

// ---------- textos ----------
test("Mails: sin rayas largas, con voseo y links completos", async () => {
  mock.st.usuarios.set("dev", { login: "dev", type: "User" });
  const s = nuevaSesion();
  await webhookStripe(s);
  await post("/api/github-usuario", { session_id: s.id, github: "dev" });
  assert.equal(mock.st.mails.length, 4);
  for (const m of mock.st.mails) {
    assert.doesNotMatch(m.text + m.subject, /—/);
    assert.doesNotMatch(m.text, /undefined|null/);
  }
  assert.match(mock.st.mails[0].text, /Cargá tu usuario de GitHub/);
});

// ---------- Pack de Marketing ----------
const sinBasura = () => { for (const m of mock.st.mails) assert.doesNotMatch(m.text + m.subject, /—|undefined|null/); };

test("Pack: framework sin pack ofrece el pack en la página", async () => {
  const s = nuevaSesion();
  await webhookStripe(s);
  const rec = await store().get(`stripe:${s.id}`);
  assert.deepEqual(rec.packs, []);
  assert.equal(rec.producto, "framework");
  const p = await get(`/api/pago?session_id=${s.id}`);
  assert.deepEqual(p.body.packs, []);
  assert.deepEqual(p.body.ofertas.map(o => o.id), ["marketing", "video", "cerebro", "ecommerce"]);
  assert.equal(p.body.pack_url, "https://pack.test/usd9");
  sinBasura();
});

test("Pack: framework + pack crea dos copias, invita a las dos y el mail de acceso nombra el pack", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion({ monto: 5900, precios: ["price_base", "price_pack"] });
  await webhookStripe(s);
  const rec = await store().get(`stripe:${s.id}`);
  assert.deepEqual(rec.packs, ["marketing"]);
  assert.match(mock.st.mails[0].text, /Pack de Marketing/);
  assert.ok(mock.st.mails.every(m => !/pack\.test\/usd9/.test(m.text)), "no se le ofrece lo que ya compró");
  const ok = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.body.packs.map(x => x.id), ["marketing"]);
  assert.ok(!ok.body.ofertas.some(o => o.id === "marketing"));
  assert.equal(ok.body.pack_url, null);
  assert.equal(ok.body.repo_url, "https://github.com/dueno/code-framework-comprador-dev");
  assert.equal(ok.body.packs[0].repo_url, "https://github.com/dueno/pack-marketing-comprador-dev");
  assert.equal(ok.body.packs[0].invitaciones_url, "https://github.com/dueno/pack-marketing-comprador-dev/invitations");
  assert.deepEqual(mock.st.generados.map(g => `${g.plantilla}>${g.name}`), ["dueno/code-framework>code-framework-comprador-dev", "dueno/pack-marketing-plantilla>pack-marketing-comprador-dev"]);
  assert.deepEqual(mock.st.invitaciones.map(i => i.repo).sort(), ["dueno/code-framework-comprador-dev", "dueno/pack-marketing-comprador-dev"]);
  assert.ok(mock.st.invitaciones.every(i => !/plantilla$|\/code-framework$/.test(i.repo)), "nadie se invita a una plantilla");
  const acceso = mock.st.mails.filter(m => m.subject === "Tu kit está listo");
  assert.equal(acceso.length, 1);
  assert.match(acceso[0].text, /pack-marketing-comprador-dev/);
  assert.equal(mock.st.mails.filter(m => m.subject === "Tu Pack de Marketing está listo").length, 0);
  sinBasura();
});

test("Pack suelto: registra producto pack, solo la copia del pack y sus propios mails", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion({ link: "plink_pack", precios: ["price_pack"] });
  await webhookStripe(s);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.producto, "pack");
  assert.equal(rec.sesion, false);
  assert.deepEqual(Object.keys(rec.mails).sort(), ["bienvenida_pack", "recordatorio_pack"]);
  assert.match(mock.st.mails[0].text, /framework\/pack\.html\?session_id=/);
  const ok = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.producto, "pack");
  assert.equal(ok.body.packs[0].repo_url, "https://github.com/dueno/pack-marketing-comprador-dev");
  assert.equal(ok.body.repo_url, null);
  assert.deepEqual(mock.st.generados.map(g => g.name), ["pack-marketing-comprador-dev"]);
  assert.deepEqual(mock.st.invitaciones.map(i => i.repo), ["dueno/pack-marketing-comprador-dev"]);
  assert.equal(mock.st.mails.find(m => m.subject === "Falta tu usuario de GitHub para el pack").cancelado, true);
  assert.equal(mock.st.mails.filter(m => m.subject === "Tu Pack de Marketing está listo").length, 1);
  assert.equal(mock.st.mails.filter(m => /del kit está lista/.test(m.subject)).length, 0);
  sinBasura();
});

test("Pack: si falla la copia del pack se puede reintentar sin duplicar el framework", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = nuevaSesion({ monto: 5900, precios: ["price_base", "price_pack"] });
  await webhookStripe(s);
  mock.st.fallarGenerate = "pack-marketing-plantilla";
  const r1 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.notEqual(r1.status, 200);
  assert.equal((await store().get(`stripe:${s.id}`)).copia_repo, "dueno/code-framework-comprador-dev", "el framework se entrega aunque falle el pack");
  mock.st.fallarGenerate = false;
  const r2 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r2.status, 200);
  assert.equal(r2.body.packs[0].repo_url, "https://github.com/dueno/pack-marketing-comprador-dev");
  assert.equal(r2.body.repo_url, "https://github.com/dueno/code-framework-comprador-dev");
  assert.equal([...mock.st.repos.keys()].filter(k => k.startsWith("dueno/code-framework-")).length, 1);
});

// ---------- Checkout por API con extras ----------
const pagar = async (url, email = "comprador@ejemplo.test") => { // completa en el Stripe simulado la sesión que creó /api/checkout
  const s = mock.st.sesiones.get(url.split("/").pop());
  Object.assign(s, { status: "complete", payment_status: "paid", customer_details: { email } });
  await webhookStripe(s);
  return s;
};

test("Checkout: un cupón del 100% entrega igual, y solo en sesiones creadas por el servidor", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const r = await post("/api/checkout", { extras: ["cerebro"] });
  const s = mock.st.sesiones.get(r.body.url.split("/").pop());
  Object.assign(s, { payment_status: "no_payment_required", amount_total: 0, customer_details: { email: "comprador@ejemplo.test" } });
  await webhookStripe(s);
  assert.equal(await store().get(`stripe:${s.id}`), null, "abierta no entrega");
  s.status = "complete";
  await webhookStripe(s);
  assert.equal((await store().get(`stripe:${s.id}`)).monto, 0);
  assert.equal((await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" })).body.packs[0].repo_url, "https://github.com/dueno/pack-cerebro-comprador-dev");
  const link = nuevaSesion();
  link.payment_status = "no_payment_required";
  assert.equal((await webhookStripe(link)).body.ignorado, "pendiente");
});

test("Checkout: kit con todos los extras cobra 124, entrega cinco copias y da la agenda", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const r = await post("/api/checkout", { extras: ["ecommerce", "cerebro", "sesion", "video", "marketing"], monto: 1 });
  assert.equal(r.status, 200);
  const f = mock.st.checkouts[0];
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => f[`line_items[${i}][price_data][unit_amount]`]), ["5000", "5000", "500", "900", "500", "500"]);
  assert.equal(f["line_items[6][quantity]"], undefined);
  assert.equal(f.allow_promotion_codes, "true");
  assert.equal(f["line_items[3][price_data][product]"], "prod_VtWJ7xvCXIEPlI"); // producto fijo: el código CLIENTE30 lo reconoce
  assert.equal(f.success_url, "https://gabiuccello.com/framework/gracias.html?session_id={CHECKOUT_SESSION_ID}");
  assert.equal((await get(`/api/pago?session_id=${f.id}`)).body.pagado, false, "crear el pago no da acceso");
  const s = await pagar(r.body.url);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.monto, 124);
  assert.equal(rec.sesion, true);
  assert.deepEqual(rec.packs, ["marketing", "video", "cerebro", "ecommerce"]);
  assert.equal("detallada" in rec, false);
  const ok = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.agenda, "https://agenda.test/sesion");
  assert.deepEqual(ok.body.ofertas, []);
  assert.deepEqual(ok.body.packs.map(p => p.repo_url), ["marketing", "video", "cerebro", "ecommerce"].map(x => `https://github.com/dueno/pack-${x}-comprador-dev`));
  assert.deepEqual(mock.st.invitaciones.map(i => i.repo), ["code-framework", "pack-marketing", "pack-video", "pack-cerebro", "pack-ecommerce"].map(x => `dueno/${x}-comprador-dev`));
  assert.ok(mock.st.invitaciones.every(i => i.permiso === "pull"), "kit y packs en solo lectura");
  const acceso = mock.st.mails.find(m => m.subject === "Tu kit está listo");
  for (const x of ["pack-marketing", "pack-video", "pack-cerebro", "pack-ecommerce"]) assert.match(acceso.text, new RegExp(`${x}-comprador-dev/invitations`));
  assert.match(mock.st.mails[0].text, /Sumaste el Pack de Marketing, la Fábrica de videos virales, el Segundo cerebro con Obsidian y el Pack de Ecommerce/);
  sinBasura();
});

test("Checkout: solo el kit", async () => {
  const s = await pagar((await post("/api/checkout", { extras: [] })).body.url);
  const rec = await store().get(`stripe:${s.id}`);
  assert.equal(rec.monto, 50);
  assert.deepEqual([rec.sesion, rec.packs, rec.producto], [false, [], "framework"]);
  sinBasura();
});

test("Checkout: rechaza extras que no existen o que no están a la venta", async () => {
  for (const b of [{ extras: ["otro"] }, { extras: "marketing" }, { extras: ["__proto__"] }, { pack: "sesion" }, { pack: "otro" }, { pack: null }])
    assert.equal((await post("/api/checkout", b)).status, 400, JSON.stringify(b));
  process.env.EXTRAS_ACTIVOS = "sesion,marketing";
  assert.equal((await post("/api/checkout", { extras: ["video"] })).status, 400);
  assert.equal((await post("/api/mp-preferencia", { extras: ["video"] })).status, 400);
  assert.equal(mock.st.checkouts.length + mock.st.preferencias.length, 0);
  const s = nuevaSesion();
  await webhookStripe(s);
  assert.deepEqual((await get(`/api/pago?session_id=${s.id}`)).body.ofertas.map(o => o.id), ["marketing"]);
  assert.ok(mock.st.mails.every(m => !/Fábrica|Segundo cerebro/.test(m.text)), "los mails no ofrecen lo que no se vende");
});

test("Checkout: repetir un extra no lo cobra dos veces, y si Stripe falla responde 502", async () => {
  await post("/api/checkout", { extras: ["marketing", "marketing"] });
  assert.equal(mock.st.checkouts[0]["line_items[2][quantity]"], undefined);
  mock.st.fallarCheckout = true;
  assert.equal((await post("/api/checkout", { extras: [] })).status, 502);
});

test("Checkout: una sesión de Stripe sin link y sin nuestra marca no da acceso", async () => {
  for (const metadata of [undefined, { extras: "sesion" }, { cf: "2", extras: "sesion" }]) {
    const s = { ...nuevaSesion(), payment_link: null, metadata };
    mock.st.sesiones.set(s.id, s);
    assert.equal((await webhookStripe(s)).body.ignorado, "otro_producto");
  }
});

test("Checkout: pack suelto de video entrega solo esa copia", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const r = await post("/api/checkout", { pack: "video" });
  assert.match(mock.st.checkouts[0].success_url, /\/framework\/pack\.html\?/);
  const s = await pagar(r.body.url);
  assert.equal((await store().get(`stripe:${s.id}`)).monto, 15);
  assert.equal(mock.st.mails[0].subject, "Tu Fábrica de videos virales");
  const ok = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(ok.body.repo_url, null);
  assert.deepEqual(mock.st.generados.map(g => g.name), ["pack-video-comprador-dev"]);
  assert.ok(mock.st.mails.some(m => m.subject === "Tu Fábrica de videos virales está lista"));
  sinBasura();
});

test("Entrega: si falla un pack se entregan los demás y el reintento completa sin duplicar", async () => {
  mock.st.usuarios.set("comprador-dev", { login: "Comprador-Dev", type: "User" });
  const s = await pagar((await post("/api/checkout", { extras: ["marketing", "video", "cerebro"] })).body.url);
  mock.st.fallarGenerate = "code-framework-pack-video";
  const r1 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.equal(r1.status, 502);
  assert.deepEqual(r1.body.packs.map(p => !!p.repo_url), [true, false, true]);
  mock.st.fallarGenerate = false;
  const r2 = await post("/api/github-usuario", { session_id: s.id, github: "comprador-dev" });
  assert.deepEqual(r2.body.packs.map(p => !!p.repo_url), [true, true, true]);
  assert.equal([...mock.st.repos.keys()].length, 4);
});

test("Entrega: un registro viejo con pack_repo sigue mostrando su copia", async () => {
  const s = nuevaSesion({ link: "plink_pack" });
  await webhookStripe(s);
  await store().patch(`stripe:${s.id}`, { packs_entrega: undefined, pack_repo: "dueno/pack-marketing-viejo", pack_invitacion_estado: "enviada" });
  const p = (await get(`/api/pago?session_id=${s.id}`)).body.packs[0];
  assert.equal(p.repo_url, "https://github.com/dueno/pack-marketing-viejo");
  assert.equal(p.invitaciones_url, "https://github.com/dueno/pack-marketing-viejo/invitations");
});

test("MP: los extras suman en pesos, viajan en la referencia y un pago menor no da acceso", async () => {
  await post("/api/mp-preferencia", { extras: ["video", "sesion"] });
  const pref = mock.st.preferencias[0];
  assert.deepEqual(pref.items.map(i => i.unit_price), [82500, 82500, 14850]);
  assert.match(pref.external_reference, /^cf\.[a-f0-9]{24}\.e-se-vi$/);
  const corto = pagoMp("approved", { monto: 82500, ref: pref.external_reference });
  assert.equal((await post("/api/mp-webhook", { type: "payment", data: { id: String(corto.id) } })).body.ignorado, "monto_invalido");
  const p = pagoMp("approved", { monto: 179850, ref: pref.external_reference });
  await post("/api/mp-webhook", { type: "payment", data: { id: String(p.id) } });
  const rec = await store().get(`mp:${p.id}`);
  assert.equal(rec.sesion, true);
  assert.deepEqual(rec.packs, ["video"]);
  const { IDS, corto: abreviar, leerExtras } = await import("../api/_lib/catalogo.js");
  await post("/api/mp-preferencia", { extras: IDS });
  const todos = mock.st.preferencias.at(-1).external_reference;
  assert.ok(todos.length <= 64, todos);
  assert.equal(new Set(IDS.map(abreviar)).size, IDS.length, "dos extras no pueden compartir abreviatura");
  assert.deepEqual(leerExtras(todos.split(".e-")[1]), IDS);
});

test("Landing: extras, precios y activos coinciden con el catálogo del servidor", async () => {
  delete process.env.EXTRAS_ACTIVOS;
  const { EXTRAS, activos, KIT, usdConKit } = await import("../api/_lib/catalogo.js");
  const { cfg } = await import("../api/_lib/config.js");
  const html = await fs.readFile(new URL("../kit-construi-con-ia/index.html", import.meta.url), "utf8");
  const CONFIG = new Function(`return ${html.match(/const CONFIG = (\{[\s\S]*?\n\});/)[1].replace(/\\r/g, "")}`)();
  assert.equal(CONFIG.kit, KIT.usd);
  assert.equal(CONFIG.kitArs, cfg().mp.monto);
  assert.equal(CONFIG.arsPorUsd, cfg().mp.arsPorUsd);
  assert.deepEqual(CONFIG.extras.map(x => [x.id, x.usd, x.despues]), Object.entries(EXTRAS).map(([id, x]) => [id, usdConKit(id), x.usdConKit && x.usd]));
  assert.deepEqual(CONFIG.extras.filter(x => x.activo).map(x => x.id), activos());
});

test("Landing: las preguntas visibles son las mismas que las de Google (JSON-LD)", async () => {
  const html = await fs.readFile(new URL("../kit-construi-con-ia/index.html", import.meta.url), "utf8");
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const faq = ld["@graph"].find(x => x["@type"] === "FAQPage").mainEntity.map(q => [q.name, q.acceptedAnswer.text]);
  const visibles = [...html.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(faq, visibles);
});
