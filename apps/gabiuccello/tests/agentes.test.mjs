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
