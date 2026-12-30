// POST /api/suscribir · { email, herramienta, website? } · alta en la lista de correo desde /herramientas.
// "website" es un honeypot: si viene lleno es un bot y se responde ok sin guardar. El email nunca se loguea.
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { crearContacto, marcarOrigen } from "./_lib/servicios.js";
import { log } from "./_lib/config.js";

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const b = await jsonBody(req);
  if (!b) return send(res, 400, { ok: false, error: "json_invalido" });
  if (b.website) return send(res, 200, { ok: true });
  const email = String(b.email || "").trim().toLowerCase();
  if (email.length > 320 || !RE_EMAIL.test(email)) return send(res, 400, { ok: false, error: "email_invalido" });
  const herramienta = /^[a-z0-9-]{1,40}$/.test(b.herramienta || "") ? b.herramienta : "";
  try {
    await crearContacto(email);
    // Sin el origen el alta vale igual.
    if (herramienta) await marcarOrigen(email, herramienta).catch(err => log("origen_error", herramienta, err.message));
    log("suscripcion", herramienta);
    return send(res, 200, { ok: true });
  } catch (err) {
    log("suscripcion_error", herramienta, err.message);
    return send(res, 502, { ok: false, error: "no_disponible" });
  }
}
