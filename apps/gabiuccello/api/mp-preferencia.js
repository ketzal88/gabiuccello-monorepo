// POST /api/mp-preferencia · crea el Checkout Pro de Mercado Pago. El monto sale del servidor, nunca del cliente.
import crypto from "node:crypto";
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { crearPreferenciaMp } from "./_lib/servicios.js";
import { cfg, log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const c = cfg();
  const body = (await jsonBody(req)) || {};
  const visita = /^\d{13}$/.test(String(body.visita || "")) ? String(body.visita) : "";
  const token = crypto.randomBytes(12).toString("hex");
  const ref = `cf.${token}${visita ? `.v${visita}` : ""}`;
  try {
    const pref = await crearPreferenciaMp({
      items: [{ id: "code-framework", title: c.mp.titulo, quantity: 1, unit_price: c.mp.monto, currency_id: "ARS" }],
      back_urls: { success: c.gracias, pending: c.gracias, failure: `${c.sitio}/framework/#oferta` },
      auto_return: "approved",
      notification_url: `${c.sitio}/api/mp-webhook`,
      external_reference: ref,
      statement_descriptor: "CODE FRAMEWORK",
    }, token);
    log("mp_preferencia", token);
    return send(res, 200, { url: pref.init_point });
  } catch (err) {
    log("mp_preferencia_error", token, err.message);
    return send(res, 502, { error: "no_disponible" });
  }
}
