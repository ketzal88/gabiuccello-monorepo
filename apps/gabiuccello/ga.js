// GA4 de gabiuccello.com. Misma propiedad que libro.gabiuccello.com (apps/7-pasos).
// Eventos propios: begin_checkout, purchase, generate_lead, agendar, contacto_dm, clic_links.
(function () {
  "use strict";
  var ID = "G-702RSH626P";
  var PROPIO = /(^|\.)gabiuccello\.com$/;
  var ruta = location.pathname;

  window.guEvento = window.guCompra = window.guCheckout = function () {};
  if (!PROPIO.test(location.hostname)) return; // localhost y previews de Vercel no miden

  // Solo pasan los parámetros de campaña: las URL del post-compra llevan session_id y payment_id, que abren la compra.
  function limpiar(url, sinUtm) {
    try {
      var u = new URL(url), q = new URLSearchParams();
      u.searchParams.forEach(function (v, k) {
        if (/^(gclid|gbraid|wbraid|dclid|srsltid|fbclid|ttclid|msclkid|gad_\w+)$/.test(k) || (!sinUtm && /^utm_/.test(k))) q.append(k, v);
      });
      var s = q.toString();
      return u.origin + u.pathname + (s ? "?" + s : "");
    } catch (e) { return ""; }
  }
  var origen = "";
  try { origen = new URL(document.referrer).hostname; } catch (e) { /* entrada directa */ }
  // Los UTM de links internos (blog, herramientas) pisarían el canal real por el que llegó la persona.
  var interno = PROPIO.test(origen);

  function grupo() {
    var r = ruta.replace(/^\/en(?=\/|$)/, "");
    var m = /^\/(kit-construi-con-ia|kit|blog|herramientas|tools|framework|agentes|consultoria|consulting|curso|course|propuestas|materia|taller-ia|links|aprender-claude-code)(?=[\/.]|$)/.exec(r);
    if (!m) return "home";
    return { "kit-construi-con-ia": "framework", kit: "framework", tools: "herramientas", consulting: "consultoria", course: "curso", "aprender-claude-code": "framework" }[m[1]] || m[1];
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var config = {
    page_location: limpiar(location.href, interno),
    page_referrer: document.referrer ? limpiar(document.referrer) : "",
    content_group: grupo()
  };
  // Volver de pagar no es una visita nueva que trajo Stripe o Mercado Pago.
  if (/(^|\.)(stripe\.com|mercadopago\.com(\.\w+)?|mercadolibre\.com(\.\w+)?|mpago\.la)$/.test(origen)) config.ignore_referrer = "true";
  window.gtag("js", new Date());
  window.gtag("config", ID, config);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);

  function evento(nombre, datos) { window.gtag("event", nombre, datos || {}); }
  window.guEvento = evento;

  var FRAMEWORK = { item_id: "code-framework", item_name: "Code Framework" };
  var SESION = { item_id: "sesion-1a1", item_name: "Sesión 1:1 de 1 hora" };
  var PACK = { item_id: "pack-marketing", item_name: "Pack de Marketing" };
  var PACKS = {
    marketing: PACK,
    video: { item_id: "pack-video", item_name: "Fábrica de videos virales" },
    cerebro: { item_id: "pack-cerebro", item_name: "Segundo cerebro con Obsidian" },
    ecommerce: { item_id: "pack-ecommerce", item_name: "Pack de Ecommerce" }
  };

  // Compra confirmada por /api/pago. d: { valor, moneda, producto, sesion, packs: [{ id }] }. El id va con hash y no se repite al reabrir el link.
  window.guCompra = function (pago, d) {
    if (!pago || /^cs_test_/.test(pago) || !d || !(d.valor > 0) || !window.crypto || !crypto.subtle) return;
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(pago)).then(function (b) {
      var id = Array.prototype.map.call(new Uint8Array(b).slice(0, 10), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      try {
        if (localStorage.getItem("gu_compra_" + id)) return;
        localStorage.setItem("gu_compra_" + id, "1");
      } catch (e) { /* GA4 también descarta el transaction_id repetido */ }
      var packs = (d.packs || []).map(function (p) { return PACKS[p.id]; }).filter(Boolean);
      var items = d.producto === "sesion" ? [SESION] : d.producto === "pack" ? packs
        : [FRAMEWORK].concat(d.sesion ? [SESION] : [], packs);
      evento("purchase", { transaction_id: id, value: d.valor, currency: d.moneda, items: items });
    });
  };

  // Pagos creados por API (kit con extras o pack suelto): no pasan por un link, los avisa la página.
  window.guCheckout = function (valor, moneda, extras, sinKit) {
    evento("begin_checkout", {
      value: valor, currency: moneda,
      items: (sinKit ? [] : [FRAMEWORK]).concat(extras.map(function (x) { return x === "sesion" ? SESION : PACKS[x]; }).filter(Boolean))
    });
  };

  // Precios de los links de pago de kit-construi-con-ia/index.html y gracias.html. Si cambian allá, cambian acá.
  var PAGOS = {
    "14A9AS0IFgNe4xgfXW7IY04": [50, "USD", [FRAMEWORK]],
    "4gM9AS4YV9kM9RA2767IY07": [100, "USD", [FRAMEWORK, SESION]],
    "28E6oG0IFfJad3M4fe7IY08": [150, "USD", [SESION]],
    "fZudR862ZeF64xg2767IY0a": [9, "USD", [PACK]],
    "138WCtx": [82500, "ARS", [FRAMEWORK]]
  };

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    var h = a.hostname;
    if (h === "buy.stripe.com" || h === "mpago.la") {
      var p = PAGOS[a.pathname.split("/").pop()];
      evento("begin_checkout", p ? { value: p[0], currency: p[1], items: p[2] } : {});
    } else if (h === "calendar.app.google" && grupo() !== "framework") {
      evento("agendar", { pagina: ruta }); // en framework agenda quien ya pagó
    } else if (h === "ig.me") {
      evento("contacto_dm", { pagina: ruta });
    }
  }, true);

  // La medición mejorada manda la URL de cada link saliente. En el post-compra las de GitHub llevan el usuario de quien compró.
  if (/^\/framework\/(gracias|thanks|pack)/.test(ruta)) {
    window.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest('a[href*="github.com"]')) ev.stopPropagation();
    }, true);
  }
})();
