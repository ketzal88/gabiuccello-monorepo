// Servidor local que imita a Vercel: /api/<nombre> -> api/<nombre>.js, el resto estático.
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };

export async function iniciarSitio() {
  const server = http.createServer(async (req, res) => {
    const p = new URL(req.url, "http://local").pathname;
    const api = p.match(/^\/api\/([a-z0-9-]+)$/);
    if (api) {
      try {
        const mod = await import(pathToFileURL(path.join(RAIZ, "api", `${api[1]}.js`)).href);
        return await mod.default(req, res);
      } catch (err) {
        res.statusCode = err.code === "ERR_MODULE_NOT_FOUND" ? 404 : 500;
        return res.end(String(err.message));
      }
    }
    let f = path.join(RAIZ, decodeURIComponent(p));
    if (!f.startsWith(RAIZ) || p.startsWith("/api/_lib")) { res.statusCode = 403; return res.end(); }
    if (p.endsWith("/")) f = path.join(f, "index.html");
    try {
      const data = await fs.readFile(f);
      res.setHeader("Content-Type", TIPOS[path.extname(f)] || "application/octet-stream");
      res.end(data);
    } catch { res.statusCode = 404; res.end("no existe"); }
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const url = `http://127.0.0.1:${server.address().port}`;
  return { url, cerrar: () => new Promise(r => server.close(r)) };
}
