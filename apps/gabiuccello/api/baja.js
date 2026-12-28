// /api/baja?c=<id de compra>&f=<firma> · baja de los mails de seguimiento.
// GET muestra el botón (los antivirus abren los links solos, así que abrir no alcanza). POST da la baja; también lo usa
// el botón "Cancelar suscripción" de Gmail (List-Unsubscribe-Post).
import { query, soloMetodo } from "./_lib/http.js";
import { store } from "./_lib/store.js";
import { firmaBajaValida } from "./_lib/mails.js";
import { log } from "./_lib/config.js";

const pagina = (res, status, titulo, cuerpo) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title>
<body style="font:17px/1.5 Arial,sans-serif;color:#0B0D12;max-width:480px;margin:15vh auto;padding:0 20px"><h1 style="font-size:26px">${titulo}</h1>${cuerpo}</body></html>`);
};

export default async function handler(req, res) {
  if (req.method !== "POST" && !soloMetodo(req, res, "GET")) return;
  const q = query(req), id = q.get("c") || "";
  if (!firmaBajaValida(id, q.get("f"))) return pagina(res, 400, "El link no es válido", "<p>Abrilo de nuevo desde el mail, completo.</p>");
  if (req.method === "GET") {
    return pagina(res, 200, "¿Dejamos de escribirte?", `<p>No vas a recibir más ideas ni ofertas del kit. Tu copia y tus packs siguen siendo tuyos.</p>
<form method="post"><button style="font:inherit;background:#2546F5;color:#fff;border:0;border-radius:12px;padding:12px 20px;cursor:pointer">Darme de baja</button></form>`);
  }
  try {
    if (await store().get(id)) await store().patch(id, { baja_en: new Date().toISOString() });
    log("baja", id);
    return pagina(res, 200, "Listo, te dimos de baja", "<p>No te mandamos más mails de seguimiento.</p>");
  } catch (err) {
    log("baja_error", id, err.message);
    return pagina(res, 500, "No pudimos darte de baja", "<p>Probá de nuevo en unos minutos.</p>");
  }
}
