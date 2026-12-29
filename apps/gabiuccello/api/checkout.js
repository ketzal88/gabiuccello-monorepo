// POST /api/checkout · { extras: ["sesion","marketing"] } = kit + extras  |  { pack: "video" } = un pack suelto.
// Crea el pago con tarjeta en Stripe. El navegador solo dice qué eligió: los montos salen del catálogo.
import { jsonBody, send, soloMetodo } from "./_lib/http.js";
import { crearSesionStripe } from "./_lib/servicios.js";
import { KIT, EXTRAS, validarExtras, esPack } from "./_lib/catalogo.js";
import { cfg, log } from "./_lib/config.js";

export const linea = p => ({
  quantity: 1,
  price_data: {
    currency: "usd", unit_amount: p.usd * 100,
    ...(p.productoStripe ? { product: p.productoStripe } : { product_data: { name: p.nombre } }),
  },
});

export default async function handler(req, res) {
  if (!soloMetodo(req, res, "POST")) return;
  const b = await jsonBody(req);
  if (!b) return send(res, 400, { error: "json_invalido" });
  const suelto = b.pack !== undefined;
  const extras = validarExtras(suelto ? [b.pack] : b.extras);
  if (!extras || (suelto && !esPack(extras[0]))) return send(res, 400, { error: "extra_invalido" });
  const c = cfg();
  const vuelta = suelto ? `${c.sitio}/framework/pack.html` : c.gracias;
  try {
    const s = await crearSesionStripe({
      mode: "payment",
      allow_promotion_codes: true, // como los links de pago; al apagar PRUEBA95 se puede sacar
      line_items: [...(suelto ? [] : [KIT]), ...extras.map(id => EXTRAS[id])].map(linea),
      metadata: { cf: "1", producto: suelto ? "pack" : "framework", extras: extras.join(",") },
      success_url: `${vuelta}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${c.sitio}/kit-construi-con-ia/#oferta`,
    });
    log("stripe_checkout", s.id, extras.join(","));
    return send(res, 200, { url: s.url });
  } catch (err) {
    log("stripe_checkout_error", "", err.message);
    return send(res, 502, { error: "no_disponible" });
  }
}
