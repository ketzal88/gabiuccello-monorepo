// Chequeos de /agentes/: SEO, JSON-LD, 12 agentes con su botón y enlaces internos. Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITIO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = await fs.readFile(path.join(SITIO, "agentes", "index.html"), "utf8");
const grafo = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
const nodo = tipo => grafo.find(n => n["@type"] === tipo);
const texto = s => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("agentes: título, descripción, canonical y un solo h1", () => {
  const title = html.match(/<title>([^<]*)<\/title>/)[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(title.length >= 50 && title.length <= 60, `title ${title.length}`);
  assert.ok(desc.length >= 140 && desc.length <= 160, `desc ${desc.length}`);
  assert.ok(html.includes('<link rel="canonical" href="https://www.gabiuccello.com/agentes/">'));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(!html.includes("\u2014"), "em dash");
});

test("agentes: 12 textos completos, cada uno con su botón", () => {
  const items = nodo("ItemList").itemListElement;
  assert.equal(items.length, 12);
  for (let i = 1; i <= 12; i++) {
    const pre = html.match(new RegExp(`<pre id="txt-${i}">([\\s\\S]*?)</pre>`));
    assert.ok(pre, `falta el texto ${i}`);
    for (const parte of ["Vas a ", "\nPedime: ", "\nHacé esto:\n1. ", "\nReglas: "]) assert.ok(`\n${pre[1]}`.includes(parte), `agente ${i} sin "${parte.trim()}"`);
    assert.ok(html.includes(`data-copiar="txt-${i}"`), `falta el botón ${i}`);
    assert.ok(html.includes(`id="t-${i}">${items[i - 1].name}</h2>`), `nombre distinto en el agente ${i}`);
  }
});

test("agentes: las preguntas visibles son las del JSON-LD", () => {
  const visibles = [...html.matchAll(/<details><summary>([^<]*)<\/summary><p>([^<]*)<\/p><\/details>/g)].map(m => [texto(m[1]), texto(m[2])]);
  assert.deepEqual(visibles, nodo("FAQPage").mainEntity.map(q => [q.name, q.acceptedAnswer.text]));
});

test("agentes: está en el sitemap, en llms.txt y en /herramientas/", async () => {
  for (const f of ["sitemap.xml", "llms.txt", "herramientas/index.html"]) assert.ok((await fs.readFile(path.join(SITIO, f), "utf8")).includes("/agentes/"), f);
});

test("mail de la primera vez: agentes y herramientas pasan por GU.acceso y ninguna página promete uso sin mail", async () => {
  const js = await fs.readFile(path.join(SITIO, "agentes", "agentes.js"), "utf8");
  assert.equal((js.match(/GU\.acceso\("agentes"/g) || []).length, 2);
  assert.ok(!html.includes('id="f-mail"'));
  const paginas = [];
  for (const dir of ["herramientas", "en/tools"]) {
    for (const e of await fs.readdir(path.join(SITIO, dir), { withFileTypes: true })) if (e.isDirectory()) paginas.push(`${dir}/${e.name}/index.html`);
  }
  assert.equal(paginas.length, 14);
  for (const p of paginas) {
    const h = await fs.readFile(path.join(SITIO, p), "utf8");
    assert.ok(h.includes('class="tool"') && h.includes("/herramientas/herramientas.js"), p);
    for (const parte of ["data-copiar-prompt", 'class="suscribir"', 'class="estado"']) assert.ok(h.includes(parte), `${p} sin ${parte}`);
  }
  for (const p of [...paginas, "en/index.html", "herramientas/index.html", "en/tools/index.html", "llms.txt", "agentes/index.html"]) {
    assert.doesNotMatch(await fs.readFile(path.join(SITIO, p), "utf8"), /sin registro|sin dejar (el|tu) mail|no sign-up|without signing up/i, p);
  }
});

test("regalos de LinkedIn: formulario, PDF, imagen y fuera de buscadores", async () => {
  const mapa = await fs.readFile(path.join(SITIO, "sitemap.xml"), "utf8");
  for (const [slug, archivo] of [["google-ads", "google-ads-8-agentes"], ["tienda", "tienda-8-agentes"]]) {
    const h = await fs.readFile(path.join(SITIO, "agentes", slug, "index.html"), "utf8");
    const pdf = `/agentes/${slug}/${archivo}.pdf`;
    assert.ok(h.includes(`data-regalo="linkedin-${slug}" data-pdf="${pdf}"`), slug);
    assert.ok(h.includes('content="noindex, follow"') && h.includes("Te sumo a mi lista de correo"), slug);
    assert.equal((await fs.readFile(path.join(SITIO, pdf))).subarray(0, 5).toString(), "%PDF-");
    await fs.access(path.join(SITIO, "agentes", slug, `${archivo}.jpg`));
    assert.ok(!mapa.includes(`/agentes/${slug}/`), slug);
  }
});
