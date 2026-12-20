// Configuración del post-compra de Code Framework. Todo sale de env vars (ver .env.example).
// Se lee en cada llamada para que los tests puedan cambiar el entorno.
const e = (k, d) => (process.env[k] === undefined || process.env[k] === "" ? d : process.env[k]);

export function cfg() {
  const sitio = e("SITE_URL", "https://gabiuccello.com").replace(/\/$/, "");
  const owner = e("GITHUB_OWNER", "");
  const plantilla = e("GITHUB_PLANTILLA", "");
  return {
    sitio,
    gracias: `${sitio}/framework/gracias.html`,
    regaloHoras: Number(e("REGALO_HORAS", "48")),
    // Si el comprador llega sin primera visita registrada (otro navegador, link directo): ¿le toca el regalo?
    regaloSiFaltaVisita: e("REGALO_SI_FALTA_VISITA", "1") === "1",
    agendaUrl: e("AGENDA_URL", ""),
    proUrl: { stripe: e("PRO_URL_STRIPE", ""), mercadopago: e("PRO_URL_MP", "") },
    stripe: {
      secret: e("STRIPE_SECRET_KEY", ""),
      webhookSecret: e("STRIPE_WEBHOOK_SECRET", ""),
      paymentLink: e("STRIPE_PAYMENT_LINK_ID", ""), // plink_...: separa Code Framework de la Sesión Pro (misma cuenta)
      montoCentavos: Number(e("STRIPE_MONTO_CENTAVOS", "5000")),
      moneda: "usd",
      api: e("STRIPE_API_BASE", "https://api.stripe.com"),
    },
    mp: {
      token: e("MP_ACCESS_TOKEN", ""),
      webhookSecret: e("MP_WEBHOOK_SECRET", ""),
      monto: Number(e("MP_MONTO_ARS", "82500")),
      titulo: e("MP_TITULO", "Code Framework"),
      api: e("MP_API_BASE", "https://api.mercadopago.com"),
    },
    github: {
      token: e("GITHUB_TOKEN", ""),
      owner,      // cuenta personal de Gabriel: dueña de la plantilla y de cada copia
      plantilla,  // repo marcado como "template repository"; nunca se invita a nadie acá
      prefijo: e("GITHUB_COPIA_PREFIJO", "code-framework"), // copia por comprador: <prefijo>-<usuario>
      api: e("GITHUB_API_BASE", "https://api.github.com"),
    },
    resend: {
      key: e("RESEND_API_KEY", ""),
      from: e("MAIL_FROM", ""),
      replyTo: e("MAIL_REPLY_TO", ""),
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
