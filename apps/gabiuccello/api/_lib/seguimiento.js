// Mails de seguimiento a quien ya compró: qué le falta, cómo le fue y qué puede armar después.
// Los manda el cron diario (/api/cron-mails). Se arman en el momento, mirando todo lo que esa persona compró hasta hoy,
// para no ofrecer algo que ya tiene. Sin CRON_SECRET no sale ninguno.
import { cfg, log } from "./config.js";
import { store } from "./store.js";
import { mandar, packsDe } from "./flujo.js";
import { PACKS, activos } from "./catalogo.js";
import { linkBaja, armarMail } from "./mails.js";

const DIA = 86400e3;
const VENTANA = 10;    // si pasaron más de 10 días de la fecha del mail, ese mail ya no sale
const SEPARACION = 3;  // días mínimos entre dos mails a la misma persona
const HASTA = 60;      // antigüedad máxima de la compra que se mira

// Feriados de Argentina, de ~/.config/sellbird/feriados.json. Renovar antes de 2028.
const FERIADOS = new Set(["2027-01-01", "2027-02-08", "2027-02-09", "2027-03-24", "2027-03-25", "2027-03-26", "2027-04-02",
  "2027-05-01", "2027-05-25", "2027-06-20", "2027-06-21", "2027-07-09", "2027-08-16", "2027-10-11", "2027-11-20", "2027-12-08", "2027-12-25"]);
export function esHabil(ms) {
  const ar = new Date(ms - 3 * 3600e3); // Argentina, UTC-3
  return ![0, 6].includes(ar.getUTCDay()) && !FERIADOS.has(ar.toISOString().slice(0, 10));
}

// Los packs están en español: a quien compró el kit en inglés no se le ofrecen.
export const packsQueFaltan = p => (p.idioma === "en" ? [] : PACKS).filter(id => activos().includes(id) && !p.packs.includes(id));

// Sin usuario de GitHub no hay kit instalado: ahí solo corresponde el recordatorio, ni ofertas ni reseña.
const PASOS = [
  { tipo: "recordatorio_github_2", dia: 5, si: p => !p.github_usuario },
  { tipo: "dia7", dia: 7, si: p => p.github_usuario },
  { tipo: "packs", dia: 14, si: p => p.github_usuario && packsQueFaltan(p).length },
  { tipo: "resena", dia: 21, si: p => p.github_usuario },
  { tipo: "black", dia: 30, si: p => p.github_usuario && packsQueFaltan(p).length }, // antes que otra_sesion: esa sale 3 días después
  { tipo: "otra_sesion", dia: 30, si: p => p.github_usuario && p.sesion },
  { tipo: "siguiente", dia: 45, si: p => p.github_usuario },
];

// Una persona = todas las compras con el mismo mail. Los mails quedan anotados en su primera compra del kit.
export function agrupar(filas) {
  const porMail = new Map();
  for (const r of filas) {
    if (!r.email) continue;
    const k = r.email.trim().toLowerCase();
    porMail.set(k, [...(porMail.get(k) || []), r]);
  }
  const personas = [];
  for (const recs of porMail.values()) {
    recs.sort((a, b) => a.creado_en.localeCompare(b.creado_en));
    const kit = recs.find(r => (r.producto || "framework") === "framework");
    if (!kit || recs.some(r => r.baja_en)) continue;
    personas.push({
      ...kit,
      sesion: recs.some(r => r.sesion),
      packs: PACKS.filter(id => recs.some(r => packsDe(r).includes(id))),
      mails: Object.assign({}, ...recs.map(r => r.mails || {})),
      ultimo_mail: Math.max(0, ...recs.flatMap(r => Object.values(r.mails || {})).filter(m => !m.cancelado).map(m => Date.parse(m.programado || m.enviado_en))),
      kit,
    });
  }
  return personas;
}

export function pasoDeHoy(p, ahora) {
  if (ahora - p.ultimo_mail < SEPARACION * DIA) return null;
  const dias = (ahora - Date.parse(p.creado_en)) / DIA;
  return PASOS.find(s => dias >= s.dia && dias < s.dia + VENTANA && !p.mails[s.tipo] && s.si(p))?.tipo || null;
}

export async function correrSeguimiento(ahora = Date.now()) {
  const res = { enviados: 0, errores: 0 };
  if (!esHabil(ahora)) return { ...res, motivo: "no_habil" };
  const filas = await store().desde(new Date(ahora - HASTA * DIA).toISOString());
  for (const p of agrupar(filas)) {
    const tipo = pasoDeHoy(p, ahora);
    if (!tipo) continue;
    try { // si falla uno, los demás salen igual y ese se reintenta mañana
      await mandar(p.kit, tipo, null, { ...armarMail(tipo, { ...p, ahora }), baja: linkBaja(p) });
      res.enviados++;
    } catch (err) {
      log("seguimiento_error", p.id, `${tipo} ${err.message}`);
      res.errores++;
    }
  }
  log("seguimiento", "", `enviados=${res.enviados} errores=${res.errores}`);
  return res;
}
