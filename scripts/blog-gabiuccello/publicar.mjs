// Publica los artículos programados del blog de gabiuccello.com (ES y EN).
// Corre en la NUC (timer systemd diario 08:30, usuario "blog"). También anda en la PC.
// Los artículos están escritos en articulos{,-en}/ con su "fecha"; build.py solo genera los que tienen
// fecha <= hoy (Buenos Aires). Esto detecta los que tocan hoy, buildea, commitea, pushea (Vercel deploya
// solo), espera el 200, avisa a Bing por IndexNow y manda un WhatsApp a Gabriel (Kapso).
// El pedido de indexación en Search Console no va acá: lo hace la PC con Chrome
// (Worker Brain/.mente/tareas/gabiuccello-blog-publicar.mjs).
//
// Uso: node scripts/blog-gabiuccello/publicar.mjs [--dry]
// Env: BLOG_HOY=AAAA-MM-DD (prueba), KAPSO_ENV=<ruta a kapso.env> (sin eso no avisa), BLOG_LOG=<ruta del log>
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(AQUI, '..', '..');
const WEB = path.join(REPO, 'apps/gabiuccello');
const LOG = process.env.BLOG_LOG || path.join(AQUI, 'publicar.log');
const DRY = process.argv.includes('--dry');
const PYTHON = process.platform === 'win32' ? 'python' : 'python3';
const IDIOMAS = [{ carpeta: 'articulos', prefijo: 'blog/' }, { carpeta: 'articulos-en', prefijo: 'en/blog/' }];
const INDEXNOW_KEY = '4075bac1a1e04e24af1b5b2bad9c7a52';

const hoy = process.env.BLOG_HOY || new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // fecha de Buenos Aires
const log = (m) => { const l = `${new Date().toISOString()} ${m}`; console.log(l); try { fs.appendFileSync(LOG, l + '\n'); } catch {} };
const git = (...a) => execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8' }).trim();
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// WhatsApp a Gabriel desde el número de JARVIS. Fuera de la ventana de 24 h usa la plantilla "recordatorio".
async function avisar(texto) {
  if (DRY) return;
  const archivo = process.env.KAPSO_ENV;
  if (!archivo || !fs.existsSync(archivo)) { log('sin KAPSO_ENV: no aviso por WhatsApp'); return; }
  const env = Object.fromEntries(fs.readFileSync(archivo, 'utf8').split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]));
  const url = `https://api.kapso.ai/meta/whatsapp/v24.0/${env.KAPSO_PHONE_NUMBER_ID}/messages`;
  const to = (env.JARVIS_OWNER_WA || '').replace(/\D/g, '');
  const enviar = (cuerpo) => fetch(url, { method: 'POST', headers: { 'X-API-Key': env.KAPSO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to, ...cuerpo }) });
  try {
    let r = await enviar({ type: 'text', text: { body: texto.slice(0, 3900), preview_url: false } });
    if (!r.ok) {
      const param = texto.replace(/\s+/g, ' ').replace(/[.\s]+$/, '').slice(0, 900);
      r = await enviar({ type: 'template', template: { name: 'recordatorio', language: { code: 'es_AR' },
        components: [{ type: 'body', parameters: [{ type: 'text', text: param }] }] } });
    }
    log(`whatsapp ${r.status}`);
  } catch (e) { log('whatsapp falló: ' + e.message); }
}
const fallar = async (m) => { log('ERROR ' + m); await avisar(`Blog gabiuccello: la rutina falló. ${m}`); process.exit(1); };

// 1. Repo limpio y al día (antes de mirar qué toca, para ver los artículos que se sumaron desde la PC)
if (!DRY) {
  if (git('rev-parse', '--abbrev-ref', 'HEAD') !== 'main') await fallar('7-pasos no está en main.');
  if (git('status', '--porcelain')) await fallar('7-pasos tiene cambios sin commitear; no publico encima.');
  try { git('pull', '--ff-only', '-q'); } catch (e) { await fallar('git pull falló: ' + e.message.split('\n')[0]); }
}

// 2. Qué toca hoy: artículos con fecha <= hoy que todavía no tienen su página generada.
const meta = (archivo) => JSON.parse(fs.readFileSync(archivo, 'utf8').match(/^---\s*\n([\s\S]*?)\n---/)[1]);
const nuevos = [];
for (const L of IDIOMAS) {
  for (const f of fs.readdirSync(path.join(AQUI, L.carpeta)).filter((x) => x.endsWith('.md'))) {
    const a = meta(path.join(AQUI, L.carpeta, f));
    if (a.fecha > hoy) continue;
    if (fs.existsSync(path.join(WEB, L.prefijo, a.slug, 'index.html'))) continue;
    nuevos.push({ ...a, prefijo: L.prefijo, url: `https://www.gabiuccello.com/${L.prefijo}${a.slug}/` });
  }
}
if (!nuevos.length) { log(`nada para publicar al ${hoy}`); process.exit(0); }
log(`para publicar: ${nuevos.map((a) => a.url).join(', ')}`);
if (DRY) { log('--dry: no buildeo ni pusheo'); process.exit(0); }

// 3. Build (valida title, description, keyword, FAQ; si falla no publica nada)
try {
  execFileSync(PYTHON, ['build.py'], { cwd: AQUI, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8', BLOG_HOY: hoy } });
} catch (e) { await fallar('build.py falló: ' + String(((e.stdout || '') + (e.stderr || '')) || e.message).trim().slice(-400)); }
for (const a of nuevos) {
  if (!fs.existsSync(path.join(WEB, a.prefijo, a.slug, 'index.html'))) await fallar(`el build no generó ${a.url}`);
}

// 4. Commit + push (Vercel deploya solo desde main)
try {
  git('add', 'apps/gabiuccello');
  git('commit', '-q', '-m', `gabiuccello-blog: publica ${nuevos.map((a) => a.slug).join(', ')}`);
  git('push', '-q', 'origin', 'main');
} catch (e) { await fallar('commit/push falló: ' + e.message.split('\n')[0]); }
log('push ok');

// 5. Esperar el deploy: hasta 15 minutos a que todas respondan 200
const pendientes = new Set(nuevos.map((a) => a.url));
for (let i = 0; i < 30 && pendientes.size; i++) {
  await dormir(30000);
  for (const u of [...pendientes]) {
    try { const r = await fetch(u, { redirect: 'manual' }); if (r.status === 200) pendientes.delete(u); } catch {}
  }
}
if (pendientes.size) await fallar(`pusheado, pero sin 200 después de 15 min: ${[...pendientes].join(', ')}`);
log('200 ok');

// 6. IndexNow: Bing (y con él la búsqueda de ChatGPT y Copilot) se entera al toque
let indexnow = 'IndexNow falló';
try {
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'www.gabiuccello.com', key: INDEXNOW_KEY, keyLocation: `https://www.gabiuccello.com/${INDEXNOW_KEY}.txt`,
      urlList: [...nuevos.map((a) => a.url), 'https://www.gabiuccello.com/blog/', 'https://www.gabiuccello.com/en/blog/'] }) });
  indexnow = `IndexNow ${r.status}`;
} catch (e) { indexnow = 'IndexNow falló: ' + e.message; }
log(indexnow);

await avisar(`Blog gabiuccello publicado:\n${nuevos.map((a) => `${a.title}\n${a.url}`).join('\n')}\n\n${indexnow}. Search Console lo pide la PC cuando la prendas.`);
log('listo');
