// Lógica del post-compra: clasificar el pago, registrar (idempotente), programar mails y entregar el acceso.
import { cfg, log } from "./config.js";
import { store } from "./store.js";
import { sesionStripe, preciosSesionStripe, pagoMp, usuarioGithub, repoGithub, generarCopia, marcarPlantilla, invitarGithub, enviarMail, cancelarMail } from "./servicios.js";
import { armarMail } from "./mails.js";
import { EXTRAS, PACKS, activos, enIdioma, esPack, leerExtras, usdConKit } from "./catalogo.js";

const H = 3600e3;
export const RE_SESION = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;
export const RE_PAGO_MP = /^\d{1,20}$/;
export const RE_REF_MP = /^cf\.[a-f0-9]{24}(\.v\d{13})?(\.e(-[a-z]+)+)?$/; // .e-se-vi = extras comprados
export const RE_GITHUB = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
export const RE_EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;


// ---------- clasificar pagos ----------
// Qué compró: "solo" (framework), "combo" (framework + sesión 1 h), "pack" (Pack de Marketing suelto)
// o null (otro producto de la cuenta). Si al framework o al combo le sumó el pack, lo dicen los line_items.
export function tipoStripe(s) {
  const c = cfg().stripe;
  if (s.payment_link && c.paymentLinksPack.includes(s.payment_link)) return "pack";
  if (s.payment_link && c.paymentLinksCombo.includes(s.payment_link)) return "combo";
  if (s.payment_link && c.paymentLinks.includes(s.payment_link)) return "solo";
  if (c.paymentLinks.length) return null; // con links configurados, el monto no alcanza
  if (s.currency !== c.moneda) return null;
  const p = c.montoPackCentavos;
  if (s.amount_total === c.montoComboCentavos || s.amount_total === c.montoComboCentavos + p) return "combo";
  if (s.amount_total === c.montoCentavos || s.amount_total === c.montoCentavos + p) return "solo";
  return null;
}

// Los registros viejos del pack suelto pueden no traer la lista.
export const packsDe = rec => (rec.packs?.length ? rec.packs : rec.producto === "pack" ? ["marketing"] : []);

// Pago creado por /api/checkout: qué compró lo dice la metadata, que solo escribe el servidor.
function compraDelCheckout(s) {
  if (s.payment_link || s.metadata?.cf !== "1" || s.metadata.producto === "sesion") return null;
  const extras = leerExtras(s.metadata.extras);
  return { producto: s.metadata.producto === "pack" ? "pack" : "framework", sesion: extras.includes("sesion"), packs: extras.filter(esPack), detallada: true, ...(s.metadata.lang === "en" ? { idioma: "en" } : {}) };
}

function compraPorLink(s) {
  const tipo = tipoStripe(s);
  if (!tipo) return null;
  return { producto: tipo === "pack" ? "pack" : "framework", sesion: tipo === "combo", packs: tipo === "pack" ? ["marketing"] : [] };
}

// Sesión 1:1 comprada suelta. Se registra para no volver a ofrecérsela; no lleva mails ni da acceso al kit.
const esSesionCliente = s => !s.payment_link && s.metadata?.cf === "1" && s.metadata.producto === "sesion"; // creada por /api/sesion-cliente
function esSesionSuelta(s) {
  const c = cfg().stripe;
  if (esSesionCliente(s)) return true;
  return s.payment_link ? c.paymentLinksSesion.includes(s.payment_link) : s.metadata?.cf !== "1" && s.amount_total === c.montoSesionCentavos && s.currency === c.moneda;
}
export async function registrarSesionSuelta(s) {
  if (!(s.payment_link || esSesionCliente(s)) || !esSesionSuelta(s) || s.status !== "complete" || s.payment_status !== "paid") return null;
  return registrar({
    id: `stripe:${s.id}`, medio: "stripe", pago_id: s.id, referencia: null, monto: s.amount_total / 100, moneda: s.currency.toUpperCase(),
    comprado_en: new Date(s.created * 1000).toISOString(), producto: "sesion", sesion: true, packs: [], email: s.customer_details?.email || null, detallada: true, ...(s.metadata?.lang === "en" ? { idioma: "en" } : {}),
  });
}

