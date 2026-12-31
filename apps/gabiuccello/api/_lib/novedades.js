// Aviso por mail de una versión nueva del kit. Lo manda el cron diario, antes que el seguimiento.
// Las novedades salen del mismo archivo público que lee la IA del comprador (kit-news/news.json, fuente: claude-code-framework/news).
// Ese archivo se publica al final, cuando las copias de entrega ya tienen la versión: publicarlo es lo que dispara el mail.
import { cfg, log } from "./config.js";
import { store } from "./store.js";
import { mandar } from "./flujo.js";
import { agrupar, esHabil } from "./seguimiento.js";
import { armarMail, linkBaja } from "./mails.js";

const DIA = 86400e3;
const MESES_INCLUIDOS = 183; // la página vende 6 meses de actualizaciones
const SEPARACION = 7;        // días mínimos entre dos avisos de versión a la misma persona
const VIGENCIA = 14;         // una versión publicada hace más de dos semanas ya no se avisa por mail

const num = v => String(v).split(".").map(Number);
const compara = (a, b) => { const x = num(a), y = num(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const fecha = v => Date.parse(`${v.date}T00:00:00-03:00`);

async function leerNovedades() {
  const r = await fetch(cfg().novedadesUrl, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`novedades ${r.status}`);
  const { versions = [] } = await r.json();
  return versions.filter(v => /^\d+\.\d+\.\d+$/.test(v.version) && fecha(v) && v.es?.length && v.en?.length)
    .sort((a, b) => compara(b.version, a.version));
}

// Qué contarle a esta persona: todo lo que salió desde su compra o desde el último aviso. null = nada que avisar.
export function novedadesPara(p, versiones, ahora) {
  if (!p.github_usuario || !p.copia_repo || ahora - Date.parse(p.creado_en) > MESES_INCLUIDOS * DIA) return null;
  const avisos = Object.entries(p.mails).filter(([t]) => t.startsWith("version_"));
  if (avisos.some(([, m]) => ahora - Date.parse(m.enviado_en) < SEPARACION * DIA)) return null;
  const ultima = avisos.map(([t]) => t.slice(8)).sort(compara).at(-1);
  const compra = Date.parse(p.creado_en);
  const nuevas = versiones.filter(v => (ultima ? compara(v.version, ultima) > 0 : fecha(v) > compra));
  if (!nuevas.some(v => v.mail === true && ahora - fecha(v) < VIGENCIA * DIA)) return null;
  const en = p.idioma === "en";
  return { version: nuevas[0].version, lineas: nuevas.flatMap(v => (en ? v.en : v.es)).slice(0, 8) };
}

export async function correrNovedades(ahora = Date.now()) {
  const res = { enviados: 0, errores: 0 };
  if (!cfg().novedadesUrl) return { ...res, motivo: "apagado" };
  if (!esHabil(ahora)) return { ...res, motivo: "no_habil" };
  const versiones = await leerNovedades();
  if (!versiones.some(v => v.mail === true && ahora - fecha(v) < VIGENCIA * DIA)) return res;
  for (const p of agrupar(await store().desde(new Date(ahora - MESES_INCLUIDOS * DIA).toISOString()))) {
    const novedad = novedadesPara(p, versiones, ahora);
    if (!novedad) continue;
    try {
      await mandar(p.kit, `version_${novedad.version}`, null, { ...armarMail("version", { ...p, novedad }), baja: linkBaja(p) });
      res.enviados++;
    } catch (err) {
      log("novedades_error", p.id, err.message);
      res.errores++;
    }
  }
  log("novedades", "", `enviados=${res.enviados} errores=${res.errores}`);
  return res;
}
