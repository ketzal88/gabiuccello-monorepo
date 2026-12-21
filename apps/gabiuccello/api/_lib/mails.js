// Textos de los mails al comprador. Voseo rioplatense, cortos, sin rayas largas.
// La instalación es autónoma: ningún mail pide responder ni ofrece ayuda humana para instalar.
import { cfg } from "./config.js";

export function linkGracias(rec) {
  const g = rec.producto === "pack" ? `${cfg().sitio}/framework/pack.html` : cfg().gracias;
  return rec.medio === "stripe"
    ? `${g}?session_id=${encodeURIComponent(rec.pago_id)}`
    : `${g}?payment_id=${encodeURIComponent(rec.pago_id)}&external_reference=${encodeURIComponent(rec.referencia)}`;
}

const firma = "Gabi\nCode Framework";
const trabado = "¿Te trabaste? Copiale a Claude el error y el paso en el que estás: lo resuelve con vos. También tenés \"Cuando algo no sale\" al final de PEDIDOS.md.";

export function plantillas(rec) {
  const c = cfg();
  const link = linkGracias(rec);
  const agenda = rec.sesion && c.agendaUrl ? c.agendaUrl : "";
  const sesionUrl = c.sesionUrl || "";
  const repo = rec.copia_repo ? `https://github.com/${rec.copia_repo}` : "";
  const invitaciones = repo ? `${repo}/invitations` : "";
  const conPack = rec.producto === "pack" || (rec.packs || []).includes("marketing");
  const packRepo = rec.pack_repo ? `https://github.com/${rec.pack_repo}` : "";
  const packInv = packRepo && rec.pack_invitacion_estado === "enviada" ? `${packRepo}/invitations` : "";
  const ofertaPack = !conPack && c.packUrl
    ? `¿Querés que Claude sepa de marketing? Sumá el Pack de Marketing: 35 skills seleccionadas por mí (precios, mails en frío, prospección, ventas, Google Ads). USD 9: ${c.packUrl}\nAl pagar cargás tu usuario de GitHub y te llega tu copia.`
    : "";
  const instalarPack = "Para instalarlo abrí el README de tu copia del pack: son dos pasos y Claude los puede hacer por vos.";
  const ofertaSesion = sesionUrl
    ? `Si querés armar el plan de tu proyecto conmigo, sumá una sesión 1:1 de 1 hora (USD 150). Vemos tu idea, la ordenamos y la dejamos arrancada: ${sesionUrl}`
    : "";
  return {
    bienvenida: {
      subject: "Tu acceso a Code Framework",
      text: [
        "Hola,",
        "Tu pago quedó confirmado. Code Framework se instala solo, con la guía, sin esperar a nadie:",
        repo
          ? `1. Ya cargaste tu usuario de GitHub (${rec.github_usuario}) y creamos tu copia privada: ${repo}`
          : `1. Cargá tu usuario de GitHub acá: ${link}\nSi no tenés cuenta, creala gratis en https://github.com/signup y volvé a este link. Con tu usuario creamos tu copia privada de Code Framework al instante.`,
        repo
          ? `2. Aceptá la invitación a tu copia: ${invitaciones} (con tu sesión de GitHub iniciada).`
          : "2. GitHub te manda un mail con la invitación a tu copia. Aceptala desde ese mail.",
        "3. En tu copia abrí INSTALACION.md y seguí desde el paso 3 (el repositorio ya está creado). Cuando termines, probá el pedido 1 de PEDIDOS.md.",
        agenda ? `Sumaste la sesión 1:1 de 1 hora. Elegí tu horario acá: ${agenda}\nNo hace falta esperarla para instalar: traé tu idea y la convertimos en un plan.` : "",
        conPack ? `Sumaste el Pack de Marketing. Con el mismo usuario de GitHub creamos también tu copia del pack. ${instalarPack}` : "",
        trabado,
        firma,
      ],
    },
    recordatorio_github: {
      subject: "Falta tu usuario de GitHub",
      text: [
        "Hola,",
        "Todavía no cargaste tu usuario de GitHub, así que no pudimos crear tu copia de Code Framework.",
        `Cargalo acá, es un minuto: ${link}`,
        "¿No tenés cuenta? Creala gratis en https://github.com/signup y volvé al link. La copia se crea sola apenas lo cargás.",
        firma,
      ],
    },
    dia2: {
      subject: "Tu primer pedido a Claude",
      text: [
        "Hola,",
        "Si todavía no arrancaste, hoy hacé solo esto:",
        "1. Abrí la app de Claude, entrá a Code y elegí tu copia de Code Framework.\n2. Copiá el pedido 1 de PEDIDOS.md (landing de una página), cambiá lo que está entre corchetes y mandalo.\n3. Pedile \"decime cómo la veo\" y revisala antes de pedir cambios.",
        `Si todavía no tenés acceso, cargá tu usuario de GitHub acá: ${link}`,
        agenda ? `¿Ya elegiste el horario de tu sesión de 1 hora? Si no, reservalo acá: ${agenda}` : ofertaSesion,
        ofertaPack,
        trabado,
        firma,
      ],
    },
    dia7: {
      subject: "Una semana con Code Framework",
      text: [
        "Hola,",
        "Pasó una semana. Tres cosas que ayudan en esta etapa:",
        "1. Pedí de a una cosa: primero que funcione lo básico, después los detalles.\n2. Pedí ver el resultado antes de seguir.\n3. Si algo no sale, leé \"Cuando algo no sale\" al final de PEDIDOS.md.",
        agenda ? "" : ofertaSesion,
        ofertaPack,
        firma,
      ],
    },
    otra_sesion: {
      subject: "¿Seguimos con tu proyecto?",
      text: [
        "Hola,",
        "Pasaron dos semanas desde tu compra. Si ya tuviste tu sesión, es buen momento para revisar lo que armaste y decidir lo que sigue.",
        sesionUrl ? `Podés reservar otra sesión 1:1 de 1 hora (USD 150): ${sesionUrl}\nPagás y elegís el horario en la misma página.` : "",
        agenda ? `Si todavía no usaste la sesión que sumaste, reservala acá: ${agenda}` : "",
        firma,
      ],
    },
    acceso: {
      subject: "Tu copia de Code Framework está lista",
      text: rec.invitacion_estado === "ya_tenia_acceso"
        ? [
            "Hola,",
            `Tu cuenta de GitHub ya tiene acceso a tu copia de Code Framework: ${repo}`,
            "Abrí INSTALACION.md y seguí desde el paso 3.",
            packRepo ? `Tu Pack de Marketing también está listo: ${packRepo}\n${instalarPack}` : "",
            firma,
          ]
        : [
            "Hola,",
            `Listo: creamos tu copia privada de Code Framework y te invitamos: ${repo}`,
            `1. Aceptá la invitación acá: ${invitaciones} (entrá con la cuenta de GitHub que cargaste). Vence en 7 días; si se te pasa, volvé a cargar tu usuario en ${link} y te invitamos de nuevo.`,
            "2. Abrí INSTALACION.md en tu copia y seguí desde el paso 3: el repositorio ya está creado, no hace falta \"Use this template\".",
            packRepo ? `Tu Pack de Marketing también está listo: ${packRepo}${packInv ? `\nAceptá esa invitación acá: ${packInv}` : ""}\n${instalarPack}` : "",
            firma,
          ],
    },
    bienvenida_pack: {
      subject: "Tu Pack de Marketing",
      text: [
        "Hola,",
        "Tu pago quedó confirmado. El Pack de Marketing son 35 skills para Claude Code, seleccionadas por mí.",
        packRepo
          ? `Ya creamos tu copia privada del pack: ${packRepo}`
          : `1. Cargá tu usuario de GitHub acá: ${link}\nCon ese usuario creamos tu copia privada del pack al instante.\n2. GitHub te manda un mail con la invitación. Aceptala desde ese mail.`,
        instalarPack,
        firma,
      ],
    },
    recordatorio_pack: {
      subject: "Falta tu usuario de GitHub para el pack",
      text: [
        "Hola,",
        "Todavía no cargaste tu usuario de GitHub, así que no pudimos crear tu copia del Pack de Marketing.",
        `Cargalo acá, es un minuto: ${link}`,
        firma,
      ],
    },
    acceso_pack: {
      subject: "Tu Pack de Marketing está listo",
      text: [
        "Hola,",
        `Listo: creamos tu copia privada del Pack de Marketing: ${packRepo}`,
        packInv ? `1. Aceptá la invitación acá: ${packInv} (entrá con la cuenta de GitHub que cargaste). Vence en 7 días; si se te pasa, volvé a cargar tu usuario en ${link}.` : "Tu cuenta de GitHub ya tiene acceso.",
        instalarPack,
        firma,
      ],
    },
  };
}

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const conLinks = s => esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:)]/g, u => `<a href="${u}">${u}</a>`);

export function armarMail(tipo, rec) {
  const p = plantillas(rec)[tipo];
  const parrafos = p.text.filter(Boolean);
  return {
    subject: p.subject,
    text: parrafos.join("\n\n"),
    html: `<div style="font:15px/1.55 Arial,sans-serif;color:#0B0D12;max-width:560px">${parrafos
      .map(t => `<p>${conLinks(t).replace(/\n/g, "<br>")}</p>`).join("")}</div>`,
  };
}