export function clasificarStripe(s) {
  const que = compraDelCheckout(s) || compraPorLink(s);
  if (!que) return { estado: "otro_producto" };
  // Con un cupón del 100% Stripe no cobra y marca "no_payment_required". Vale solo en sesiones creadas por /api/checkout.
  const saldado = s.payment_status === "paid" || (s.payment_status === "no_payment_required" && que.detallada);
  if (s.status !== "complete" || !saldado) return { estado: s.status === "complete" ? "pendiente" : "no_pagado" };
  return {
    estado: "pagado",
    compra: {
      id: `stripe:${s.id}`,
      medio: "stripe",
      pago_id: s.id,
      referencia: s.client_reference_id || null,
      monto: s.amount_total / 100,
      moneda: "USD",
      comprado_en: new Date(s.created * 1000).toISOString(),
      ...que,
      email: s.customer_details?.email || null,
    },
  };
}

export function clasificarMp(p) {
  const c = cfg().mp;
  const extras = leerExtras(String(p.external_reference || "").split(".e-")[1]);
  const minimo = c.monto + extras.reduce((t, id) => t + usdConKit(id) * c.arsPorUsd, 0);
  if (!RE_REF_MP.test(p.external_reference || "")) return { estado: "otro_producto" };
  if (p.currency_id !== "ARS" || Number(p.transaction_amount) < minimo) return { estado: "monto_invalido" };
  if (p.status === "pending" || p.status === "in_process" || p.status === "authorized") return { estado: "pendiente" };
  if (p.status !== "approved") return { estado: "no_pagado" };
  return {
    estado: "pagado",
    compra: {
      id: `mp:${p.id}`,
      medio: "mercadopago",
      pago_id: String(p.id),
      referencia: p.external_reference,
      monto: Number(p.transaction_amount),
      moneda: "ARS",
      comprado_en: p.date_created || p.date_approved || new Date().toISOString(),
      sesion: extras.includes("sesion"),
      producto: "framework",
      packs: extras.filter(esPack),
      email: p.payer?.email || null,
    },
  };
}

// ---------- registro + mails ----------
export async function registrar({ detallada, ...compra }) {
  const ahora = new Date().toISOString();
  // framework o combo por link de pago: el pack opcional solo aparece en los line_items de la sesión
  if (compra.medio === "stripe" && !detallada && compra.producto !== "pack") {
    const precios = await preciosSesionStripe(compra.pago_id);
    if (precios.some(p => cfg().stripe.precioPack.includes(p))) compra = { ...compra, packs: ["marketing"] };
  }
  const { creado, rec } = await store().insertIfAbsent({
    ...compra,
    sesion: !!compra.sesion,
    producto: compra.producto || "framework",
    packs: compra.packs || [],
    github_usuario: null,
    copia_repo: null,
    pack_repo: null,
    pack_invitacion_estado: null,
    packs_entrega: {},
    invitacion_estado: "pendiente",
    invitacion_en: null,
    mails: {},
    creado_en: ahora,
    actualizado_en: ahora,
  });
  log(creado ? "compra_registrada" : "compra_repetida", rec.id, `sesion=${!!rec.sesion} packs=${packsDe(rec).join("+") || "no"}`);
  return asegurarMails(rec);
}

// Plan de mails desde el registro de la compra. Cada uno se manda una sola vez (registro + Idempotency-Key de Resend).
// Acá van solo los de instalación. Los de la semana en adelante (ofertas, reseña) los manda el cron: seguimiento.js.
// Pack suelto: bienvenida con el link para cargar GitHub y recordatorio a las 24 h.
const PLAN = [
  { tipo: "bienvenida", horas: 0 },
  { tipo: "recordatorio_github", horas: 24, siFaltaGithub: true },
  { tipo: "dia2", horas: 48 },
  { tipo: "bienvenida_pack", horas: 0, producto: "pack" },
  { tipo: "recordatorio_pack", horas: 24, siFaltaGithub: true, producto: "pack" },
];

