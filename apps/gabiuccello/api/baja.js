// /api/baja?c=<id de compra>&f=<firma> · baja de los mails de seguimiento.
// GET muestra el botón (los antivirus abren los links solos, así que abrir no alcanza). POST da la baja; también lo usa
// el botón "Cancelar suscripción" de Gmail (List-Unsubscribe-Post).
import { query, soloMetodo, pagina } from "./_lib/http.js";
import { store } from "./_lib/store.js";
import { firmaBajaValida } from "./_lib/mails.js";
import { log } from "./_lib/config.js";

const ES = {
  invalido: ["El link no es válido", "<p>Abrilo de nuevo desde el mail, completo.</p>"],
  confirmar: ["¿Dejamos de escribirte?", "<p>No vas a recibir más ideas ni ofertas del kit. Tu copia y tus packs siguen siendo tuyos.</p>", "Darme de baja"],
  listo: ["Listo, te dimos de baja", "<p>No te mandamos más mails de seguimiento.</p>"],
  error: ["No pudimos darte de baja", "<p>Probá de nuevo en unos minutos.</p>"],
};
const EN = {
  confirmar: ["Stop these emails?", "<p>You won't get any more ideas or offers about the kit. Your copy is still yours.</p>", "Unsubscribe"],
  listo: ["You're unsubscribed", "<p>We won't send you any more follow-up emails.</p>"],
  error: ["We couldn't unsubscribe you", "<p>Please try again in a few minutes.</p>"],
};

export default async function handler(req, res) {
  if (req.method !== "POST" && !soloMetodo(req, res, "GET")) return;
  const q = query(req), id = q.get("c") || "";
  if (!firmaBajaValida(id, q.get("f"))) return pagina(res, 400, ...ES.invalido);
  const rec = await store().get(id).catch(() => null);
  const lang = rec?.idioma === "en" ? "en" : "es", T = lang === "en" ? EN : ES;
  if (req.method === "GET") {
    return pagina(res, 200, T.confirmar[0], `${T.confirmar[1]}
<form method="post"><button style="font:inherit;background:#2546F5;color:#fff;border:0;border-radius:12px;padding:12px 20px;cursor:pointer">${T.confirmar[2]}</button></form>`, lang);
  }
  try {
    if (await store().get(id)) await store().patch(id, { baja_en: new Date().toISOString() });
    log("baja", id);
    return pagina(res, 200, ...T.listo, lang);
  } catch (err) {
    log("baja_error", id, err.message);
    return pagina(res, 500, ...T.error, lang);
  }
}
