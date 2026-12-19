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
