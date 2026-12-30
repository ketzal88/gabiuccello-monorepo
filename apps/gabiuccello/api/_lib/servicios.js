// Clientes mínimos de Stripe, Mercado Pago, GitHub y Resend (fetch). Las bases de URL son configurables
// para poder probar contra servicios simulados.
import crypto from "node:crypto";
import Stripe from "stripe";
import { cfg, log } from "./config.js";

async function pedir(url, opts = {}) {
  const r = await fetch(url, opts);
  const txt = await r.text();
  let body = txt;
  try { body = txt ? JSON.parse(txt) : null; } catch { /* texto plano */ }
  return { status: r.status, ok: r.ok, body };
}

// ---------- Stripe ----------
let _stripe;
export function verificarEventoStripe(raw, firma) {
  const c = cfg().stripe;
  if (!c.webhookSecret) throw new Error("falta STRIPE_WEBHOOK_SECRET");
  _stripe ||= new Stripe(c.secret || "sk_test_sin_clave");
  return _stripe.webhooks.constructEvent(raw, firma, c.webhookSecret); // tira error si la firma no coincide o venció (tolerancia 300 s)
}

export async function sesionStripe(id) {
  const c = cfg().stripe;
  const r = await pedir(`${c.api}/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${c.secret}` },
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`stripe sesion ${r.status}`);
  return r.body;
}

// Stripe recibe form-urlencoded con claves anidadas: line_items[0][price_data][currency]=usd
function aForm(v, clave = "", out = new URLSearchParams()) {
  for (const [k, x] of Object.entries(v)) {
    const c = clave ? `${clave}[${k}]` : k;
    if (x && typeof x === "object") aForm(x, c, out); else out.append(c, String(x));
  }
  return out;
}

export async function crearSesionStripe(datos) {
  const c = cfg().stripe;
  const r = await pedir(`${c.api}/v1/checkout/sessions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.secret}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: aForm(datos).toString(),
  });
  if (!r.ok || !r.body?.url) throw new Error(`stripe crear sesion ${r.status} ${r.body?.error?.code || r.body?.error?.type || ""}`);
  return r.body;
}

// Precios comprados en la sesión (para saber si sumó el pack). La sesión del webhook no trae line_items.
export async function preciosSesionStripe(id) {
  const c = cfg().stripe;
  const r = await pedir(`${c.api}/v1/checkout/sessions/${encodeURIComponent(id)}/line_items?limit=20`, {
    headers: { Authorization: `Bearer ${c.secret}` },
  });
  if (!r.ok) throw new Error(`stripe line_items ${r.status}`);
  return (r.body?.data || []).map(l => l.price?.id).filter(Boolean);
}

// ---------- Mercado Pago ----------
export async function crearPreferenciaMp(pref, idem) {
  const c = cfg().mp;
  const r = await pedir(`${c.api}/checkout/preferences`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json", "X-Idempotency-Key": idem },
    body: JSON.stringify(pref),
  });
  if (!r.ok) throw new Error(`mp preferencia ${r.status}`);
  return r.body;
}

export async function pagoMp(id) {
  const c = cfg().mp;
  const r = await pedir(`${c.api}/v1/payments/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${c.token}` },
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`mp pago ${r.status}`);
  return r.body;
}

// Firma opcional de MP (x-signature: "ts=...,v1=..."). Manifest: id:<data.id>;request-id:<x-request-id>;ts:<ts>;
export function firmaMpValida({ firma, requestId, dataId }) {
  const secreto = cfg().mp.webhookSecret;
  if (!secreto) return true; // sin secreto configurado se confía en la consulta GET /v1/payments/{id}
  const partes = Object.fromEntries(String(firma || "").split(",").map(p => p.trim().split("=")));
  if (!partes.ts || !partes.v1) return false;
  let manifest = "";
  if (dataId) manifest += `id:${String(dataId).toLowerCase()};`;
  if (requestId) manifest += `request-id:${requestId};`;
  manifest += `ts:${partes.ts};`;
  const esperado = crypto.createHmac("sha256", secreto).update(manifest).digest("hex");
  const a = Buffer.from(esperado), b = Buffer.from(String(partes.v1));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- GitHub ----------
const ghHeaders = () => ({
  Authorization: `Bearer ${cfg().github.token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "code-framework-entrega",
});

export async function usuarioGithub(login) {
  const r = await pedir(`${cfg().github.api}/users/${encodeURIComponent(login)}`, { headers: ghHeaders() });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`github usuario ${r.status}`);
  return r.body;
}

