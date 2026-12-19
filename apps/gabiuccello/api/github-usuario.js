// POST /api/github-usuario · { session_id | payment_id + external_reference, github, email? }
// Solo con pago confirmado: valida el usuario e invita al repo del producto. Idempotente.
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { resolverCompra, cargarGithub, cargarEmail, asegurarMails, vistaPublica } from "./_lib/flujo.js";
import { log } from "./_lib/config.js";

const STATUS = { usuario_invalido: 400, usuario_no_existe: 404, ya_cargado: 409, copia_conflicto: 409, copia_fallo: 502 };

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const b = await jsonBody(req);
  if (!b) return send(res, 400, { error: "json_invalido" });
  try {
    const r = await resolverCompra(b);
    if (r.estado !== "pagado") return send(res, 403, { error: "sin_pago", motivo: r.estado });
    const rec = await cargarEmail(r.rec, b.email);
    const out = await cargarGithub(rec, b.github);
    const final = await asegurarMails(out.rec || rec); // si faltaba el mail: bienvenida y programados (sin recordatorio si ya cargó GitHub)
    if (out.error) return send(res, STATUS[out.error] || 400, { error: out.error, ...vistaPublica(final) });
    return send(res, 200, vistaPublica(final));
  } catch (err) {
    log("github_error", "", err.message);
    return send(res, 502, { error: "no_disponible" });
  }
}