export async function asegurarMails(rec) {
  if (!rec.email) return rec; // MP a veces no trae el mail: se pide en gracias.html
  const base = Date.parse(rec.creado_en);
  for (const m of PLAN) {
    if (rec.mails?.[m.tipo]) continue;
    if (m.siFaltaGithub && rec.github_usuario) continue;
    if ((m.producto || "framework") !== (rec.producto || "framework")) continue;
    const cuando = base + m.horas * H;
    const programado = cuando > Date.now() + 60e3 ? new Date(cuando).toISOString() : null;
    rec = await mandar(rec, m.tipo, programado);
  }
  return rec;
}

export async function mandar(rec, tipo, programado = null, m = armarMail(tipo, rec)) {
  const id = await enviarMail({ to: rec.email, ...m, scheduledAt: programado, idem: `cf-${rec.id}-${tipo}` });
  log("mail", rec.id, `${tipo}${programado ? " programado" : ""}`);
  const mails = { ...(rec.mails || {}), [tipo]: { id, programado, enviado_en: new Date().toISOString() } };
  return store().patch(rec.id, { mails });
}

// ---------- resolver la compra desde gracias.html ----------
// Devuelve { estado, rec? }. Nunca confía en la visita: consulta el registro o al medio de pago.
export async function resolverCompra({ session_id, payment_id, external_reference }) {
  if (session_id) {
    if (!RE_SESION.test(session_id)) return { estado: "no_encontrado" };
    const rec = await store().get(`stripe:${session_id}`);
    if (rec?.producto === "sesion") return { estado: "no_encontrado" }; // pagó una sesión, no el kit
    if (rec) return { estado: "pagado", rec };
    const s = await sesionStripe(session_id);
    if (!s) return { estado: "no_encontrado" };
    const r = clasificarStripe(s);
    if (r.estado !== "pagado") return { estado: r.estado === "otro_producto" ? "no_encontrado" : r.estado };
    return { estado: "pagado", rec: await registrar(r.compra) };
  }
  if (payment_id) {
    if (!RE_PAGO_MP.test(payment_id) || !RE_REF_MP.test(external_reference || "")) return { estado: "no_encontrado" };
    const rec = await store().get(`mp:${payment_id}`);
    if (rec) return rec.referencia === external_reference ? { estado: "pagado", rec } : { estado: "no_encontrado" };
    const p = await pagoMp(payment_id);
    if (!p || p.external_reference !== external_reference) return { estado: "no_encontrado" };
    const r = clasificarMp(p);
    if (r.estado !== "pagado") return { estado: r.estado === "otro_producto" ? "no_encontrado" : r.estado };
    return { estado: "pagado", rec: await registrar(r.compra) };
  }
  return { estado: "no_encontrado" };
}

// ---------- entrega ----------
export const nombreCopia = (login, idioma) => `${idioma === "en" ? cfg().github.prefijoEn : cfg().github.prefijo}-${login.toLowerCase()}`;
export const nombreCopiaPack = (id, login, idioma) => `${enIdioma(id, idioma === "en").prefijo()}-${login.toLowerCase()}`;

// Copias de packs ya entregadas: { marketing: { repo, estado } }. pack_repo es de los registros anteriores a los varios packs.
export const entregasDe = rec => ({
  ...(rec.pack_repo ? { marketing: { repo: rec.pack_repo, estado: rec.pack_invitacion_estado } } : {}),
  ...(rec.packs_entrega || {}),
});

