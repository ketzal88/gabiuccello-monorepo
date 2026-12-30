// GET /api/pago?session_id=cs_...  |  ?payment_id=...&external_reference=cf....  |  ?tipo=sesion&session_id=cs_...
// Estado del pago para gracias.html. Confirma contra el registro o el medio de pago, nunca por la visita.
import { query, send, soloMetodo } from "./_lib/http.js";
import { resolverCompra, resolverSesionSuelta, vistaPublica } from "./_lib/flujo.js";
import { log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "GET")) return;
  const q = query(req);
  try {
    if (q.get("tipo") === "sesion") { // sesión 1:1 suelta (sesion.html)
      const r = await resolverSesionSuelta(q.get("session_id"));
      return send(res, 200, r.estado === "pagado" ? { pagado: true, agenda: r.agenda, producto: "sesion", valor: r.valor, moneda: r.moneda, idioma: r.idioma } : { pagado: false, motivo: r.estado });
    }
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
