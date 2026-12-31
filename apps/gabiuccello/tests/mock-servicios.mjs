// Servicios simulados: Stripe, Mercado Pago, GitHub, Resend y PostgREST (Supabase), todos en un puerto local.
import http from "node:http";

export async function iniciarMock() {
  const st = {
    sesiones: new Map(),       // Stripe checkout sessions
    pagos: new Map(),          // MP payments
    preferencias: [],
    checkouts: [],             // POST /checkout/sessions recibidos (form plano)
    fallarCheckout: false,
    usuarios: new Map(),       // login (minúsculas) -> {login, type}
    colaboradores: new Set(),  // "repo|login" con acceso
    invitaciones: [],          // PUT recibidos
    repos: new Map(),          // "owner/nombre" (minúsculas) -> repo
    generados: [],             // POST generate recibidos
    fallarGenerate: false,
    mails: [],                 // Resend: { id, to, subject, text, scheduled_at, cancelado }
    idem: new Map(),           // Idempotency-Key -> id
    contactos: [],             // Resend: POST /contacts recibidos
    fallarContactos: 0,        // status a devolver en /contacts (0 = normal)
    filas: new Map(),          // PostgREST
    llamadas: [],
  };
  let n = 0;
  const leer = req => new Promise(r => { let b = ""; req.on("data", c => (b += c)); req.on("end", () => r(b)); });
  const json = (res, code, data) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(data === undefined ? "" : JSON.stringify(data)); };

  const server = http.createServer(async (req, res) => {
    const u = new URL(req.url, "http://mock");
    const p = u.pathname;
    const body = await leer(req);
    st.llamadas.push(`${req.method} ${p}`);
    let m;
    if (p === "/news.json") return st.novedades ? json(res, 200, st.novedades) : json(res, 404, {});
    // Stripe
    if (p === "/stripe/v1/checkout/sessions" && req.method === "POST") {
      if (st.fallarCheckout) return json(res, 403, { error: { type: "invalid_request_error", code: "more_permissions_required" } });
      const f = Object.fromEntries(new URLSearchParams(body));
      const id = `cs_test_creada${String(++n).padStart(12, "0")}`;
      const montos = Object.keys(f).filter(k => /unit_amount\]$/.test(k)).map(k => Number(f[k]));
      st.checkouts.push({ id, ...f });
      st.sesiones.set(id, {
        id, object: "checkout.session", status: "open", payment_status: "unpaid", payment_link: null, currency: "usd",
        amount_total: montos.reduce((a, b) => a + b, 0), created: Math.floor(Date.now() / 1000), customer_details: null,
        metadata: { cf: f["metadata[cf]"], producto: f["metadata[producto]"], extras: f["metadata[extras]"], ...(f["metadata[lang]"] ? { lang: f["metadata[lang]"] } : {}) },
      });
      return json(res, 200, { id, url: `https://checkout.stripe.com/c/pay/${id}` });
    }
    if ((m = p.match(/^\/stripe\/v1\/checkout\/sessions\/([^/]+)\/line_items$/)) && req.method === "GET") {
      const s = st.sesiones.get(decodeURIComponent(m[1]));
      if (!s) return json(res, 404, { error: { type: "invalid_request_error" } });
      return json(res, 200, { object: "list", data: (s._precios || ["price_base"]).map(id => ({ price: { id } })) });
    }
    if ((m = p.match(/^\/stripe\/v1\/checkout\/sessions\/(.+)$/)) && req.method === "GET") {
      const s = st.sesiones.get(decodeURIComponent(m[1]));
      return s ? json(res, 200, s) : json(res, 404, { error: { type: "invalid_request_error" } });
    }
    // Mercado Pago
    if (p === "/mp/checkout/preferences" && req.method === "POST") {
      const pref = JSON.parse(body);
      st.preferencias.push(pref);
      return json(res, 201, { id: `pref-${++n}`, init_point: `https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=pref-${n}` });
    }
    if ((m = p.match(/^\/mp\/v1\/payments\/(\d+)$/)) && req.method === "GET") {
      const pg = st.pagos.get(m[1]);
      return pg ? json(res, 200, pg) : json(res, 404, { message: "not found" });
    }
    // GitHub
    if ((m = p.match(/^\/gh\/users\/([^/]+)$/)) && req.method === "GET") {
      const usr = st.usuarios.get(decodeURIComponent(m[1]).toLowerCase());
      return usr ? json(res, 200, usr) : json(res, 404, { message: "Not Found" });
    }
    if ((m = p.match(/^\/gh\/repos\/([^/]+)\/([^/]+)$/)) && req.method === "GET") {
      const r = st.repos.get(`${m[1]}/${m[2]}`.toLowerCase());
      return r ? json(res, 200, r) : json(res, 404, { message: "Not Found" });
    }
    if ((m = p.match(/^\/gh\/repos\/([^/]+)\/([^/]+)$/)) && req.method === "PATCH") {
      if (req.headers.authorization !== "Bearer gh_test") return json(res, 401, {});
      const r = st.repos.get(`${m[1]}/${m[2]}`.toLowerCase());
      if (!r) return json(res, 404, { message: "Not Found" });
      if (st.fallarPatch) return json(res, 500, { message: "Server Error" });
      Object.assign(r, JSON.parse(body));
      return json(res, 200, r);
    }
    if ((m = p.match(/^\/gh\/repos\/([^/]+)\/([^/]+)\/generate$/)) && req.method === "POST") {
      if (req.headers.authorization !== "Bearer gh_test") return json(res, 401, {});
      const b = JSON.parse(body);
      st.generados.push({ plantilla: `${m[1]}/${m[2]}`, ...b });
      if (st.fallarGenerate === true || st.fallarGenerate === m[2]) return json(res, 500, { message: "Server Error" });
      const full = `${b.owner}/${b.name}`;
      if (st.repos.has(full.toLowerCase())) return json(res, 422, { message: "Name already exists on this account" });
      const r = { name: b.name, full_name: full, private: b.private, template_repository: { full_name: `${m[1]}/${m[2]}` } };
      st.repos.set(full.toLowerCase(), r);
      return json(res, 201, r);
    }
    if ((m = p.match(/^\/gh\/repos\/([^/]+)\/([^/]+)\/collaborators\/([^/]+)$/)) && req.method === "PUT") {
      if (req.headers.authorization !== "Bearer gh_test") return json(res, 401, {});
      const login = decodeURIComponent(m[3]).toLowerCase();
      const repo = `${m[1]}/${m[2]}`;
      st.invitaciones.push({ repo, login, permiso: body ? JSON.parse(body).permission : undefined });
      if (st.colaboradores.has(`${repo}|${login}`)) return json(res, 204);
      st.colaboradores.add(`${repo}|${login}`);
      return json(res, 201, { id: st.invitaciones.length });
    }
    // Resend
    if (p === "/resend/emails" && req.method === "POST") {
      const k = req.headers["idempotency-key"];
      if (k && st.idem.has(k)) return json(res, 200, { id: st.idem.get(k) });
      const b = JSON.parse(body);
      const id = `mail-${++n}`;
      st.mails.push({ id, to: b.to[0], from: b.from, subject: b.subject, text: b.text, html: b.html, scheduled_at: b.scheduled_at || null, headers: b.headers || null, cancelado: false });
      if (k) st.idem.set(k, id);
      return json(res, 200, { id });
    }
    if (p === "/resend/contacts" && req.method === "POST") {
      if (st.fallarContactos) return json(res, st.fallarContactos, { message: "error" });
      const b = JSON.parse(body);
      if (st.contactos.some(c => c.email === b.email)) return json(res, 409, { message: "Contact already exists" });
      st.contactos.push(b);
      return json(res, 201, { object: "contact", id: `contacto-${++n}` });
    }
    if ((m = p.match(/^\/resend\/contacts\/([^/]+)$/)) && req.method === "PATCH") {
      const c = st.contactos.find(x => x.email === decodeURIComponent(m[1]));
      if (!c || st.fallarOrigen) return json(res, st.fallarOrigen || 404, { message: "error" });
      Object.assign(c, JSON.parse(body));
      return json(res, 200, { object: "contact" });
    }
    if ((m = p.match(/^\/resend\/emails\/([^/]+)\/cancel$/)) && req.method === "POST") {
      const mail = st.mails.find(x => x.id === m[1]);
      if (!mail || !mail.scheduled_at) return json(res, 422, {});
      mail.cancelado = true;
      return json(res, 200, { id: mail.id, object: "email" });
    }
    // PostgREST (Supabase)
    if (p === "/sb/rest/v1/cf_compras") {
      if (req.headers.apikey !== "sb_test") return json(res, 401, {});
      const eq = (u.searchParams.get("id") || "").replace(/^eq\./, "");
      if (req.method === "GET") return json(res, 200, st.filas.has(eq) ? [st.filas.get(eq)] : []);
      if (req.method === "POST") {
        const fila = JSON.parse(body);
        if (st.filas.has(fila.id)) return json(res, 201, []);
        st.filas.set(fila.id, fila);
        return json(res, 201, [fila]);
      }
      if (req.method === "PATCH") {
        if (!st.filas.has(eq)) return json(res, 200, []);
        const fila = { ...st.filas.get(eq), ...JSON.parse(body) };
        st.filas.set(eq, fila);
        return json(res, 200, [fila]);
      }
    }
    json(res, 404, { error: "mock sin ruta", ruta: `${req.method} ${p}` });
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const url = `http://127.0.0.1:${server.address().port}`;
  return { url, st, cerrar: () => new Promise(r => server.close(r)) };
}

