// GET /api/pago?session_id=cs_...  |  ?payment_id=...&external_reference=cf....
// Estado del pago para gracias.html. Confirma contra el registro o el medio de pago, nunca por la visita.
import { query, send, soloMetodo } from "./_lib/http.js";
import { resolverCompra, vistaPublica } from "./_lib/flujo.js";
import { log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "GET")) return;
  const q = query(req);
  try {
    const r = await resolverCompra({
      session_id: q.get("session_id"),
      payment_id: q.get("payment_id") || q.get("collection_id"),
      external_reference: q.get("external_reference"),
    });
    if (r.estado !== "pagado") return send(res, 200, { pagado: false, motivo: r.estado });
    return send(res, 200, vistaPublica(r.rec));
  } catch (err) {
    log("pago_error", "", err.message);
    return send(res, 502, { pagado: false, motivo: "error" });
  }
}
