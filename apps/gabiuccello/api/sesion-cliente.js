// GET /api/sesion-cliente?c=<id de compra>&v=<vencimiento>&f=<firma> · link del mail de la semana 1.
// Lleva al pago de la sesión 1:1 al precio de cliente (el del catálogo). Una por persona y hasta la fecha del mail.
import { query, soloMetodo, pagina } from "./_lib/http.js";
import { crearSesionStripe } from "./_lib/servicios.js";
import { firmaSesionValida } from "./_lib/mails.js";
import { EXTRAS } from "./_lib/catalogo.js";
import { store } from "./_lib/store.js";
import { cfg, log } from "./_lib/config.js";
import { linea } from "./checkout.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "GET")) return;
  const q = query(req), id = q.get("c") || "", c = cfg();
  if (!firmaSesionValida(id, q.get("v"), q.get("f"))) return pagina(res, 400, "El link no es válido", "<p>Abrilo de nuevo desde el mail, completo.</p>");
  if (Date.now() > Number(q.get("v"))) {
    return pagina(res, 410, "Este precio ya venció", `<p>La sesión 1:1 de 1 hora sigue disponible a USD 150: <a href="${c.sesionUrl}">comprarla acá</a>.</p>`);
  }
  try {
    const rec = await store().get(id);
    if (!rec) return pagina(res, 404, "No encontramos tu compra", "<p>Abrí el link desde el mail del kit.</p>");
    const mail = String(rec.email || "").trim().toLowerCase();
    const suyas = (await store().desde(new Date(Date.parse(rec.creado_en) - 60 * 86400e3).toISOString())).filter(r => mail && String(r.email || "").trim().toLowerCase() === mail);
    if (rec.sesion || suyas.some(r => r.sesion)) {
      return pagina(res, 200, "Ya tenés tu sesión", `<p>Elegí el día y la hora acá: <a href="${c.agendaUrl}">abrir la agenda</a>.</p>`);
    }
    const s = await crearSesionStripe({
      mode: "payment",
      ...(rec.email ? { customer_email: rec.email } : {}), // así la compra queda a nombre de la misma persona
      line_items: [linea(EXTRAS.sesion)],
      metadata: { cf: "1", producto: "sesion", extras: "sesion" },
      success_url: `${c.sitio}/framework/sesion.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${c.sitio}/kit-construi-con-ia/`,
    });
    log("sesion_cliente", id, s.id);
    res.statusCode = 303;
    res.setHeader("Location", s.url);
    res.setHeader("Cache-Control", "no-store");
    return res.end();
  } catch (err) {
    log("sesion_cliente_error", id, err.message);
    return pagina(res, 502, "No pudimos abrir el pago", "<p>Probá de nuevo en unos minutos con el mismo link.</p>");
  }
}
