// Lógica del post-compra: clasificar el pago, registrar (idempotente), programar mails y entregar el acceso.
import { cfg, log } from "./config.js";
import { store } from "./store.js";
import { sesionStripe, pagoMp, usuarioGithub, repoGithub, generarCopia, invitarGithub, enviarMail, cancelarMail } from "./servicios.js";
import { armarMail } from "./mails.js";

const H = 3600e3;
export const RE_SESION = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;
export const RE_PAGO_MP = /^\d{1,20}$/;
export const RE_REF_MP = /^cf\.[a-f0-9]{24}(\.v\d{13})?$/;
export const RE_GITHUB = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
export const RE_EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;


// ---------- clasificar pagos ----------
// Qué compró: "solo" (framework), "combo" (framework + sesión 1 h) o null (otro producto de la cuenta).
export function tipoStripe(s) {
  const c = cfg().stripe;
  if (s.payment_link && c.paymentLinksCombo.includes(s.payment_link)) return "combo";
  if (s.payment_link && c.paymentLinks.includes(s.payment_link)) return "solo";
  if (c.paymentLinks.length) return null; // con links configurados, el monto no alcanza
  if (s.currency !== c.moneda) return null;
  if (s.amount_total === c.montoComboCentavos) return "combo";
  if (s.amount_total === c.montoCentavos) return "solo";
  return null;
}

export function clasificarStripe(s) {
  const tipo = tipoStripe(s);
  if (!tipo) return { estado: "otro_producto" };
  if (s.status !== "complete" || s.payment_status !== "paid") return { estado: s.status === "complete" ? "pendiente" : "no_pagado" };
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
      sesion: tipo === "combo",
      email: s.customer_details?.email || null,
    },
  };
}

export function clasificarMp(p) {
  const c = cfg().mp;
  if (!RE_REF_MP.test(p.external_reference || "")) return { estado: "otro_producto" };
  if (p.currency_id !== "ARS" || Number(p.transaction_amount) < c.monto) return { estado: "monto_invalido" };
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
      sesion: false, // en pesos solo se vende el framework
      email: p.payer?.email || null,
    },
  };
}

// ---------- registro + mails ----------
export async function registrar(compra) {
  const ahora = new Date().toISOString();
  const { creado, rec } = await store().insertIfAbsent({
    ...compra,
    sesion: !!compra.sesion,
    github_usuario: null,
    copia_repo: null,
    invitacion_estado: "pendiente",
    invitacion_en: null,
    mails: {},
    creado_en: ahora,
    actualizado_en: ahora,
  });
  log(creado ? "compra_registrada" : "compra_repetida", rec.id, `sesion=${!!rec.sesion}`);
  return asegurarMails(rec);
}

// Plan de mails desde el registro de la compra. Cada uno se manda una sola vez (registro + Idempotency-Key de Resend).
// Con sesión: recordatorio de reservar (día 2) y, a los 14 días, la oferta de otra sesión.
// Sin sesión: día 2 y día 7 ofrecen la sesión suelta (USD 150).
const PLAN = [
  { tipo: "bienvenida", horas: 0 },
  { tipo: "recordatorio_github", horas: 24, siFaltaGithub: true },
  { tipo: "dia2", horas: 48 },
  { tipo: "dia7", horas: 168 },
  { tipo: "otra_sesion", horas: 336, soloConSesion: true },
];

export async function asegurarMails(rec) {
  if (!rec.email) return rec; // MP a veces no trae el mail: se pide en gracias.html
  const base = Date.parse(rec.creado_en);
  for (const m of PLAN) {
    if (rec.mails?.[m.tipo]) continue;
    if (m.siFaltaGithub && rec.github_usuario) continue;
    if (m.soloConSesion && !rec.sesion) continue;
    const cuando = base + m.horas * H;
    const programado = cuando > Date.now() + 60e3 ? new Date(cuando).toISOString() : null;
    rec = await mandar(rec, m.tipo, programado);
  }
  return rec;
}

