// Textos de los mails al comprador. Voseo rioplatense, cortos, sin rayas largas.
// La instalación es autónoma: ningún mail pide responder ni ofrece ayuda humana para instalar. La reseña sí pide respuesta.
import crypto from "node:crypto";
import { cfg } from "./config.js";
import { EXTRAS, PACKS, activos, enIdioma } from "./catalogo.js";
import { plantillasEn } from "./mails-en.js";
import { packsDe, entregasDe, linkCrearProyecto } from "./flujo.js";

export function linkGracias(rec) {
  const g = rec.producto === "pack" ? `${cfg().sitio}/framework/${rec.idioma === "en" ? "pack-en" : "pack"}.html` : rec.idioma === "en" ? cfg().graciasEn : cfg().gracias;
  return rec.medio === "stripe"
    ? `${g}?session_id=${encodeURIComponent(rec.pago_id)}`
    : `${g}?payment_id=${encodeURIComponent(rec.pago_id)}&external_reference=${encodeURIComponent(rec.referencia)}`;
}

// Baja de los mails de seguimiento: link firmado, para que nadie dé de baja a otro.
const firmaBaja = id => crypto.createHmac("sha256", cfg().cronSecret).update(`baja:${id}`).digest("hex").slice(0, 32);
export const linkBaja = rec => `${cfg().sitio}/api/baja?c=${encodeURIComponent(rec.id)}&f=${firmaBaja(rec.id)}`;
export function firmaBajaValida(id, f) {
  if (!cfg().cronSecret || !id) return false;
  const a = Buffer.from(firmaBaja(id)), b = Buffer.from(String(f || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const firma = "Gabi\nKit Construí con IA";
const trabado = "¿Te trabaste? Copiale a tu IA el error y el paso en el que estás: lo resuelve con vos. También tenés \"Cuando algo no sale\" al final de PEDIDOS.md.";

const fechaEn = dia => new Date(`${dia}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });

// Sesión 1:1 a precio de cliente: link firmado que vence a los 7 días, al final del día en Argentina.
const firmaSesion = (id, v) => crypto.createHmac("sha256", cfg().cronSecret).update(`sesion:${id}:${v}`).digest("hex").slice(0, 32);
export function ofertaSesionCliente(rec, ahora = Date.now()) {
  const dia = new Date(ahora + 7 * 86400e3 - 3 * 3600e3).toISOString().slice(0, 10);
  const vence = Date.parse(`${dia}T23:59:59-03:00`);
  return { vence, fechaEn: fechaEn(dia), fecha: `${+dia.slice(8)}/${+dia.slice(5, 7)}`, url: `${cfg().sitio}/api/sesion-cliente?c=${encodeURIComponent(rec.id)}&v=${vence}&f=${firmaSesion(rec.id, vence)}` };
}
export function firmaSesionValida(id, v, f) {
  if (!cfg().cronSecret || !id || !/^\d{13}$/.test(v || "")) return false;
  const a = Buffer.from(firmaSesion(id, v)), b = Buffer.from(String(f || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Black del mes: al mes de la compra, cada pack que falta a usdBlack durante 3 días. Un link firmado por pack.
const firmaBlack = (id, pack, v) => crypto.createHmac("sha256", cfg().cronSecret).update(`black:${id}:${pack}:${v}`).digest("hex").slice(0, 32);
export function ofertaBlack(rec, pack, ahora = Date.now()) {
  const dia = new Date(ahora + 3 * 86400e3 - 3 * 3600e3).toISOString().slice(0, 10);
  const vence = Date.parse(`${dia}T23:59:59-03:00`);
  return { vence, fechaEn: fechaEn(dia), fecha: `${+dia.slice(8)}/${+dia.slice(5, 7)}`, url: `${cfg().sitio}/api/black?c=${encodeURIComponent(rec.id)}&p=${pack}&v=${vence}&f=${firmaBlack(rec.id, pack, vence)}` };
}
export function firmaBlackValida(id, pack, v, f) {
  if (!cfg().cronSecret || !id || !/^\d{13}$/.test(v || "")) return false;
  const a = Buffer.from(firmaBlack(id, pack, v)), b = Buffer.from(String(f || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Compra en inglés: mismos momentos, otros textos (mails-en.js).
function mailsEn(rec) {
  const c = cfg(), packs = packsDe(rec), entregas = entregasDe(rec);
  const repo = id => (entregas[id] ? `https://github.com/${entregas[id].repo}` : "");
  return plantillasEn(rec, {
    link: linkGracias(rec),
    crear: linkCrearProyecto(rec.copia_repo, "en"),
    agenda: rec.sesion ? c.agendaUrl || "" : "",
    baja: c.cronSecret ? linkBaja(rec) : "",
    oferta: c.cronSecret && !rec.sesion ? ofertaSesionCliente(rec, rec.ahora) : null,
    sesionUrl: c.sesionUrlEn,
    usdSesion: EXTRAS.sesion.usd,
    packs: packs.map(id => ({ ...enIdioma(id, true), repo: repo(id), invitacion: entregas[id]?.estado === "enviada" ? `${repo(id)}/invitations` : "" })),
    faltan: PACKS.filter(id => activos(true).includes(id) && !packs.includes(id)).map(id => ({
      ...enIdioma(id, true), usd: EXTRAS[id].usd, usdBlack: EXTRAS[id].usdBlack, black: c.cronSecret ? ofertaBlack(rec, id, rec.ahora) : null,
    })),
  });
}

function blackMail(rec, faltan, baja) {
  if (!faltan.length || !cfg().cronSecret) return { subject: "", text: [] };
  const { fecha } = ofertaBlack(rec, faltan[0], rec.ahora), varios = faltan.length > 1;
  return {
    subject: `Tu Black del mes: 33% menos hasta el ${fecha}`,
    text: [
      "Hola,",
      `Hace un mes que tenés el kit, así que te toca tu Black: hasta el ${fecha} a la noche tenés 33% de descuento en ${varios ? "los packs que todavía no sumaste" : "el único pack que te falta"}.`,
      ...faltan.map(id => `${EXTRAS[id].nombre}: USD ${EXTRAS[id].usdBlack} en vez de USD ${EXTRAS[id].usd}\n${EXTRAS[id].detalle}\nSumarlo: ${ofertaBlack(rec, id, rec.ahora).url}`),
      `${varios ? "Cada link abre" : "El link abre"} el pago con el descuento ya puesto. Pagás con tarjeta, cargás tu usuario de GitHub y te llega tu copia.`,
      varios ? "Yo sumaría solo el que vayas a usar este mes." : "",
      firma,
      baja,
    ],
  };
}

export function plantillas(rec) {
  const c = cfg();
  const link = linkGracias(rec);
  const agenda = rec.sesion && c.agendaUrl ? c.agendaUrl : "";
  const sesionUrl = c.sesionUrl || "";
  const repo = rec.copia_repo ? `https://github.com/${rec.copia_repo}` : "";
  const invitaciones = repo ? `${repo}/invitations` : "";
  const crear = `Creá tu proyecto en tu cuenta de GitHub: ${linkCrearProyecto(rec.copia_repo)}\nElegí el nombre, dejá "Private" y tocá "Create repository". Ahí vas a trabajar siempre, y lo que construyas queda en tu cuenta.`;
  const packs = packsDe(rec), entregas = entregasDe(rec);
  const listar = xs => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs.at(-1)}` : xs[0] || "");
  const repoDe = id => (entregas[id] ? `https://github.com/${entregas[id].repo}` : "");
  const invDe = id => (entregas[id]?.estado === "enviada" ? `${repoDe(id)}/invitations` : "");
  const packsListos = packs.filter(repoDe).map(id =>
    `Tu ${EXTRAS[id].nombre} también ${EXTRAS[id].listo}: ${repoDe(id)}${invDe(id) ? `\nAceptá esa invitación acá: ${invDe(id)}` : ""}\n${EXTRAS[id].instalar}`);
  // Pack suelto: siempre es uno solo.
  const px = EXTRAS[packs[0]] || EXTRAS.marketing, packRepo = repoDe(packs[0]), packInv = invDe(packs[0]);
  const faltan = PACKS.filter(id => activos().includes(id) && !packs.includes(id));
  const baja = c.cronSecret ? `Si no querés recibir más mails como este, date de baja acá: ${linkBaja(rec)}` : "";
  const oferta = c.cronSecret && !rec.sesion ? ofertaSesionCliente(rec, rec.ahora) : null;
  const ofertaSesion = oferta
    ? `Si querés armar el plan de tu proyecto conmigo, sumá una sesión 1:1 de 1 hora. Vemos tu idea, la ordenamos y la dejamos arrancada.\n\nSuelta sale USD 150. Por haber comprado el kit te queda en USD ${EXTRAS.sesion.usd} hasta el ${oferta.fecha}, con este link: ${oferta.url}`
    : "";
  return {
    bienvenida: {
      subject: "Tu acceso al Kit Construí con IA",
      text: [
        "Hola,",
        "Tu pago quedó confirmado. El kit se instala solo, con la guía, sin esperar a nadie:",
        repo
          ? `1. Ya cargaste tu usuario de GitHub (${rec.github_usuario}) y creamos tu copia de entrega: ${repo}`
          : `1. Cargá tu usuario de GitHub acá: ${link}\nSi no tenés cuenta, creala gratis en https://github.com/signup y volvé a este link. Con tu usuario te damos acceso al kit al instante.`,
        repo
          ? `2. Aceptá la invitación: ${invitaciones} (con tu sesión de GitHub iniciada).`
          : "2. GitHub te manda un mail con la invitación. Aceptala desde ese mail.",
        repo
          ? `3. ${crear}`
          : "3. Creá tu proyecto en tu cuenta de GitHub, con el botón \"Crear mi proyecto\" de esa misma página. Lo que construyas queda en tu cuenta.",
        "4. En tu proyecto abrí INSTALACION.md y seguí desde el paso 3. Cuando termines, probá el pedido 1 de PEDIDOS.md.",
        agenda ? `Sumaste la sesión 1:1 de 1 hora. Elegí tu horario acá: ${agenda}\nNo hace falta esperarla para instalar: traé tu idea y la convertimos en un plan.` : "",
        packs.length ? `Sumaste ${listar(packs.map(id => EXTRAS[id].el))}. Con el mismo usuario de GitHub ${packs.length > 1 ? "creamos también una copia de cada uno" : "creamos también tu copia"}. ${packs.length > 1 ? "Para instalarlos abrí el README de cada copia." : px.instalar}` : "",
        trabado,
        firma,
      ],
    },
    recordatorio_github: {
      subject: "Falta tu usuario de GitHub",
      text: [
        "Hola,",
        "Todavía no cargaste tu usuario de GitHub, así que no pudimos darte acceso al kit.",
        `Cargalo acá, es un minuto: ${link}`,
        "¿No tenés cuenta? Creala gratis en https://github.com/signup y volvé al link. El acceso te llega apenas lo cargás.",
        firma,
      ],
    },
    dia2: {
      subject: "Tu primer pedido",
      text: [
        "Hola,",
        "Si todavía no arrancaste, hoy hacé solo esto:",
        "1. Abrí tu proyecto, el que creaste en tu cuenta de GitHub: en la app de Claude, desde Code; en ChatGPT, desde Codex.\n2. Copiá el pedido 1 de PEDIDOS.md (landing de una página), cambiá lo que está entre corchetes y mandalo.\n3. Pedile \"decime cómo la veo\" y revisala antes de pedir cambios.",
        `Si todavía no tenés acceso, cargá tu usuario de GitHub acá: ${link}`,
        agenda ? `¿Ya elegiste el horario de tu sesión de 1 hora? Si no, reservalo acá: ${agenda}` : "",
        trabado,
        firma,
      ],
    },
    // ---- seguimiento (cron) ----
    recordatorio_github_2: {
      subject: "Todavía no tenés acceso al kit",
      text: [
        "Hola,",
        "Compraste el kit hace unos días y todavía no tenés acceso, porque falta tu usuario de GitHub.",
        `Cargalo acá y te llega en el momento: ${link}`,
        "GitHub es el lugar donde se guarda lo que construye tu IA. La cuenta es gratis y se crea en https://github.com/signup",
        firma,
        baja,
      ],
    },
    dia7: {
      subject: "Una semana con el kit",
      text: [
        "Hola,",
        "Ya pasó una semana. Si algo no te está saliendo como querías, casi siempre se arregla pidiendo menos por vez: primero que funcione lo básico, lo mirás, y recién después pedís los detalles.",
        "Al final de PEDIDOS.md tenés \"Cuando algo no sale\", con lo que conviene hacer si tu IA se traba.",
        agenda ? `Si todavía no usaste tu sesión de 1 hora, elegí el horario acá: ${agenda}` : ofertaSesion,
        firma,
        baja,
      ],
    },
    packs: {
      subject: faltan.length > 1 ? "Los packs que le faltan a tu kit" : "El pack que le falta a tu kit",
      text: [
        "Hola,",
        faltan.length > 1
          ? "El kit trae lo necesario para construir. Los packs le suman a tu IA conocimiento de un tema puntual, y estos son los que todavía no tenés:"
          : "El kit trae lo necesario para construir. Los packs le suman a tu IA conocimiento de un tema puntual, y te falta uno solo:",
        ...faltan.map(id => `${EXTRAS[id].nombre}, USD ${EXTRAS[id].usd}\n${EXTRAS[id].detalle}`),
        `Se compran desde la página de tu compra: ${link}\nPagás con tarjeta, cargás tu usuario de GitHub y te llega tu copia.`,
        faltan.length > 1 ? "Yo sumaría solo el que vayas a usar este mes." : "",
        firma,
        baja,
      ],
    },
    resena: {
      subject: "¿Qué armaste con el kit?",
      text: [
        "Hola,",
        "Hace unas tres semanas que tenés el kit y quiero saber cómo te fue, también si no te fue bien. Respondé este mail y contame:",
        "1. Qué armaste, o qué quisiste armar.\n2. Qué fue lo que más te sirvió y dónde te trabaste.\n3. Si se lo recomendarías a alguien, y a quién.",
        "Si puedo publicar tu respuesta en la web, agregá \"podés publicarlo\" y el nombre que querés que ponga. Si no lo aclarás, la leo yo y no la publico.",
        firma,
        baja,
      ],
    },
    black: blackMail(rec, faltan, baja),
    otra_sesion: {
      subject: "¿Seguimos con tu proyecto?",
      text: [
        "Hola,",
        agenda ? `Pasó un mes desde tu compra. Si todavía no usaste tu sesión de 1 hora, reservala acá: ${agenda}` : "",
        sesionUrl ? `Si ya la tuviste y querés revisar conmigo lo que armaste, podés sumar otra de 1 hora (USD 150): ${sesionUrl}\nPagás y elegís el horario en la misma página.` : "",
        firma,
        baja,
      ],
    },
    siguiente: {
      subject: "Una idea para tu próximo proyecto",
      text: [
        "Hola,",
        "Si lo primero que armaste ya está andando, probaría con algo que hoy hacés a mano todas las semanas.",
        "En PEDIDOS.md, el pedido 4 es para automatizar una planilla y el 6 para una tarea que se repite. El 6 te muestra primero un plan, así que podés ver qué haría antes de que escriba código.",
        "Pedile que lo haga en una carpeta nueva de tu proyecto, para no mezclarlo con lo anterior.",
        firma,
        baja,
      ],
    },
    acceso: {
      subject: "Tu kit está listo",
      text: rec.invitacion_estado === "ya_tenia_acceso"
        ? [
            "Hola,",
            `Tu cuenta de GitHub ya tiene acceso al kit: ${repo}`,
            `1. ${crear}\nSi ya lo creaste, salteá este paso.`,
            "2. En tu proyecto abrí INSTALACION.md y seguí desde el paso 3.",
            ...packsListos,
            firma,
          ]
        : [
            "Hola,",
            `Listo: creamos tu copia de entrega del kit y te invitamos: ${repo}`,
            `1. Aceptá la invitación acá: ${invitaciones} (entrá con la cuenta de GitHub que cargaste). Vence en 7 días; si se te pasa, volvé a cargar tu usuario en ${link} y te invitamos de nuevo.`,
            `2. ${crear}`,
            "3. En tu proyecto abrí INSTALACION.md y seguí desde el paso 3.",
            ...packsListos,
            firma,
          ],
    },
    bienvenida_pack: {
      subject: `Tu ${px.nombre}`,
      text: [
        "Hola,",
        `Tu pago quedó confirmado. Compraste ${px.el}. ${px.detalle}`,
        packRepo
          ? `Ya creamos tu copia privada del pack: ${packRepo}`
          : `1. Cargá tu usuario de GitHub acá: ${link}\nCon ese usuario creamos tu copia privada del pack al instante.\n2. GitHub te manda un mail con la invitación. Aceptala desde ese mail.`,
        px.instalar,
        firma,
      ],
    },
    recordatorio_pack: {
      subject: "Falta tu usuario de GitHub para el pack",
      text: [
        "Hola,",
        `Todavía no cargaste tu usuario de GitHub, así que no pudimos darte ${px.el}.`,
        `Cargalo acá, es un minuto: ${link}`,
        firma,
      ],
    },
    // Versión nueva del kit (novedades.js). Lleva el pedido para pegar porque quien tiene una versión anterior a la 1.16 no recibe el aviso en su IA.
    version: {
      subject: `Kit ${rec.novedad?.version}: qué cambió y cómo actualizarlo`,
      text: [
        "Hola,",
        `Salió la versión ${rec.novedad?.version} del kit y tu copia ya la tiene. Esto es lo nuevo:`,
        (rec.novedad?.lineas || []).map(l => `- ${l}`).join("\n"),
        "Para sumarlo a tu proyecto, abrilo con tu IA y pegale este pedido:",
        `"Actualizá mi kit. La versión nueva está en ${repo}. Cloná ese repositorio completo, con su historial, en una carpeta temporal fuera de mi proyecto. Después, desde la raíz de mi proyecto, corré el archivo .claude/core/hooks/scripts/kit-update.py que está dentro de esa carpeta: así solo muestra qué va a cambiar. Explicámelo en palabras simples y esperá mi sí. Recién ahí correlo de nuevo con --apply y seguí lo que indique."`,
        "Lo que vos cambiaste se queda, y tu código no se toca. Si tu IA ya te avisó y le dijiste que sí, no tenés que hacer nada.",
        "Si trabajás en la nube y te dice que no puede entrar a ese repositorio, sumalo a la sesión o hacelo desde tu computadora.",
        firma,
        baja,
      ],
    },
    acceso_pack: {
      subject: `Tu ${px.nombre} ${px.listo}`,
      text: [
        "Hola,",
        `Creamos tu copia privada, ${px.nombre}: ${packRepo}`,
        packInv ? `1. Aceptá la invitación acá: ${packInv} (entrá con la cuenta de GitHub que cargaste). Vence en 7 días; si se te pasa, volvé a cargar tu usuario en ${link}.` : "Tu cuenta de GitHub ya tiene acceso.",
        px.instalar,
        firma,
      ],
    },
  };
}

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const conLinks = s => esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:)]/g, u => `<a href="${u}">${u}</a>`);

export function armarMail(tipo, rec) {
  const p = (rec.idioma === "en" ? mailsEn(rec) : plantillas(rec))[tipo];
  const parrafos = p.text.filter(Boolean);
  return {
    subject: p.subject,
    text: parrafos.join("\n\n"),
    html: `<div style="font:15px/1.55 Arial,sans-serif;color:#0B0D12;max-width:560px">${parrafos
      .map(t => `<p>${conLinks(t).replace(/\n/g, "<br>")}</p>`).join("")}</div>`,
  };
}
