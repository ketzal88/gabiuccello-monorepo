// POST /api/mp-preferencia · { extras?: ["sesion","marketing"] } · crea el Checkout Pro de Mercado Pago.
// El navegador solo dice qué extras eligió: los montos salen del servidor.
import crypto from "node:crypto";
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { crearPreferenciaMp } from "./_lib/servicios.js";
import { EXTRAS, validarExtras, corto, usdConKit } from "./_lib/catalogo.js";
import { cfg, log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const c = cfg();
  const extras = validarExtras((await jsonBody(req))?.extras);
  if (!extras) return send(res, 400, { error: "extra_invalido" });
  const token = crypto.randomBytes(12).toString("hex");
  const ref = `cf.${token}${extras.length ? `.e-${extras.map(corto).join("-")}` : ""}`; // los extras viajan en la referencia y el pago se valida contra su precio
  try {
    const pref = await crearPreferenciaMp({
      items: [{ id: "code-framework", title: c.mp.titulo, quantity: 1, unit_price: c.mp.monto, currency_id: "ARS" },
        ...extras.map(id => ({ id, title: EXTRAS[id].nombre, quantity: 1, unit_price: usdConKit(id) * c.mp.arsPorUsd, currency_id: "ARS" }))],
      back_urls: { success: c.gracias, pending: c.gracias, failure: `${c.sitio}/kit-construi-con-ia/#oferta` },
      auto_return: "approved",
      notification_url: `${c.sitio}/api/mp-webhook`,
      external_reference: ref,
      statement_descriptor: "GABI UCCELLO",
    }, token);
    log("mp_preferencia", token);
    return send(res, 200, { url: pref.init_point });
  } catch (err) {
    log("mp_preferencia_error", token, err.message);
    return send(res, 502, { error: "no_disponible" });
  }
}
