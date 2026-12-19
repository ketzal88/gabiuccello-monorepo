// Textos de los mails al comprador. Voseo rioplatense, cortos, sin rayas largas.
import { cfg } from "./config.js";

export function linkGracias(rec) {
  const g = cfg().gracias;
  return rec.medio === "stripe"
    ? `${g}?session_id=${encodeURIComponent(rec.pago_id)}`
    : `${g}?payment_id=${encodeURIComponent(rec.pago_id)}&external_reference=${encodeURIComponent(rec.referencia)}`;
}

const firma = "Gabi\nCode Framework";

function agendaLinea(rec) {
  const { agendaUrl } = cfg();
  return rec.regalo && agendaUrl ? agendaUrl : "";
}

export function plantillas(rec) {
  const c = cfg();
  const link = linkGracias(rec);
  const agenda = agendaLinea(rec);
  const pro = c.proUrl[rec.medio] || "";
  const repo = rec.copia_repo ? `https://github.com/${rec.copia_repo}` : "";
  const invitaciones = repo ? `${repo}/invitations` : "";
  return {
    bienvenida: {
      subject: "Tu acceso a Code Framework",
      text: [
        "Hola,",
        "Tu pago quedó confirmado. Para entrar a Code Framework seguí estos pasos:",
        repo
          ? `1. Ya cargaste tu usuario de GitHub (${rec.github_usuario}) y creamos tu copia privada: ${repo}`
          : `1. Cargá tu usuario de GitHub acá: ${link}\nSi no tenés cuenta, creala gratis en https://github.com/signup y volvé a este link. Con tu usuario creamos tu copia privada de Code Framework.`,
        repo
          ? `2. Aceptá la invitación a tu copia: ${invitaciones} (con tu sesión de GitHub iniciada).`
          : "2. GitHub te manda un mail con la invitación a tu copia. Aceptala desde ese mail.",
        "3. En tu copia abrí INSTALACION.md y seguí desde el paso 3 (el repositorio ya está creado). Cuando termines, probá el pedido 1 de PEDIDOS.md.",
        agenda ? `Tu sesión 1:1 de 30 min está incluida. Reservala acá: ${agenda}\nTraé la idea que querés armar.` : "",
        "Si algo no anda, respondé este mail.",
        firma,
      ],
    },
    recordatorio_github: {
      subject: "Falta tu usuario de GitHub",
      text: [
        "Hola,",
        "Todavía no cargaste tu usuario de GitHub, así que no pudimos crear tu copia de Code Framework.",
        `Cargalo acá, es un minuto: ${link}`,
        "¿No tenés cuenta? Creala gratis en https://github.com/signup y volvé al link.",
        "Si te trabaste, respondé este mail y lo resolvemos.",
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
        agenda ? `¿Ya reservaste tu sesión de 30 min? ${agenda}` : "",
        "Si te trabaste en la instalación, contestá este mail con el paso en el que quedaste.",
        firma,
      ],
    },
    dia7: {
      subject: "Una semana con Code Framework",
      text: [
        "Hola,",
        "Pasó una semana. Tres cosas que ayudan en esta etapa:",
        "1. Pedí de a una cosa: primero que funcione lo básico, después los detalles.\n2. Pedí ver el resultado antes de seguir.\n3. Si algo no sale, leé \"Cuando algo no sale\" al final de PEDIDOS.md.",
        pro ? `Si querés armar un plan completo para lo que querés lograr, lo hacemos juntos en la Sesión Pro (dos sesiones de 60 min): ${pro}` : "",
        "¿Qué armaste hasta ahora? Respondé este mail y contame.",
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
            firma,
          ]
        : [
            "Hola,",
            `Listo: creamos tu copia privada de Code Framework y te invitamos: ${repo}`,
            `1. Aceptá la invitación acá: ${invitaciones} (entrá con la cuenta de GitHub que cargaste). Vence en 7 días; si se te pasa, volvé a cargar tu usuario en ${link} y te invitamos de nuevo.`,
            "2. Abrí INSTALACION.md en tu copia y seguí desde el paso 3: el repositorio ya está creado, no hace falta \"Use this template\".",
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
