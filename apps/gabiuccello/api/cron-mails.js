// GET /api/cron-mails · lo llama Vercel una vez por día (vercel.json) con Authorization: Bearer CRON_SECRET.
// Sin CRON_SECRET cargado no manda nada: es el interruptor del seguimiento.
import { send, soloMetodo } from "./_lib/http.js";
import { correrSeguimiento } from "./_lib/seguimiento.js";
import { cfg, log } from "./_lib/config.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "GET")) return;
  const secreto = cfg().cronSecret;
  if (!secreto) return send(res, 503, { error: "apagado" });
  if (req.headers.authorization !== `Bearer ${secreto}`) return send(res, 401, { error: "no_autorizado" });
  try {
    return send(res, 200, await correrSeguimiento());
  } catch (err) {
    log("seguimiento_error", "", err.message);
    return send(res, 500, { error: "fallo" });
  }
}
