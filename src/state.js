/* ---------- STATE + DERIVED COMPUTATIONS ----------
   Single source of truth plus the pure helpers that read off it: dates, the
   weekly session rotation, per-day progress, weight rate and the adaptive coach. */

import { dbGet, dbSet } from './storage.js';
import { SESSIONS, START_W, PAR_DAY28, TOTAL } from './data.js';

export const STATE = { start: null, weights: [], progress: {} };

/* ----- date helpers ----- */
export const todayISO = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
export function daysBetween(a, b) {
  return Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 86400000);
}
export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }).toUpperCase();
}

/* ----- program position ----- */
export function currentDayNum() {
  return Math.min(TOTAL, Math.max(1, daysBetween(STATE.start, todayISO()) + 1));
}
export function sessionFor(dn) { return SESSIONS[(dn - 1) % 7]; }
export function weekFor(dn) { return Math.floor((dn - 1) / 7) + 1; }

/* ----- persistence ----- */
export async function load() {
  STATE.start = await dbGet('pp_start', null);
  STATE.weights = await dbGet('pp_weights', []);
  STATE.progress = await dbGet('pp_progress', {});
  if (!STATE.start) {
    STATE.start = todayISO();
    await dbSet('pp_start', STATE.start);
  }
}

/* ----- progress helpers ----- */
export function exList(s) {
  const o = [];
  s.blocks.forEach((b, bi) => b[1].forEach((e, ei) => o.push({ bi, ei, e })));
  return o;
}
export function exId(bi, ei) { return bi + '_' + ei; }
export function dayProgress(dn) { return STATE.progress[dn] || {}; }
export function dayPct(dn) {
  const s = sessionFor(dn), total = exList(s).length, p = dayProgress(dn);
  const done = Object.values(p).filter(Boolean).length;
  return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
}

/* ----- weight + adaptive coaching ----- */
export function latestWeight() {
  return STATE.weights.length ? STATE.weights[STATE.weights.length - 1].w : null;
}
export function weeklyRate() {
  if (STATE.weights.length < 2) return null;
  const f = STATE.weights[0], l = STATE.weights[STATE.weights.length - 1];
  const days = Math.max(1, daysBetween(f.d, l.d));
  return (l.w - f.w) / days * 7;
}
export function parWeight(dn) {
  return +(START_W + (PAR_DAY28 - START_W) * ((dn - 1) / (TOTAL - 1))).toFixed(2);
}
export function adaptive() {
  const rate = weeklyRate(), w = latestWeight(), dn = currentDayNum();
  if (w === null) return { cls: 'ontrack', ico: '◷', html: '<b>Log your weight</b> below daily. Once I see two readings I tune the conditioning to your actual rate of loss.', extra: null };
  if (rate === null) return { cls: 'ontrack', ico: '◷', html: 'First weight banked. Log again tomorrow so I can read your trend and adapt.', extra: null };
  const par = parWeight(dn);
  if (rate > 0.3) return { cls: 'behind', ico: '▲', html: '<b>Weight trending up.</b> Could be water or food timing — re-check fasted tomorrow. If it\'s real, tighten food and don\'t skip finishers.', extra: '12 min easy Zone-2 cardio' };
  if (rate > -0.3) return { cls: 'behind', ico: '⚑', html: '<b>Plateau.</b> Loss has stalled — I\'ve added an adaptive finisher today and you tighten the diet. We don\'t coast.', extra: '12 min easy Zone-2 cardio' };
  if (rate < -1.5) return { cls: 'ontrack', ico: '⚠', html: '<b>Dropping fast.</b> Protect the muscle: hammer protein, keep strength loads heavy, skip extra cardio today. Fat is the goal, not the scale crashing.', extra: null };
  const ahead = w <= par;
  return { cls: 'ontrack', ico: '✓', html: `<b>On the chase${ahead ? ' — ahead of par' : ''}.</b> Losing ${Math.abs(rate).toFixed(1)}kg/week, almost all fat. Execute as written. This is exactly the pace.`, extra: null };
}
