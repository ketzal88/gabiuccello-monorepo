// Registro de compras. Supabase (PostgREST por fetch, sin SDK) en producción; memoria para tests.
// Idempotente por id de pago: id = "stripe:<session_id>" o "mp:<payment_id>". SQL en db/cf_compras.sql.
import { cfg } from "./config.js";

const memoria = new Map();
export function _resetMemoria() { memoria.clear(); }

const storeMemoria = {
  async get(id) { const r = memoria.get(id); return r ? structuredClone(r) : null; },
  async insertIfAbsent(rec) {
    if (memoria.has(rec.id)) return { creado: false, rec: structuredClone(memoria.get(rec.id)) };
    memoria.set(rec.id, structuredClone(rec));
    return { creado: true, rec: structuredClone(rec) };
  },
  async patch(id, campos) {
    const r = { ...memoria.get(id), ...campos, actualizado_en: new Date().toISOString() };
    memoria.set(id, r);
    return structuredClone(r);
  },
};

function supabase() {
  const { url, key, tabla } = cfg().store;
  if (!url || !key) throw new Error("store: faltan SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY");
  const base = `${url}/rest/v1/${tabla}`;
  const h = (extra = {}) => ({ apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...extra });
  const ok = async (r, que) => {
    if (!r.ok) throw new Error(`store ${que}: ${r.status}`);
    return r.json();
  };
  return {
    async get(id) {
      const rows = await ok(await fetch(`${base}?id=eq.${encodeURIComponent(id)}&select=*`, { headers: h() }), "get");
      return rows[0] || null;
    },
    async insertIfAbsent(rec) {
      const rows = await ok(await fetch(`${base}?on_conflict=id`, {
        method: "POST",
        headers: h({ Prefer: "return=representation,resolution=ignore-duplicates" }),
        body: JSON.stringify(rec),
      }), "insert");
      if (rows.length) return { creado: true, rec: rows[0] };
      return { creado: false, rec: await this.get(rec.id) };
    },
    async patch(id, campos) {
      const rows = await ok(await fetch(`${base}?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: h({ Prefer: "return=representation" }),
        body: JSON.stringify({ ...campos, actualizado_en: new Date().toISOString() }),
      }), "patch");
      return rows[0];
    },
  };
}

export function store() {
  return cfg().store.tipo === "memory" ? storeMemoria : supabase();
}
