// Configuración del post-compra de Code Framework. Todo sale de env vars (ver .env.example).
// Se lee en cada llamada para que los tests puedan cambiar el entorno.
const e = (k, d) => (process.env[k] === undefined || process.env[k] === "" ? d : process.env[k]);
const lista = v => String(v || "").split(",").map(x => x.trim()).filter(Boolean);

export function cfg() {
  const sitio = e("SITE_URL", "https://gabiuccello.com").replace(/\/$/, "");
  const owner = e("GITHUB_OWNER", "");
  const plantilla = e("GITHUB_PLANTILLA", "");
  return {
    sitio,
    gracias: `${sitio}/framework/gracias.html`,
    graciasEn: `${sitio}/framework/thanks.html`,
    // Agenda de la sesión 1:1 de 1 hora: solo se muestra a quien la pagó (combo o sesión suelta).
    agendaUrl: e("AGENDA_URL", ""),
    // Upsell: sesión 1:1 de 1 hora suelta, USD 150 (Stripe). No hay link en pesos.
    sesionUrl: e("SESION_URL", "https://buy.stripe.com/28E6oG0IFfJad3M4fe7IY08"),
    // La misma para quien compró en inglés: la referencia hace que sesion.html lo mande a session.html.
    get sesionUrlEn() { return this.sesionUrl && `${this.sesionUrl}?client_reference_id=en&locale=en`; },
    // Pack de Marketing suelto, USD 9 (Stripe, redirige a /framework/pack.html). Se ofrece a quien no lo sumó.
    packUrl: e("PACK_URL", "https://buy.stripe.com/fZudR862ZeF64xg2767IY0a"),
    // Seguimiento a compradores (cron diario). Sin CRON_SECRET no sale ningún mail de seguimiento.
    cronSecret: e("CRON_SECRET", ""),
    // Beneficio por ser cliente, en el mail del día 45. Sin código creado en Stripe, el mail sale sin esta parte.
    clienteCodigo: e("CLIENTE_CODIGO", ""),
    clienteBeneficio: e("CLIENTE_BENEFICIO", ""), // ej.: "20% de descuento"
    stripe: {
      secret: e("STRIPE_SECRET_KEY", ""),
      webhookSecret: e("STRIPE_WEBHOOK_SECRET", ""),
      // plink_... de Code Framework solo (lista separada por coma). Vacío = se reconoce por monto.
      paymentLinks: lista(e("STRIPE_PAYMENT_LINK_ID", "")),
      // plink_... del combo framework + sesión 1 h (USD 100). Default: link live creado el 2026-12-21.
      paymentLinksCombo: lista(e("STRIPE_PAYMENT_LINK_COMBO", "plink_1UpBqjBpBHtGmaIkpOke17yi")),
      // plink_... de la sesión suelta (USD 150): no entra al post-compra del framework, solo habilita la agenda.
      paymentLinksSesion: lista(e("STRIPE_PAYMENT_LINK_SESION", "plink_1UpBqkBpBHtGmaIkcuZhuOvU")),
      // Pack de skills de Marketing (USD 9): ítem opcional en los links del framework y del combo, y link suelto.
      paymentLinksPack: lista(e("STRIPE_PAYMENT_LINK_PACK", "plink_1UpDosBpBHtGmaIkHAPtFg59")),
      precioPack: lista(e("STRIPE_PRECIO_PACK", "price_1UpDnpBpBHtGmaIkzM65qkdk")),
      montoPackCentavos: Number(e("STRIPE_MONTO_PACK_CENTAVOS", "900")),
      montoCentavos: Number(e("STRIPE_MONTO_CENTAVOS", "5000")),
      montoComboCentavos: Number(e("STRIPE_MONTO_COMBO_CENTAVOS", "10000")),
      montoSesionCentavos: Number(e("STRIPE_MONTO_SESION_CENTAVOS", "15000")),
      moneda: "usd",
      api: e("STRIPE_API_BASE", "https://api.stripe.com"),
    },
    mp: {
      token: e("MP_ACCESS_TOKEN", ""),
      webhookSecret: e("MP_WEBHOOK_SECRET", ""),
      monto: Number(e("MP_MONTO_ARS", "82500")),
      arsPorUsd: Number(e("MP_ARS_POR_USD", "1650")), // para los extras; el kit usa MP_MONTO_ARS
      titulo: e("MP_TITULO", "Kit Construí con IA"),
      api: e("MP_API_BASE", "https://api.mercadopago.com"),
    },
    github: {
      token: e("GITHUB_TOKEN", ""),
      owner,      // organización dueña de la plantilla y de cada copia de entrega (solo lectura para el comprador)
      plantilla,  // repo marcado como "template repository"; nunca se invita a nadie acá
      prefijo: e("GITHUB_COPIA_PREFIJO", "code-framework"), // copia por comprador: <prefijo>-<usuario>
      // Kit en inglés: otra plantilla, y otro prefijo para que no choque con la copia en español de la misma persona.
      plantillaEn: e("GITHUB_PLANTILLA_EN", "code-framework-en"),
      prefijoEn: e("GITHUB_COPIA_PREFIJO_EN", "build-with-ai-kit"),
      // Los packs tienen su propia plantilla y prefijo en catalogo.js.
      api: e("GITHUB_API_BASE", "https://api.github.com"),
    },
    resend: {
      key: e("RESEND_API_KEY", ""),
      from: e("MAIL_FROM", ""),
      replyTo: e("MAIL_REPLY_TO", ""),
      segment: e("RESEND_SEGMENT_ID", ""), // segmento de la lista de correo de /herramientas (opcional)
      api: e("RESEND_API_BASE", "https://api.resend.com"),
    },
    store: {
      tipo: e("STORE", "supabase"),
      url: e("SUPABASE_URL", "").replace(/\/$/, ""),
      key: e("SUPABASE_SERVICE_ROLE_KEY", ""),
      tabla: e("SUPABASE_TABLA", "cf_compras"),
      coleccion: e("FIRESTORE_COLECCION", "cf_compras"),
      firebase: {
        projectId: e("FIREBASE_PROJECT_ID", ""),
        clientEmail: e("FIREBASE_ADMIN_CLIENT_EMAIL", ""),
        privateKey: e("FIREBASE_ADMIN_PRIVATE_KEY", ""), // con \n literales, como en el proyecto del libro
      },
    },
  };
}

// Logs sin datos personales: solo evento e id de compra.
export function log(evento, id, extra = "") {
  console.log(`[cf] ${evento} ${id || ""} ${extra}`.trim());
}
