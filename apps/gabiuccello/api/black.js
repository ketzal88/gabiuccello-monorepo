// GET /api/black?c=<id de compra>&p=<pack>&v=<vencimiento>&f=<firma> · links del mail "Black del mes" (seguimiento.js).
// Lleva al pago de un pack a usdBlack, hasta la fecha del mail y solo si esa persona todavía no lo tiene.
import { query, soloMetodo, pagina } from "./_lib/http.js";
import { crearSesionStripe } from "./_lib/servicios.js";
import { firmaBlackValida, linkGracias } from "./_lib/mails.js";
import { packsDe } from "./_lib/flujo.js";
import { EXTRAS, activos, enIdioma, esPack } from "./_lib/catalogo.js";
import { store } from "./_lib/store.js";
import { cfg, log } from "./_lib/config.js";
import { linea } from "./checkout.js";

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "GET")) return;
  const q = query(req), id = q.get("c") || "", pack = q.get("p") || "", c = cfg();
  if (!esPack(pack) || !firmaBlackValida(id, pack, q.get("v"), q.get("f"))) return pagina(res, 400, "El link no es válido", "<p>Abrilo de nuevo desde el mail, completo.</p>");
  try {
    const rec = await store().get(id);
    if (!rec) return pagina(res, 404, "No encontramos tu compra", "<p>Abrí el link desde el mail del kit.</p>");
    const en = rec.idioma === "en", p = { ...EXTRAS[pack], ...enIdioma(pack, en) }, aviso = (estado, es, ing) => pagina(res, estado, ...(en ? [...ing, "en"] : es));
    const compra = linkGracias(rec).replace(/&/g, "&amp;");
    if (!activos(en).includes(pack)) return aviso(410, ["Este pack ya no está a la venta", "<p>Los que ya compraste siguen siendo tuyos.</p>"],
      ["This pack is no longer for sale", "<p>The ones you already bought are still yours.</p>"]);
    const mail = String(rec.email || "").trim().toLowerCase();
    const suyas = (await store().desde(new Date(Date.parse(rec.creado_en) - 60 * 86400e3).toISOString())).filter(r => mail && String(r.email || "").trim().toLowerCase() === mail);
    if ([rec, ...suyas].some(r => packsDe(r).includes(pack))) return aviso(200, ["Ya tenés este pack", `<p>Compraste ${p.el}. El acceso está en el mail de esa compra.</p>`],
      ["You already have this pack", `<p>You bought ${p.el}. Your access is in the email for that purchase.</p>`]);
    if (Date.now() > Number(q.get("v"))) return aviso(410, ["Tu Black ya terminó", `<p>Podés sumar ${p.el} a USD ${p.usd} desde <a href="${compra}">la página de tu compra</a>.</p>`],
      ["Your discount has ended", `<p>You can still add ${p.el} for USD ${p.usd} from <a href="${compra}">your purchase page</a>.</p>`]);
    const s = await crearSesionStripe({
      mode: "payment", // sin códigos: el descuento ya está en el precio
      ...(rec.email ? { customer_email: rec.email } : {}), // así la compra queda a nombre de la misma persona
      line_items: [linea({ ...p, usd: p.usdBlack }, en)],
      ...(en ? { locale: "en" } : {}),
      metadata: { cf: "1", producto: "pack", extras: pack, promo: "black", ...(en ? { lang: "en" } : {}) },
      success_url: `${c.sitio}/framework/${en ? "pack-en" : "pack"}.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${c.sitio}${en ? "/en/kit/" : "/kit-construi-con-ia/"}`,
    });
    log("black", id, `${pack} ${s.id}`);
    res.statusCode = 303;
    res.setHeader("Location", s.url);
    res.setHeader("Cache-Control", "no-store");
    return res.end();
  } catch (err) {
    log("black_error", id, err.message);
    return pagina(res, 502, "No pudimos abrir el pago", "<p>Probá de nuevo en unos minutos con el mismo link.</p>");
  }
}
