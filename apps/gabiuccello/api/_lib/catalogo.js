// Lo que se vende con el Kit Construí con IA: lista cerrada. Los precios salen de acá, nunca del navegador.
// En inglés (/en/kit/) cada pack tiene su propia plantilla de GitHub y su prefijo de copia, para no chocar con la copia en español
// de la misma persona. activoEn apaga un pack solo en inglés (y VIDEO_EN en scripts/kit-en/textos_landing.py).
// Para sacar un extra a la venta: subir su plantilla a GitHub, poner activo: true acá y en CONFIG.extras de
// kit-construi-con-ia/index.html (un test controla que coincidan).
const e = (k, d) => (process.env[k] === undefined || process.env[k] === "" ? d : process.env[k]);

export const KIT = { id: "code-framework", nombre: "Kit Construí con IA", nombreEn: "Build with AI Kit", usd: 50, productoStripe: "prod_Vq8eldTB8zGiwA" };

// Precios de los packs: usd = suelto, usdConKit = al sumarlo cuando compra el kit, usdBlack = oferta de 3 días al mes de la compra.
// El código CLIENTE30 de Stripe vale solo para los productos de los packs: un pack nuevo necesita su producto y un cupón nuevo.
export const EXTRAS = {
  sesion: {
    nombre: "Sesión 1:1 de 1 hora", nombreEn: "1-hour 1:1 session", usd: 50, activo: true, activoEn: true, productoStripe: "prod_VqtdZBsc0MmA5w",
  },
  marketing: {
    nombre: "Pack de Marketing", el: "el Pack de Marketing", listo: "está listo", usd: 9, usdConKit: 5, usdBlack: 6, activo: true, productoStripe: "prod_VqvfV8XF8JB9nf",
    plantilla: () => e("GITHUB_PLANTILLA_PACK", "code-framework-pack-marketing"), prefijo: () => e("GITHUB_COPIA_PREFIJO_PACK", "pack-marketing"),
    detalle: "30 skills que se suman a las de venta del kit, para poner precios, armar referidos, retener clientes y revisar tus campañas de Google Ads.",
    instalar: "Para instalarlo abrí el README de tu copia del pack: son dos pasos y Claude los puede hacer por vos.",
    nombreEn: "Marketing Pack", activoEn: true,
    plantillaEn: () => e("GITHUB_PLANTILLA_PACK_EN", "code-framework-pack-marketing-en"), prefijoEn: () => e("GITHUB_COPIA_PREFIJO_PACK_EN", "marketing-pack"),
    detalleEn: "30 skills on top of the sales ones in the kit, to set prices, build referrals, keep customers and review your Google Ads campaigns.",
    instalarEn: "To install it, open the README in your copy of the pack. There's a message to paste into Claude, and it does the rest.",
  },
  video: {
    nombre: "Fábrica de videos virales", el: "la Fábrica de videos virales", listo: "está lista", usd: 15, usdConKit: 9, usdBlack: 10, activo: true, productoStripe: "prod_VtWJ7xvCXIEPlI",
    plantilla: () => e("GITHUB_PLANTILLA_VIDEO", "code-framework-pack-video"), prefijo: () => e("GITHUB_COPIA_PREFIJO_VIDEO", "pack-video"),
    detalle: "Grabás a cámara y tu IA te devuelve el video en vertical, sin silencios y con subtítulos, títulos y sonidos. Corre en tu compu, con Windows 10 u 11.",
    instalar: "Abrí el README de tu copia desde una compu con Windows 10 u 11: ahí están los pasos para instalar Python y el resto. No funciona desde el celular ni desde la web de Claude o ChatGPT.",
    nombreEn: "Viral Video Factory", activoEn: false, // falta probar un video entero en inglés
    plantillaEn: () => e("GITHUB_PLANTILLA_VIDEO_EN", "code-framework-pack-video-en"), prefijoEn: () => e("GITHUB_COPIA_PREFIJO_VIDEO_EN", "video-factory"),
    detalleEn: "You record yourself talking to the camera and your AI gives you back a vertical video with the pauses cut and subtitles, titles and sounds added. It runs on your computer, with Windows 10 or 11.",
    instalarEn: "Open the README in your copy from a computer with Windows 10 or 11. It has the steps to install Python and the rest. It doesn't work from a phone or from the web versions of Claude or ChatGPT.",
  },
  cerebro: {
    nombre: "Segundo cerebro con Obsidian", el: "el Segundo cerebro con Obsidian", listo: "está listo", usd: 9, usdConKit: 5, usdBlack: 6, activo: true, productoStripe: "prod_VtWJ8IY7LFMPaL",
    plantilla: () => e("GITHUB_PLANTILLA_CEREBRO", "code-framework-pack-cerebro"), prefijo: () => e("GITHUB_COPIA_PREFIJO_CEREBRO", "pack-cerebro"),
    detalle: "Una carpeta de notas ya ordenada para Obsidian, que tu IA lee antes de contestarte.",
    instalar: "Abrí el README de tu copia: te guía para bajarla a tu compu y guardar tus notas en un repositorio privado de tu cuenta.",
    nombreEn: "Second Brain with Obsidian", activoEn: true,
    plantillaEn: () => e("GITHUB_PLANTILLA_CEREBRO_EN", "code-framework-pack-cerebro-en"), prefijoEn: () => e("GITHUB_COPIA_PREFIJO_CEREBRO_EN", "second-brain"),
    detalleEn: "A ready-made notes folder for Obsidian that your AI reads before it answers you.",
    instalarEn: "Open the README in your copy. It shows you how to download it to your computer and keep your notes in a private repository in your account.",
  },
  ecommerce: {
    nombre: "Pack de Ecommerce", el: "el Pack de Ecommerce", listo: "está listo", usd: 9, usdConKit: 5, usdBlack: 6, activo: true, productoStripe: "prod_VtWJriiaFGEPWV",
    plantilla: () => e("GITHUB_PLANTILLA_ECOMMERCE", "code-framework-pack-ecommerce"), prefijo: () => e("GITHUB_COPIA_PREFIJO_ECOMMERCE", "pack-ecommerce"),
    detalle: "12 skills en español para manejar tu tienda online: margen, ofertas, stock, fichas de producto y mensajes a tus clientes.",
    instalar: "Para instalarlo abrí el README de tu copia y seguí los pasos.",
    nombreEn: "Ecommerce Pack", activoEn: true,
    plantillaEn: () => e("GITHUB_PLANTILLA_ECOMMERCE_EN", "code-framework-pack-ecommerce-en"), prefijoEn: () => e("GITHUB_COPIA_PREFIJO_ECOMMERCE_EN", "ecommerce-pack"),
    detalleEn: "12 skills to run your online store: margins, offers, inventory, product pages and messages to your customers.",
    instalarEn: "To install it, open the README in your copy and follow the steps.",
  },
};

