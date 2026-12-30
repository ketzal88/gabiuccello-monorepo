// Helpers comunes a Vercel y al servidor local de pruebas (solo API de node:http).

// Body crudo: se lee del stream sin tocar req.body (en Vercel, req.body parsea y la firma de Stripe necesita el texto exacto).
export async function rawBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(typeof c === "string" ? Buffer.from(c) : c);
  return Buffer.concat(chunks).toString("utf8");
}

export async function jsonBody(req) {
  const raw = await rawBody(req);
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return null; }
}

export function query(req) {
  return new URL(req.url, "http://local").searchParams;
}

export function send(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

export function soloMetodo(req, res, metodo) {
  if (req.method === metodo) return true;
  res.setHeader("Allow", metodo);
  send(res, 405, { error: "metodo_no_permitido" });
  return false;
}

// Página mínima para los links que se abren desde un mail (baja, sesión a precio de cliente).
export const pagina = (res, status, titulo, cuerpo, lang = "es") => {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title>
<body style="font:17px/1.5 Arial,sans-serif;color:#0B0D12;max-width:480px;margin:15vh auto;padding:0 20px"><h1 style="font-size:26px">${titulo}</h1>${cuerpo}</body></html>`);
};
