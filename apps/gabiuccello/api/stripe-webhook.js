// POST /api/stripe-webhook · Stripe: checkout.session.completed (y async_payment_succeeded). Firma verificada.
import { rawBody, send, soloMetodo } from "./_lib/http.js";
import { verificarEventoStripe } from "./_lib/servicios.js";
import { clasificarStripe, registrar, registrarSesionSuelta } from "./_lib/flujo.js";
import { log } from "./_lib/config.js";

const EVENTOS = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded"]);

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const raw = await rawBody(req);
  let evento;
  try {
    evento = verificarEventoStripe(raw, req.headers["stripe-signature"]);
  } catch {
    log("stripe_firma_invalida");
    return send(res, 400, { error: "firma_invalida" });
  }
  if (!EVENTOS.has(evento.type)) return send(res, 200, { ignorado: evento.type });
  try {
    const rec = await registrarSesionSuelta(evento.data.object);
    if (rec) return send(res, 200, { ok: true, id: rec.id });
  } catch (err) {
    log("stripe_sesion_error", evento.data.object.id, err.message);
    return send(res, 500, { error: "reintentar" });
  }
  const r = clasificarStripe(evento.data.object);
  if (r.estado !== "pagado") return send(res, 200, { ignorado: r.estado });
  try {
    const rec = await registrar(r.compra);
    return send(res, 200, { ok: true, id: rec.id });
  } catch (err) {
    log("stripe_error", r.compra.id, err.message);
    return send(res, 500, { error: "reintentar" }); // Stripe reintenta; el registro es idempotente
  }
}