// Env vars apuntando al mock. Claves de prueba, ninguna real.
export function envDePrueba(url, store = "memory") {
  Object.assign(process.env, {
    SITE_URL: "https://gabiuccello.com",
    AGENDA_URL: "https://agenda.test/sesion",
    SESION_URL: "https://sesion.test/usd150",
    STRIPE_SECRET_KEY: "sk_test_mock",
    STRIPE_WEBHOOK_SECRET: "whsec_test_mock",
    STRIPE_PAYMENT_LINK_ID: "plink_framework",
    STRIPE_PAYMENT_LINK_COMBO: "plink_combo",
    STRIPE_PAYMENT_LINK_SESION: "plink_sesion",
    STRIPE_PAYMENT_LINK_PACK: "plink_pack",
    STRIPE_PRECIO_PACK: "price_pack",
    PACK_URL: "https://pack.test/usd9",
    GITHUB_PLANTILLA_PACK: "pack-marketing-plantilla",
    GITHUB_COPIA_PREFIJO_PACK: "pack-marketing",
    EXTRAS_ACTIVOS: "sesion,marketing,video,cerebro,ecommerce",
    STRIPE_API_BASE: `${url}/stripe`,
    MP_ACCESS_TOKEN: "TEST-mock",
    MP_WEBHOOK_SECRET: "",
    MP_MONTO_ARS: "82500",
    MP_API_BASE: `${url}/mp`,
    GITHUB_TOKEN: "gh_test",
    GITHUB_OWNER: "dueno",
    GITHUB_PLANTILLA: "code-framework",
    GITHUB_COPIA_PREFIJO: "code-framework",
    GITHUB_API_BASE: `${url}/gh`,
    RESEND_API_KEY: "re_test",
    MAIL_FROM: "Gabi <hola@ejemplo.test>",
    MAIL_REPLY_TO: "",
    RESEND_API_BASE: `${url}/resend`,
    CRON_SECRET: "cron_test",
    NOVEDADES_URL: `${url}/news.json`,
    STORE: store,
    SUPABASE_URL: `${url}/sb`,
    SUPABASE_SERVICE_ROLE_KEY: "sb_test",
  });
}
