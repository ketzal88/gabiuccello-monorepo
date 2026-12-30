// ga.js: qué se manda a GA4 y, sobre todo, qué no (ids de pago, UTM internos, entornos de prueba).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const codigo = fs.readFileSync(path.join(RAIZ, "ga.js"), "utf8");

function abrir(url, referrer = "") {
  const u = new URL(url), clicks = [], guardado = {};
  const w = {
    location: u, URL, URLSearchParams, TextEncoder, Uint8Array, crypto: globalThis.crypto,
    localStorage: { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = v; } },
    document: { referrer, head: { appendChild() {} }, createElement: () => ({}), addEventListener: (t, f) => clicks.push(f) },
    addEventListener() {},
  };
  w.window = w;
  vm.runInNewContext(codigo, w);
  const capa = () => JSON.parse(JSON.stringify((w.dataLayer || []).map(a => [...a])));
  return {
    w, config: () => capa().find(a => a[0] === "config")?.[2], eventos: () => capa().filter(a => a[0] === "event").map(a => a.slice(1)),
    click: (href, id = "") => { const l = new URL(href); const a = { hostname: l.hostname, pathname: l.pathname, id }; clicks.forEach(f => f({ target: { closest: () => a } })); },
  };
}

test("GA: el id de pago no sale en la URL ni en el referrer", () => {
  const p = abrir("https://www.gabiuccello.com/framework/gracias.html?session_id=cs_live_x&payment_id=9", "https://www.gabiuccello.com/framework/pack.html?session_id=cs_live_y");
  assert.equal(p.config().page_location, "https://www.gabiuccello.com/framework/gracias.html");
  assert.equal(p.config().page_referrer, "https://www.gabiuccello.com/framework/pack.html");
});

test("GA: los UTM de afuera quedan y los internos no pisan el canal", () => {
  const url = "https://www.gabiuccello.com/kit-construi-con-ia/?utm_source=blog&gclid=1";
  assert.equal(abrir(url, "https://www.instagram.com/").config().page_location, url);
  assert.equal(abrir(url, "https://www.gabiuccello.com/blog/").config().page_location, "https://www.gabiuccello.com/kit-construi-con-ia/?gclid=1");
});

test("GA: volver de Stripe o Mercado Pago no cuenta como referencia", () => {
  for (const r of ["https://buy.stripe.com/", "https://www.mercadopago.com.ar/"]) assert.equal(abrir("https://www.gabiuccello.com/", r).config().ignore_referrer, "true");
  assert.equal(abrir("https://www.gabiuccello.com/", "https://www.google.com/").config().ignore_referrer, undefined);
});

test("GA: fuera del dominio no mide", () => {
  const p = abrir("http://localhost:3000/kit-construi-con-ia/");
  assert.equal(p.w.dataLayer, undefined);
  p.w.guEvento("x"); p.w.guCompra("cs_live_x", { valor: 50 });
});

test("GA: compra una sola vez, con id cifrado, y las de prueba no cuentan", async () => {
  const p = abrir("https://www.gabiuccello.com/framework/gracias.html");
  const d = { valor: 100, moneda: "USD", producto: "framework", sesion: true, packs: [{ id: "video" }] };
  p.w.guCompra("cs_test_1", d);
  p.w.guCompra("cs_live_1", d); await new Promise(r => setTimeout(r, 50));
  p.w.guCompra("cs_live_1", d); await new Promise(r => setTimeout(r, 50));
  const c = p.eventos();
  assert.equal(c.length, 1);
  assert.equal(c[0][0], "purchase");
  assert.match(c[0][1].transaction_id, /^[0-9a-f]{20}$/);
  assert.equal(c[0][1].value, 100);
  assert.deepEqual(c[0][1].items.map(i => i.item_id), ["code-framework", "sesion-1a1", "pack-video"]);
});

test("GA: los links de pago del sitio tienen precio cargado", () => {
  const html = ["kit-construi-con-ia/index.html", "framework/gracias.html"].map(f => fs.readFileSync(path.join(RAIZ, f), "utf8")).join("");
  const links = [...new Set(html.match(/https:\/\/(?:buy\.stripe\.com|mpago\.la)\/\w+/g))];
  assert.equal(links.length, 4);
  for (const l of links) {
    const p = abrir("https://www.gabiuccello.com/kit-construi-con-ia/"); p.click(l);
    assert.equal(p.eventos()[0][0], "begin_checkout");
    assert.ok(p.eventos()[0][1].value > 0, l);
  }
});

test("GA: el checkout por API avisa valor e items", () => {
  const p = abrir("https://www.gabiuccello.com/kit-construi-con-ia/");
  p.w.guCheckout(74, "USD", ["marketing", "video"]);
  p.w.guCheckout(15, "USD", ["video"], true);
  assert.deepEqual(p.eventos().map(e => [e[0], e[1].value, e[1].items.map(i => i.item_id)]),
    [["begin_checkout", 74, ["code-framework", "pack-marketing", "pack-video"]], ["begin_checkout", 15, ["pack-video"]]]);
});

test("GA: agendar cuenta en consultoría y no en el post-compra", () => {
  const a = abrir("https://www.gabiuccello.com/consultoria.html"); a.click("https://calendar.app.google/x");
  assert.equal(a.eventos()[0][0], "agendar");
  const b = abrir("https://www.gabiuccello.com/framework/gracias.html"); b.click("https://calendar.app.google/x");
  assert.equal(b.eventos().length, 0);
});

test("GA: todas las páginas cargan ga.js", () => {
  const faltan = fs.readdirSync(RAIZ, { recursive: true }).map(String)
    .filter(f => f.endsWith(".html") && !f.includes("node_modules") && !path.basename(f).startsWith("google"))
    .filter(f => !fs.readFileSync(path.join(RAIZ, f), "utf8").includes('src="/ga.js"'));
  assert.deepEqual(faltan, []);
});

test("GA: el kit sigue en el grupo framework y la página de links tiene el suyo", () => {
  const grupo = r => abrir("https://www.gabiuccello.com" + r).config().content_group;
  assert.equal(grupo("/kit-construi-con-ia/"), "framework");
  assert.equal(grupo("/framework/gracias.html"), "framework");
  assert.equal(grupo("/en/kit/"), "framework");
  assert.equal(grupo("/framework/thanks.html"), "framework");
  assert.equal(grupo("/links/"), "links");
  assert.equal(grupo("/"), "home");
});

test("Links: /ig, /li y /yt llevan a /links/ con el origen de cada red", () => {
  const { redirects } = JSON.parse(fs.readFileSync(path.join(RAIZ, "vercel.json"), "utf8"));
  for (const [corto, red] of [["/ig", "instagram"], ["/li", "linkedin"], ["/yt", "youtube"]]) {
    const d = new URL(redirects.find(r => r.source === corto).destination, "https://www.gabiuccello.com");
    assert.equal(d.pathname, "/links/");
    assert.equal(d.searchParams.get("utm_source"), red);
  }
});