// Copia privada del comprador: la reusa si ya existe (y viene de la plantilla), si no la genera.
async function asegurarCopia(nombre, plantilla, descripcion) {
  const g = cfg().github;
  if (!plantilla || nombre.toLowerCase() === plantilla.toLowerCase()) throw new Error("copia: nombre igual a la plantilla");
  const deLaPlantilla = r => r.template_repository?.full_name?.toLowerCase() === `${g.owner}/${plantilla}`.toLowerCase();
  const existente = await repoGithub(nombre);
  if (existente) return deLaPlantilla(existente) ? { repo: existente, nueva: false } : { conflicto: true };
  const repo = await generarCopia(nombre, descripcion, plantilla);
  return deLaPlantilla(repo) || !repo.template_repository ? { repo, nueva: true } : { conflicto: true };
}

// Página de GitHub que crea el proyecto del comprador en SU cuenta, a partir de la copia de entrega.
export function linkCrearProyecto(fullName, idioma) {
  const [dueno, repo] = String(fullName || "").split("/");
  if (!repo) return null;
  return `https://github.com/new?template_owner=${encodeURIComponent(dueno)}&template_name=${encodeURIComponent(repo)}&owner=@me&name=${idioma === "en" ? "my-project" : "mi-proyecto"}&visibility=private`;
}

// Crea o reusa la copia e invita (solo lectura). Devuelve { repo, estado } o { error }.
async function entregar(rec, login, nombre, plantilla, descripcion, etiqueta, esKit = false) {
  let copia;
  try {
    copia = await asegurarCopia(nombre, plantilla, descripcion);
    if (esKit && !copia.conflicto && !copia.repo.is_template) await marcarPlantilla(copia.repo.name);
  } catch (err) {
    log(`${etiqueta}_copia_error`, rec.id, err.message);
    return { error: "copia_fallo" };
  }
  if (copia.conflicto) { log(`${etiqueta}_copia_conflicto`, rec.id); return { error: "copia_conflicto" }; }
  log(`${etiqueta}_copia`, rec.id, copia.nueva ? "nueva" : "reusada");
  const estado = await invitarGithub(copia.repo.name, login); // reintento = reinvitar, GitHub no duplica
  log(`${etiqueta}_invitacion`, rec.id, estado);
  return { repo: copia.repo, estado };
}

export async function cargarGithub(rec, loginPedido) {
  const login = String(loginPedido || "").trim().replace(/^@/, "");
  if (!RE_GITHUB.test(login)) return { error: "usuario_invalido" };
  if (rec.github_usuario && rec.github_usuario.toLowerCase() !== login.toLowerCase()) return { error: "ya_cargado" };
  const u = await usuarioGithub(login);
  if (!u || u.type !== "User") return { error: "usuario_no_existe" };

  const g = cfg().github;
  const suelto = rec.producto === "pack", en = rec.idioma === "en";
  if (!suelto) {
    const fw = await entregar(rec, u.login, nombreCopia(u.login, rec.idioma), en ? g.plantillaEn : g.plantilla, en ? "Build with AI Kit" : "Kit Construí con IA", "github", true);
    if (fw.error) return fw;
    rec = await store().patch(rec.id, { github_usuario: u.login, copia_repo: fw.repo.full_name, invitacion_estado: fw.estado, invitacion_en: new Date().toISOString() });
  }
  // Si falla un pack se entregan igual los demás; el reintento reusa las copias que ya existen.
  let falla = null;
  for (const id of packsDe(rec)) {
    const x = enIdioma(id, en);
    const pk = await entregar(rec, u.login, nombreCopiaPack(id, u.login, rec.idioma), x.plantilla(), en ? `${x.nombre} for the Build with AI Kit` : `${x.nombre} para el Kit Construí con IA`, `pack_${id}`);
    if (pk.error) { falla ||= pk; continue; }
    rec = await store().patch(rec.id, {
      github_usuario: u.login, packs_entrega: { ...entregasDe(rec), [id]: { repo: pk.repo.full_name, estado: pk.estado } },
      ...(suelto ? { invitacion_estado: pk.estado, invitacion_en: new Date().toISOString() } : {}),
    });
  }
  if (falla) return { ...falla, rec };

  // ya no hace falta el recordatorio de 24 h
  const rg = rec.mails?.[suelto ? "recordatorio_pack" : "recordatorio_github"];
  if (rg?.programado && Date.parse(rg.programado) > Date.now() && !rg.cancelado) {
    const ok = await cancelarMail(rg.id);
    rec = await store().patch(rec.id, { mails: { ...rec.mails, [suelto ? "recordatorio_pack" : "recordatorio_github"]: { ...rg, cancelado: ok } } });
  }
  // si la bienvenida todavía no salió (MP sin mail), la bienvenida ya incluye el acceso
  if (suelto) {
    if (rec.email && rec.mails?.bienvenida_pack && !rec.mails?.acceso_pack) rec = await mandar(rec, "acceso_pack");
  } else if (rec.email && rec.mails?.bienvenida && !rec.mails?.acceso) rec = await mandar(rec, "acceso");
  return { rec };
}