async function mandar(rec, tipo, programado = null) {
  const m = armarMail(tipo, rec);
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
    let rec = await store().get(`stripe:${session_id}`);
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
export const nombreCopia = login => `${cfg().github.prefijo}-${login.toLowerCase()}`;

// Copia privada del comprador: la reusa si ya existe (y viene de la plantilla), si no la genera.
async function asegurarCopia(nombre) {
  const g = cfg().github;
  if (!g.plantilla || nombre.toLowerCase() === g.plantilla.toLowerCase()) throw new Error("copia: nombre igual a la plantilla");
  const deLaPlantilla = r => r.template_repository?.full_name?.toLowerCase() === `${g.owner}/${g.plantilla}`.toLowerCase();
  const existente = await repoGithub(nombre);
  if (existente) return deLaPlantilla(existente) ? { repo: existente, nueva: false } : { conflicto: true };
  const repo = await generarCopia(nombre, "Code Framework");
  return deLaPlantilla(repo) || !repo.template_repository ? { repo, nueva: true } : { conflicto: true };
}

export async function cargarGithub(rec, loginPedido) {
  const login = String(loginPedido || "").trim().replace(/^@/, "");
  if (!RE_GITHUB.test(login)) return { error: "usuario_invalido" };
  if (rec.github_usuario && rec.github_usuario.toLowerCase() !== login.toLowerCase()) return { error: "ya_cargado" };
  const u = await usuarioGithub(login);
  if (!u || u.type !== "User") return { error: "usuario_no_existe" };

  const nombre = nombreCopia(u.login);
  let copia;
  try {
    copia = await asegurarCopia(nombre);
  } catch (err) {
    log("github_copia_error", rec.id, err.message);
    return { error: "copia_fallo" };
  }
  if (copia.conflicto) { log("github_copia_conflicto", rec.id); return { error: "copia_conflicto" }; }
  log("github_copia", rec.id, copia.nueva ? "nueva" : "reusada");

  const estado = await invitarGithub(copia.repo.name, u.login); // reintento = reinvitar, GitHub no duplica
  log("github_invitacion", rec.id, estado);
  rec = await store().patch(rec.id, { github_usuario: u.login, copia_repo: copia.repo.full_name, invitacion_estado: estado, invitacion_en: new Date().toISOString() });

  // ya no hace falta el recordatorio de 24 h
  const rg = rec.mails?.recordatorio_github;
  if (rg?.programado && Date.parse(rg.programado) > Date.now() && !rg.cancelado) {
    const ok = await cancelarMail(rg.id);
    rec = await store().patch(rec.id, { mails: { ...rec.mails, recordatorio_github: { ...rg, cancelado: ok } } });
  }
  // si la bienvenida todavía no salió (MP sin mail), la bienvenida ya incluye el acceso
  if (rec.email && rec.mails?.bienvenida && !rec.mails?.acceso) rec = await mandar(rec, "acceso");
  return { rec };
}

// Solo si el medio de pago no trajo el mail (pasa en MP). Los mails pendientes los manda asegurarMails.
export async function cargarEmail(rec, email) {
  if (rec.email || !RE_EMAIL.test(String(email || ""))) return rec;
  return store().patch(rec.id, { email: String(email).trim() });
}

// Lo que ve el comprador en gracias.html (solo si está pago).
export function vistaPublica(rec) {
  const c = cfg();
  return {
    pagado: true,
    medio: rec.medio,
    sesion: !!rec.sesion,
    agenda: rec.sesion ? c.agendaUrl || null : null,
    email: rec.email,
    github_usuario: rec.github_usuario,
    invitacion_estado: rec.invitacion_estado,
    repo_url: rec.copia_repo ? `https://github.com/${rec.copia_repo}` : null,
    invitaciones_url: rec.copia_repo && rec.invitacion_estado === "enviada" ? `https://github.com/${rec.copia_repo}/invitations` : null,
    sesion_url: rec.sesion ? null : c.sesionUrl || null,
  };
}

// Sesión suelta (USD 150): sesion.html confirma el pago contra Stripe y recién ahí muestra la agenda.
export async function resolverSesionSuelta(session_id) {
  if (!RE_SESION.test(String(session_id || ""))) return { estado: "no_encontrado" };
  const s = await sesionStripe(session_id);
  if (!s) return { estado: "no_encontrado" };
  const c = cfg().stripe;
  const esSesion = s.payment_link
    ? c.paymentLinksSesion.includes(s.payment_link)
    : s.amount_total === c.montoSesionCentavos && s.currency === c.moneda;
  if (!esSesion) return { estado: "no_encontrado" };
  if (s.status !== "complete" || s.payment_status !== "paid") return { estado: s.status === "complete" ? "pendiente" : "no_pagado" };
  return { estado: "pagado", agenda: cfg().agendaUrl || null };
}
