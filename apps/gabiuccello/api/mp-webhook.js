// POST /api/mp-webhook · Mercado Pago. Nunca confía en el aviso: confirma con GET /v1/payments/{id}.
import { rawBody, query, send, soloMetodo } from "./_lib/http.js";
import { pagoMp, firmaMpValida } from "./_lib/servicios.js";
import { clasificarMp, registrar, RE_PAGO_MP } from "./_lib/flujo.js";
import { log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const q = query(req);
  let body = {};
  try { body = JSON.parse((await rawBody(req)) || "{}"); } catch { body = {}; }
  const tipo = body.type || body.topic || q.get("type") || q.get("topic");
  const id = String(q.get("data.id") || body.data?.id || (tipo === "payment" ? q.get("id") : "") || "");
  if (tipo !== "payment" || !RE_PAGO_MP.test(id)) return send(res, 200, { ignorado: tipo || "sin_tipo" });

  if (!firmaMpValida({ firma: req.headers["x-signature"], requestId: req.headers["x-request-id"], dataId: id })) {
    log("mp_firma_invalida");
    return send(res, 401, { error: "firma_invalida" });
  }
  try {
    const pago = await pagoMp(id);
    if (!pago) return send(res, 200, { ignorado: "no_encontrado" });
    const r = clasificarMp(pago);
    if (r.estado !== "pagado") return send(res, 200, { ignorado: r.estado });
    const rec = await registrar(r.compra);
    return send(res, 200, { ok: true, id: rec.id });
  } catch (err) {
    log("mp_error", `mp:${id}`, err.message);
    return send(res, 500, { error: "reintentar" });
  }
}
