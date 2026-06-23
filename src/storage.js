/* ---------- STORAGE ----------
   Robust persistence: prefers the Claude artifact bridge (window.storage) when
   present, falls back to localStorage on a hosted site, and finally to an
   in-memory map so the app never throws in a sandboxed/blocked context. */

const WS = (typeof window !== 'undefined' && window.storage && window.storage.get) ? window.storage : null;

let LS = null;
try {
  const t = '__pp_test__';
  window.localStorage.setItem(t, 'ok');
  LS = (window.localStorage.getItem(t) === 'ok') ? window.localStorage : null;
  window.localStorage.removeItem(t);
} catch {
  LS = null;
}

const mem = {};

export async function dbGet(key, fallback) {
  if (WS) {
    try { const r = await WS.get(key, false); if (r) return JSON.parse(r.value); } catch { /* ignore */ }
  }
  if (LS) {
    try { const v = LS.getItem(key); if (v != null) return JSON.parse(v); } catch { /* ignore */ }
  }
  return (key in mem) ? mem[key] : fallback;
}

export async function dbSet(key, value) {
  const s = JSON.stringify(value);
  mem[key] = value;
  let ok = false;
  if (WS) {
    try { await WS.set(key, s, false); ok = true; } catch { /* ignore */ }
  }
  if (LS) {
    try { LS.setItem(key, s); ok = true; } catch { /* ignore */ }
  }
  return ok;
}