// Solo si el medio de pago no trajo el mail (pasa en MP). Los mails pendientes los manda asegurarMails.
export async function cargarEmail(rec, email) {
  if (rec.email || !RE_EMAIL.test(String(email || ""))) return rec;
  return store().patch(rec.id, { email: String(email).trim() });
}

// Lo que ve el comprador en gracias.html (solo si está pago).
export function vistaPublica(rec) {
  const c = cfg(), packs = packsDe(rec), entregas = entregasDe(rec), en = rec.idioma === "en";
  const datos = id => { const { nombre, detalle } = enIdioma(id, en); return { id, nombre, usd: EXTRAS[id].usd, detalle }; };
  const invitaciones = id => (entregas[id]?.estado === "enviada" ? `https://github.com/${entregas[id].repo}/invitations` : null);
  return {
    pagado: true,
    medio: rec.medio,
    valor: Number(rec.monto) || 0, // para el purchase de GA4 (ga.js)
    moneda: rec.moneda,
    sesion: !!rec.sesion,
    agenda: rec.sesion ? c.agendaUrl || null : null,
    email: rec.email,
    github_usuario: rec.github_usuario,
    invitacion_estado: rec.invitacion_estado,
    repo_url: rec.copia_repo ? `https://github.com/${rec.copia_repo}` : null,
    crear_url: linkCrearProyecto(rec.copia_repo, rec.idioma),
    invitaciones_url: rec.copia_repo && rec.invitacion_estado === "enviada" ? `https://github.com/${rec.copia_repo}/invitations` : null,
    sesion_url: rec.sesion ? null : (rec.idioma === "en" ? c.sesionUrlEn : c.sesionUrl) || null,
    producto: rec.producto || "framework",
    packs: packs.map(id => ({
      ...datos(id), instalar: enIdioma(id, en).instalar, listo: enIdioma(id, en).listo,
      repo_url: entregas[id] ? `https://github.com/${entregas[id].repo}` : null, invitaciones_url: invitaciones(id),
    })),
    // Packs que le faltan: se compran sueltos por /api/checkout. pack_url es el link fijo de Marketing, por si la API falla.
    ofertas: PACKS.filter(id => activos(en).includes(id) && !packs.includes(id)).map(datos),
    pack_url: en || packs.includes("marketing") ? null : c.packUrl || null,
  };
}

// Sesión suelta (USD 150, o USD 50 con el link de cliente): sesion.html confirma el pago contra Stripe y recién ahí muestra la agenda.
export async function resolverSesionSuelta(session_id) {
  if (!RE_SESION.test(String(session_id || ""))) return { estado: "no_encontrado" };
  const s = await sesionStripe(session_id);
  if (!s) return { estado: "no_encontrado" };
  if (!esSesionSuelta(s)) return { estado: "no_encontrado" };
  if (s.status !== "complete" || s.payment_status !== "paid") return { estado: s.status === "complete" ? "pendiente" : "no_pagado" };
  return { estado: "pagado", agenda: cfg().agendaUrl || null, valor: s.amount_total / 100, moneda: s.currency.toUpperCase(), ...(s.client_reference_id === "en" || s.metadata?.lang === "en" ? { idioma: "en" } : {}) };
}
