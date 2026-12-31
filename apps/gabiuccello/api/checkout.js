// POST /api/checkout · { extras: ["sesion","marketing"] } = kit + extras  |  { pack: "video" } = un pack suelto.
// Con lang: "en" vende el kit en inglés (solo suma la sesión) y vuelve a las páginas en inglés.
// Crea el pago con tarjeta en Stripe. El navegador solo dice qué eligió: los montos salen del catálogo.
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { crearSesionStripe } from "./_lib/servicios.js";
import { KIT, EXTRAS, validarExtras, esPack, enIngles, usdConKit } from "./_lib/catalogo.js";
import { cfg, log } from "./_lib/config.js";

export const linea = (p, en = false) => ({
  quantity: 1,
  price_data: {
    currency: "usd", unit_amount: p.usd * 100,
    ...(en ? { product_data: { name: p.nombreEn } } : p.productoStripe ? { product: p.productoStripe } : { product_data: { name: p.nombre } }),
  },
});

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const b = await jsonBody(req);
  if (!b) return send(res, 400, { error: "json_invalido" });
  const suelto = b.pack !== undefined;
  const en = b.lang === "en";
  const extras = validarExtras(suelto ? [b.pack] : b.extras);
  if (!extras || (suelto && !esPack(extras[0])) || (en && (suelto || !extras.every(enIngles)))) return send(res, 400, { error: "extra_invalido" });
  const c = cfg();
  const vuelta = suelto ? `${c.sitio}/framework/pack.html` : en ? c.graciasEn : c.gracias;
  try {
    const s = await crearSesionStripe({
      mode: "payment",
      allow_promotion_codes: true, // como los links de pago; al apagar PRUEBA95 se puede sacar
      line_items: [...(suelto ? [] : [KIT]), ...extras.map(id => (suelto ? EXTRAS[id] : { ...EXTRAS[id], usd: usdConKit(id) }))].map(p => linea(p, en)),
      metadata: { cf: "1", producto: suelto ? "pack" : "framework", extras: extras.join(","), ...(en ? { lang: "en" } : {}) },
      ...(en ? { locale: "en" } : {}),
      success_url: `${vuelta}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${c.sitio}${en ? "/en/kit/" : "/kit-construi-con-ia/"}#oferta`,
    });
    log("stripe_checkout", s.id, extras.join(","));
    return send(res, 200, { url: s.url });
  } catch (err) {
    log("stripe_checkout_error", "", err.message);
    return send(res, 502, { error: "no_disponible" });
  }
}
