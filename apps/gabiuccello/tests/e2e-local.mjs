// Corrida de punta a punta con servicios simulados y el registro en "Supabase" simulado (PostgREST).
// Firma de Stripe generada con la librería oficial (modo test). Correr: npm run e2e
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Stripe from "stripe";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";

const mock = await iniciarMock();
envDePrueba(mock.url, "supabase");
const sitio = await iniciarSitio();
const stripe = new Stripe("sk_test_mock");
const H = 3600e3;
let fallas = 0;
const ok = (cond, txt) => { console.log(`${cond ? "OK   " : "FALLA"} ${txt}`); if (!cond) fallas++; };
const get = async p => { const r = await fetch(sitio.url + p); return { status: r.status, body: await r.json() }; };
const post = async (p, d) => { const r = await fetch(sitio.url + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); return { status: r.status, body: await r.json() }; };
const resumenMails = desde => mock.st.mails.slice(desde).map(m => `   - "${m.subject}" ${m.scheduled_at ? `programado +${Math.round((Date.parse(m.scheduled_at) - Date.now()) / H)} h` : "inmediato"}${m.cancelado ? " (cancelado)" : ""}`).join("\n");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PERFIL = fs.mkdtempSync(path.join(os.tmpdir(), "cf-e2e-chrome-"));
const render = url => new Promise(res => {
  if (!fs.existsSync(CHROME)) return res(null);
  execFile(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${PERFIL}`, "--no-first-run", "--virtual-time-budget=4000", "--dump-dom", url], { timeout: 30000 }, (err, out) => res(err ? null : out));
});
const visible = (dom, id) => new RegExp(`id="${id}"(?![^>]*hidden)`).test(dom);

mock.st.usuarios.set("comprador-dev", { login: "comprador-dev", type: "User" });

console.log("\n== 1. Stripe: combo framework + sesión (USD 100) ==");
const sid = `cs_test_${crypto.randomBytes(12).toString("hex")}`;
const sesion = { id: sid, object: "checkout.session", status: "complete", payment_status: "paid", amount_total: 10000, currency: "usd",
  payment_link: "plink_combo", created: Math.floor(Date.now() / 1000), customer_details: { email: "comprador@ejemplo.test" } };
mock.st.sesiones.set(sid, sesion);
const payload = JSON.stringify({ id: "evt_e2e_1", object: "event", type: "checkout.session.completed", data: { object: sesion } });
const firma = stripe.webhooks.generateTestHeaderString({ payload, secret: process.env.STRIPE_WEBHOOK_SECRET });
let r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": firma }, body: payload });
ok(r.status === 200, `webhook firmado con stripe.webhooks.generateTestHeaderString -> ${r.status} ${JSON.stringify(await r.json())}`);
r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": firma.replace(/v1=(.)/, (_, c) => `v1=${c === "0" ? "1" : "0"}`) }, body: payload });
ok(r.status === 400, `misma carga con firma alterada -> ${r.status}`);
r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": firma }, body: payload });
ok(r.status === 200 && mock.st.mails.length === 3, `webhook repetido -> ${r.status}, mails siguen en ${mock.st.mails.length}`);
console.log(" mails:\n" + resumenMails(0));
let p = await get(`/api/pago?session_id=${sid}`);
ok(p.body.pagado && p.body.sesion && p.body.agenda, `gracias -> pagado=${p.body.pagado} sesion=${p.body.sesion} agenda=${!!p.body.agenda}`);
let g = await post("/api/github-usuario", { session_id: sid, github: "usuario-que-no-existe" });
ok(g.status === 404, `usuario GitHub inexistente -> ${g.status} ${g.body.error}`);
g = await post("/api/github-usuario", { session_id: sid, github: "comprador-dev" });
ok(g.status === 200 && g.body.invitacion_estado === "enviada", `usuario válido -> ${g.status} invitación ${g.body.invitacion_estado}`);
g = await post("/api/github-usuario", { session_id: sid, github: "comprador-dev" });
ok(mock.st.generados.length === 1 && g.body.invitacion_estado === "ya_tenia_acceso", `reintento -> ${g.status} ${g.body.invitacion_estado}, reinvitaciones a GitHub: ${mock.st.invitaciones.length} (copias generadas: ${mock.st.generados.length}, repo invitado: ${mock.st.invitaciones[0]?.repo})`);
console.log(" mails después de cargar GitHub:\n" + resumenMails(0));
const fila = mock.st.filas.get(`stripe:${sid}`);
const { email, ...sinPersonales } = fila;
console.log(" fila en cf_compras (sin el mail):", JSON.stringify({ ...sinPersonales, github_usuario: fila.github_usuario ? "(cargado)" : null, mails: Object.keys(fila.mails) }));
let dom = await render(`${sitio.url}/framework/gracias.html?session_id=${sid}`);
if (dom) ok(visible(dom, "ok") && visible(dom, "paso3-sesion") && !visible(dom, "pro") && !visible(dom, "sinpago") && /Tu copia está lista/.test(dom), "gracias.html en Chrome headless: pago confirmado, agenda visible, sin oferta de sesión, copia lista");
else console.log("     (Chrome headless no disponible: render sin probar)");

console.log("\n== 2. Mercado Pago: Checkout Pro, framework solo ==");
const desde = mock.st.mails.length;
const pref = await post("/api/mp-preferencia", {});
const ref = mock.st.preferencias.at(-1).external_reference;
ok(pref.status === 200 && /^cf\.[a-f0-9]{24}$/.test(ref), `preferencia creada -> ${pref.status}, monto ${mock.st.preferencias.at(-1).items[0].unit_price} ARS, auto_return ${mock.st.preferencias.at(-1).auto_return}`);
const pid = "1330000001";
mock.st.pagos.set(pid, { id: Number(pid), status: "pending", currency_id: "ARS", transaction_amount: 82500, external_reference: ref, date_created: new Date().toISOString(), payer: { email: "compradora@ejemplo.test" } });
r = await post("/api/mp-webhook", { type: "payment", data: { id: pid } });
ok(r.body.ignorado === "pendiente", `aviso con pago pendiente -> ${JSON.stringify(r.body)}`);
p = await get(`/api/pago?payment_id=${pid}&external_reference=${ref}`);
ok(!p.body.pagado && p.body.motivo === "pendiente", `gracias con pago pendiente -> ${JSON.stringify(p.body)}`);
mock.st.pagos.get(pid).status = "approved";
r = await post("/api/mp-webhook", { type: "payment", data: { id: pid } });
r = await post("/api/mp-webhook", { type: "payment", data: { id: pid } });
ok(r.status === 200 && mock.st.mails.length - desde === 3, `aviso aprobado (x2) -> ${r.status}, mails nuevos: ${mock.st.mails.length - desde}`);
p = await get(`/api/pago?collection_id=${pid}&external_reference=${ref}&collection_status=approved`);
ok(p.body.pagado && !p.body.sesion && p.body.agenda === null && !!p.body.sesion_url, `gracias -> pagado=${p.body.pagado} sesion=${p.body.sesion} agenda=${p.body.agenda} sesion_url=${!!p.body.sesion_url}`);
dom = await render(`${sitio.url}/framework/gracias.html?payment_id=${pid}&external_reference=${ref}`);
if (dom) ok(visible(dom, "ok") && visible(dom, "paso3-pedidos") && !visible(dom, "paso3-sesion") && visible(dom, "pro") && /sesion\.test\/usd150/.test(dom), "gracias.html en Chrome headless: sin agenda, muestra PEDIDOS.md y ofrece la sesión de USD 150");

console.log("\n== 3. Sesión suelta (USD 150): sesion.html ==");
const sid2 = `cs_test_${crypto.randomBytes(12).toString("hex")}`;
mock.st.sesiones.set(sid2, { id: sid2, object: "checkout.session", status: "complete", payment_status: "paid", amount_total: 15000, currency: "usd",
  payment_link: "plink_sesion", created: Math.floor(Date.now() / 1000), customer_details: { email: "otra@ejemplo.test" } });
p = await get(`/api/pago?tipo=sesion&session_id=${sid2}`);
ok(p.body.pagado && p.body.agenda, `sesión suelta -> pagado=${p.body.pagado} agenda=${!!p.body.agenda}`);
p = await get(`/api/pago?tipo=sesion&session_id=${sid}`);
ok(!p.body.pagado, `pago del combo no sirve como sesión suelta -> ${JSON.stringify(p.body)}`);
dom = await render(`${sitio.url}/framework/sesion.html?session_id=${sid2}`);
if (dom) ok(visible(dom, "ok") && !visible(dom, "sinpago") && /agenda\.test\/sesion/.test(dom), "sesion.html en Chrome headless: pago confirmado y agenda");
dom = await render(`${sitio.url}/framework/sesion.html?session_id=cs_test_inventado1234567890`);
if (dom) ok(visible(dom, "sinpago") && !visible(dom, "ok") && !/agenda\.test/.test(dom), "sesion.html sin pago: sin agenda");

console.log("\n== 4. gracias.html sin pago ==");
p = await get("/api/pago");
ok(!p.body.pagado, `sin parámetros -> ${JSON.stringify(p.body)}`);
p = await get(`/api/pago?payment_id=${pid}&external_reference=cf.${"0".repeat(24)}`);
ok(!p.body.pagado, `payment_id real con referencia inventada -> ${JSON.stringify(p.body)}`);
g = await post("/api/github-usuario", { session_id: "cs_test_inventado1234567890", github: "comprador-dev" });
ok(g.status === 403, `pedir acceso sin pago -> ${g.status} ${g.body.error}`);
dom = await render(`${sitio.url}/framework/gracias.html`);
if (dom) ok(visible(dom, "sinpago") && !visible(dom, "ok") && !/calendar\.google/.test(dom), "gracias.html en Chrome headless sin pago: mensaje y contacto, sin agenda ni acceso");

console.log("\n== 5. Pack de Marketing suelto (USD 9): pack.html ==");
const sid3 = `cs_test_${crypto.randomBytes(12).toString("hex")}`;
const sesPack = { id: sid3, object: "checkout.session", status: "complete", payment_status: "paid", amount_total: 900, currency: "usd",
  payment_link: "plink_pack", created: Math.floor(Date.now() / 1000), customer_details: { email: "pack@ejemplo.test" } };
mock.st.sesiones.set(sid3, sesPack);
const pl3 = JSON.stringify({ id: "evt_e2e_pack", object: "event", type: "checkout.session.completed", data: { object: sesPack } });
r = await fetch(`${sitio.url}/api/stripe-webhook`, { method: "POST", headers: { "Stripe-Signature": stripe.webhooks.generateTestHeaderString({ payload: pl3, secret: process.env.STRIPE_WEBHOOK_SECRET }) }, body: pl3 });
ok(r.status === 200 && mock.st.filas.get(`stripe:${sid3}`)?.producto === "pack", `webhook pack suelto -> ${r.status} producto=${mock.st.filas.get(`stripe:${sid3}`)?.producto}`);
dom = await render(`${sitio.url}/framework/pack.html?session_id=${sid3}`);
if (dom) ok(visible(dom, "ok") && visible(dom, "gh-form") && !visible(dom, "sinpago"), "pack.html en Chrome headless: pago confirmado y formulario de GitHub");
g = await post("/api/github-usuario", { session_id: sid3, github: "comprador-dev" });
ok(g.status === 200 && g.body.packs[0].repo_url === "https://github.com/dueno/pack-marketing-comprador-dev", `GitHub en pack suelto -> ${g.status} ${g.body.packs[0].repo_url}`);
dom = await render(`${sitio.url}/framework/pack.html?session_id=${sid3}`);
if (dom) ok(visible(dom, "ok") && !visible(dom, "gh-form") && /Tu copia está lista/.test(dom), "pack.html después de cargar GitHub: copia lista");
dom = await render(`${sitio.url}/framework/gracias.html?payment_id=${pid}&external_reference=${ref}`);
if (dom) ok(visible(dom, "ofertas") && !visible(dom, "packs") && /Sumarlo por USD 9/.test(dom), "gracias.html sin pack: ofrece el pack de USD 9");

console.log(`\nLlamadas a servicios simulados: ${mock.st.llamadas.length} · invitaciones GitHub: ${mock.st.invitaciones.length} · mails: ${mock.st.mails.length} (${mock.st.mails.filter(m => m.cancelado).length} cancelado)`);
console.log(fallas ? `\n${fallas} FALLA(S)` : "\nTodo OK");
await sitio.cerrar(); await mock.cerrar();
fs.rmSync(PERFIL, { recursive: true, force: true, maxRetries: 3 });
process.exit(fallas ? 1 : 0);
