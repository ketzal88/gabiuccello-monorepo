// Registro de compras. Producción: Firestore del proyecto Firebase del libro de los 7 pasos (colección cf_compras,
// Admin SDK; las reglas del cliente no la abren). Alternativa: Supabase (PostgREST por fetch, SQL en db/cf_compras.sql).
// Memoria para tests. Idempotente por id de pago: id = "stripe:<session_id>" o "mp:<payment_id>".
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
  async desde(iso) { return [...memoria.values()].filter(r => r.creado_en >= iso).map(r => structuredClone(r)); },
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
    async desde(iso) {
      return ok(await fetch(`${base}?creado_en=gte.${encodeURIComponent(iso)}&select=*`, { headers: h() }), "desde");
    },
  };
}

let _db;
async function firestoreDb() {
  if (_db) return _db;
  const { initializeApp, getApps, cert } = await import("firebase-admin/app");
  const { getFirestore } = await import("firebase-admin/firestore");
  const f = cfg().store.firebase;
  if (!f.projectId || !f.clientEmail || !f.privateKey) throw new Error("store: faltan FIREBASE_PROJECT_ID / FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY");
  const app = getApps().find(a => a.name === "cf") || initializeApp({
    credential: cert({ projectId: f.projectId, clientEmail: f.clientEmail, privateKey: f.privateKey.replace(/\\n/g, "\n") }),
  }, "cf");
  _db = getFirestore(app);
  return _db;
}

function firestore() {
  const doc = async id => (await firestoreDb()).collection(cfg().store.coleccion).doc(id);
  return {
    async get(id) {
      const s = await (await doc(id)).get();
      return s.exists ? s.data() : null;
    },
    async insertIfAbsent(rec) {
      const ref = await doc(rec.id);
      const ahora = new Date().toISOString();
      try {
        await ref.create({ creado_en: ahora, actualizado_en: ahora, ...rec });
      } catch (e) {
        if (e?.code === 6 || /already exists/i.test(String(e?.message))) return { creado: false, rec: (await ref.get()).data() };
        throw e;
      }
      return { creado: true, rec: (await ref.get()).data() };
    },
    async patch(id, campos) {
      const ref = await doc(id);
      await ref.update({ ...campos, actualizado_en: new Date().toISOString() }); // un campo objeto (mails) se reemplaza entero, igual que en Supabase
      return (await ref.get()).data();
    },
    async desde(iso) {
      const s = await (await firestoreDb()).collection(cfg().store.coleccion).where("creado_en", ">=", iso).get();
      return s.docs.map(d => d.data());
    },
  };
}

export function store() {
  const tipo = cfg().store.tipo;
  if (tipo === "memory") return storeMemoria;
  return tipo === "firestore" ? firestore() : supabase();
}