export const IDS = Object.keys(EXTRAS);
export const PACKS = IDS.filter(id => EXTRAS[id].plantilla);
export const esPack = id => PACKS.includes(id);

export function activos(en = false) {
  const forzados = e("EXTRAS_ACTIVOS", ""); // solo para probar: "sesion,marketing,video,cerebro"
  const venta = forzados ? forzados.split(",").map(x => x.trim()).filter(x => IDS.includes(x)) : IDS.filter(id => EXTRAS[id].activo);
  return en ? venta.filter(id => EXTRAS[id].activoEn) : venta;
}

// Lo que cambia con el idioma de la compra.
export const enIdioma = (id, en) => {
  const x = EXTRAS[id];
  return en
    ? { nombre: x.nombreEn, el: `the ${x.nombreEn}`, listo: "is ready", detalle: x.detalleEn, instalar: x.instalarEn, plantilla: x.plantillaEn, prefijo: x.prefijoEn }
    : { nombre: x.nombre, el: x.el, listo: x.listo, detalle: x.detalle, instalar: x.instalar, plantilla: x.plantilla, prefijo: x.prefijo };
};

// Lista pedida por el navegador -> lista válida, sin repetidos y en el orden del catálogo. null = pidió algo que no se vende.
export function validarExtras(pedido, en = false) {
  if (pedido === undefined || pedido === null) return [];
  if (!Array.isArray(pedido) || pedido.length > IDS.length) return null;
  const venta = activos(en);
  if (pedido.some(id => !venta.includes(id))) return null;
  return IDS.filter(id => pedido.includes(id));
}

// Lo ya cobrado se entrega aunque el extra se haya apagado después: acá solo se filtra lo que no existe.
export const leerExtras = txt => { const p = String(txt || "").split(/[,-]/); return IDS.filter(id => p.includes(id) || p.includes(corto(id))); };

// La referencia de Mercado Pago admite 64 caracteres: ahí cada extra viaja con sus dos primeras letras (se, ma, vi, ce, ec).
export const corto = id => id.slice(0, 2);

export const usdConKit = id => EXTRAS[id].usdConKit ?? EXTRAS[id].usd;
export const totalUsd = extras => KIT.usd + extras.reduce((s, id) => s + usdConKit(id), 0);