export async function repoGithub(nombre) {
  const g = cfg().github;
  const r = await pedir(`${g.api}/repos/${g.owner}/${encodeURIComponent(nombre)}`, { headers: ghHeaders() });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`github repo ${r.status}`);
  return r.body;
}

// Copia de entrega: privada, desde la plantilla, en la organización que entrega el kit. 422 puede ser "ya existe" (carrera): se busca y se reusa.
export async function generarCopia(nombre, descripcion, plantilla = cfg().github.plantilla) {
  const g = cfg().github;
  const r = await pedir(`${g.api}/repos/${g.owner}/${encodeURIComponent(plantilla)}/generate`, {
    method: "POST",
    headers: { ...ghHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({ owner: g.owner, name: nombre, description: descripcion, private: true, include_all_branches: false }),
  });
  if (r.status === 201) return r.body;
  if (r.status === 422) {
    const existente = await repoGithub(nombre);
    if (existente) return existente;
  }
  throw new Error(`github generate ${r.status}`);
}

// La copia queda marcada como plantilla: así el comprador crea desde ella SU proyecto, en su cuenta.
export async function marcarPlantilla(repo) {
  const g = cfg().github;
  const r = await pedir(`${g.api}/repos/${g.owner}/${encodeURIComponent(repo)}`, {
    method: "PATCH",
    headers: { ...ghHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({ is_template: true }),
  });
  if (!r.ok) throw new Error(`github plantilla ${r.status}`);
}

// Acceso de SOLO LECTURA a la copia de entrega: lo que produce el comprador va a su cuenta, nunca a la nuestra.
// Sin "permission", GitHub da escritura. Si ya tenía acceso, este llamado le cambia el permiso a lectura. 201 = invitación creada o reenviada, 204 = ya tenía acceso.
export async function invitarGithub(repo, login) {
  const g = cfg().github;
  const r = await pedir(`${g.api}/repos/${g.owner}/${encodeURIComponent(repo)}/collaborators/${encodeURIComponent(login)}`, {
    method: "PUT",
    headers: { ...ghHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({ permission: "pull" }),
  });
  if (r.status === 201) return "enviada";
  if (r.status === 204) return "ya_tenia_acceso";
  throw new Error(`github invitar ${r.status}`);
}

// ---------- Resend ----------
export async function enviarMail({ to, subject, text, html, scheduledAt, idem, baja }) {
  const c = cfg().resend;
  const body = { from: c.from, to: [to], subject, text, html };
  if (c.replyTo) body.reply_to = c.replyTo;
  if (baja) body.headers = { "List-Unsubscribe": `<${baja}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
  if (scheduledAt) body.scheduled_at = scheduledAt;
  const r = await pedir(`${c.api}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.key}`, "Content-Type": "application/json", "Idempotency-Key": idem },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`resend ${r.status}`);
  return r.body.id;
}

// Alta en la lista de correo. 409/422 = el contacto ya existe: para el visitante es lo mismo que un alta.
export async function crearContacto(email) {
  const c = cfg().resend;
  const body = { email, unsubscribed: false };
  if (c.segment) body.segments = [{ id: c.segment }];
  const r = await pedir(`${c.api}/contacts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (r.status === 409 || r.status === 422) log("contacto_no_creado", r.status, r.body?.name || "");
  if (r.ok || r.status === 409 || r.status === 422) return true;
  throw new Error(`resend contacto ${r.status}`);
}

// Guarda de qué página vino el mail en la propiedad "origen" (creada a mano en Resend > Audience > Properties).
export async function marcarOrigen(email, origen) {
  const c = cfg().resend;
  const r = await pedir(`${c.api}/contacts/${encodeURIComponent(email)}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${c.key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ properties: { origen } }),
  });
  if (!r.ok) throw new Error(`resend origen ${r.status}`);
}

export async function cancelarMail(id) {
  const c = cfg().resend;
  const r = await pedir(`${c.api}/emails/${encodeURIComponent(id)}/cancel`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.key}` },
  });
  return r.ok;
}
