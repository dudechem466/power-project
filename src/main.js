/* ---------- POWERPLAY · app entry ----------
   Wires the DOM to state: renders each view, handles taps, persists progress. */

import './styles.css';
import {
  START_W, TARGET_W, PAR_DAY28, TOTAL, WEEK_NAME, WEEK_RPE,
} from './data.js';
import {
  STATE, load, todayISO, fmtDate, daysBetween,
  currentDayNum, sessionFor, weekFor,
  exList, exId, dayProgress, dayPct,
  latestWeight, weeklyRate, parWeight, adaptive,
} from './state.js';
import { dbSet } from './storage.js';

const $ = (s) => document.querySelector(s);

/** Which day the Today view is showing (null = the real current day). */
let viewDay = null;

/* ---------- RENDER: TODAY ---------- */
function exRow(dn, wk, bi, ei, e, p) {
  const id = exId(bi, ei), done = !!p[id];
  return `<div class="ex ${done ? 'done' : ''}" data-day="${dn}" data-ex="${id}">
    <div class="box" data-act="toggle"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5"><path d="M5 13l4 4L19 7"/></svg></div>
    <div class="ex-body">
      <div class="ex-tap" data-act="toggle">
        <div class="ex-name">${e.n}</div>
        ${e.note ? `<div class="ex-note">${e.note}</div>` : ''}
      </div>
      <button class="howbtn" data-act="how">HOW TO <span class="cv">▾</span></button>
      <div class="howdrawer">
        <div class="hr"><span class="hk">DO IT</span><span class="hv">${e.how || '—'}</span></div>
        <div class="hr"><span class="hk">GEAR</span><span class="hv">${e.equip || 'None'}</span></div>
      </div>
    </div>
    <div class="ex-scheme" data-act="toggle">${e.sc[wk]}</div>
  </div>`;
}

function renderToday() {
  const dn = viewDay || currentDayNum();
  const sess = sessionFor(dn), wk = weekFor(dn), p = dayProgress(dn), ad = adaptive();
  const list = exList(sess);
  const done = list.filter((x) => p[exId(x.bi, x.ei)]).length, total = list.length;
  const pct = total ? Math.round(done / total * 100) : 0;
  const rest = sess.tag === 'RECOVERY';
  const viewing = viewDay && viewDay !== currentDayNum();
  let html = '';
  if (viewing) html += `<button class="backbtn" id="backToday">‹ BACK TO TODAY (DAY ${currentDayNum()})</button>`;
  html += `<div class="scoreboard">
    <div class="sb-top"><span class="sb-week">${WEEK_NAME[wk]} · ${WEEK_RPE[wk]}</span><span class="sb-tag ${rest ? 'rest' : ''}">${sess.tag}</span></div>
    <div class="sb-day">DAY ${String(dn).padStart(2, '0')} / 28 — ${sess.day}</div>
    <div class="sb-title">${sess.title}</div>
    <div class="sb-focus">${sess.focus}</div>
    <div class="progress-row">
      <div class="ring" style="--p:${pct}"><i>${pct}%</i></div>
      <div class="prog-meta"><div class="pm-main">${done} / ${total} CLEARED</div>
      <div class="pm-sub">${pct === 100 ? 'Session done. That\'s how it\'s built.' : 'Tap a line to mark it done · tap HOW TO for instructions'}</div></div>
    </div>`;
  if (!viewing) html += `<div class="adapt ${ad.cls}"><span class="ico">${ad.ico}</span><span class="txt">${ad.html}</span></div>`;
  html += `</div>`;
  sess.blocks.forEach((blk, bi) => {
    html += `<div class="card" style="padding-top:6px"><div class="block-label">${blk[0]}</div>`;
    blk[1].forEach((e, ei) => { html += exRow(dn, wk, bi, ei, e, p); });
    if (!viewing && ad.extra && bi === sess.blocks.length - 1) {
      const id = 'adapt_extra', isDone = !!p[id];
      html += `<div class="ex ${isDone ? 'done' : ''}" data-day="${dn}" data-ex="${id}" style="border-top:1px dashed var(--line-strong)">
        <div class="box" data-act="toggle"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5"><path d="M5 13l4 4L19 7"/></svg></div>
        <div class="ex-body"><div class="ex-tap" data-act="toggle"><div class="ex-name" style="color:var(--ball)">⚑ Adaptive: ${ad.extra}</div>
        <div class="ex-note">Added because your weight stalled. Earn the loss back.</div></div>
        <button class="howbtn" data-act="how">HOW TO <span class="cv">▾</span></button>
        <div class="howdrawer"><div class="hr"><span class="hk">DO IT</span><span class="hv">Keep your heart rate easy and steady — a comfortable bike, jog, or brisk walk where you could still hold a conversation. This burns fat without adding training stress.</span></div><div class="hr"><span class="hk">GEAR</span><span class="hv">None (bike or open ground)</span></div></div></div>
        <div class="ex-scheme" data-act="toggle" style="color:var(--ball)">+12min</div></div>`;
    }
    html += `</div>`;
  });
  $('#todayHost').innerHTML = html;
  if (viewing) $('#backToday').onclick = () => { viewDay = null; renderToday(); };
  document.querySelectorAll('#todayHost .ex').forEach((el) => {
    el.querySelectorAll('[data-act="toggle"]').forEach((t) => {
      t.onclick = async () => {
        const d = +el.dataset.day, id = el.dataset.ex;
        if (!STATE.progress[d]) STATE.progress[d] = {};
        STATE.progress[d][id] = !STATE.progress[d][id];
        await dbSet('pp_progress', STATE.progress);
        el.classList.toggle('done', !!STATE.progress[d][id]);
        updateRing(d);
        refreshChips();
        if (dayPct(d).pct === 100) toast('SESSION CLEARED ✓');
      };
    });
    const hb = el.querySelector('[data-act="how"]');
    if (hb) hb.onclick = (ev) => { ev.stopPropagation(); el.classList.toggle('show-how'); };
  });
}

function updateRing(dn) {
  const pr = dayPct(dn);
  const ring = document.querySelector('#todayHost .ring');
  if (ring) { ring.style.setProperty('--p', pr.pct); ring.querySelector('i').textContent = pr.pct + '%'; }
  const pm = document.querySelector('#todayHost .pm-main');
  if (pm) pm.textContent = `${pr.done} / ${pr.total} CLEARED`;
  const sub = document.querySelector('#todayHost .pm-sub');
  if (sub && pr.pct === 100) sub.textContent = 'Session done. That\'s how it\'s built.';
}

/* ---------- RENDER: WEIGHT CARD ---------- */
function renderWeightCard() {
  const w = latestWeight();
  $('#wNow').innerHTML = (w !== null ? w.toFixed(1) : '—') + '<span>kg</span>';
  if (w !== null) {
    const d = w - START_W;
    $('#wDelta').className = (d <= 0 ? 'down' : 'up');
    $('#wDelta').textContent = (d <= 0 ? '▼ ' : '▲ ') + Math.abs(d).toFixed(1) + 'kg';
    const prog = Math.max(0, Math.min(100, (START_W - w) / (START_W - TARGET_W) * 100));
    $('#wBar').style.width = prog + '%';
  } else {
    $('#wDelta').textContent = '—';
    $('#wBar').style.width = '0%';
  }
}

/* ---------- RENDER: WORM CHART ---------- */
function renderWorm() {
  const svg = $('#wormSvg');
  const W = svg.clientWidth || 480, H = 160, padL = 8, padR = 8, padT = 14, padB = 22;
  const yMin = TARGET_W - 1, yMax = START_W + 1;
  const X = (i) => padL + (W - padL - padR) * (i / (TOTAL - 1));
  const Y = (v) => padT + (H - padT - padB) * (1 - ((v - yMin) / (yMax - yMin)));
  let s = '';
  for (let g = 0; g <= 4; g++) {
    const v = yMin + (yMax - yMin) * g / 4, y = Y(v);
    s += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(244,241,231,.05)"/>`;
    s += `<text x="${padL}" y="${y - 3}" fill="#5e6572" font-size="8" font-family="JetBrains Mono">${v.toFixed(0)}</text>`;
  }
  const gy = Y(TARGET_W);
  s += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#5e6572" stroke-dasharray="2 4"/>`;
  s += `<text x="${W - padR}" y="${gy - 4}" text-anchor="end" fill="#9aa0ab" font-size="8.5" font-family="JetBrains Mono">GOAL 85.5</text>`;
  let parPath = `M ${X(0)} ${Y(parWeight(1))}`;
  for (let i = 1; i < TOTAL; i++) parPath += ` L ${X(i)} ${Y(parWeight(i + 1))}`;
  s += `<path d="${parPath}" fill="none" stroke="#D6A95C" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/>`;
  const pts = [{ d: STATE.start, w: START_W }].concat(STATE.weights);
  const mapped = pts.map((p) => {
    const di = Math.min(TOTAL - 1, Math.max(0, daysBetween(STATE.start, p.d)));
    return { x: X(di), y: Y(p.w), w: p.w };
  });
  const byX = {};
  mapped.forEach((m) => { byX[m.x] = m; });
  const arr = Object.values(byX).sort((a, b) => a.x - b.x);
  if (arr.length) {
    let wp = `M ${arr[0].x} ${arr[0].y}`;
    for (let i = 1; i < arr.length; i++) wp += ` L ${arr[i].x} ${arr[i].y}`;
    s += `<path d="${wp}" fill="none" stroke="#E5392B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>`;
    arr.forEach((m, i) => {
      const last = i === arr.length - 1;
      s += `<circle cx="${m.x}" cy="${m.y}" r="${last ? 4 : 2.6}" fill="${last ? '#E5392B' : '#15181E'}" stroke="#E5392B" stroke-width="2"/>`;
      if (last) s += `<text x="${Math.min(m.x, W - padR - 26)}" y="${m.y - 9}" fill="#E5392B" font-size="10" font-weight="700" font-family="JetBrains Mono">${m.w.toFixed(1)}</text>`;
    });
  }
  svg.innerHTML = `<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` + s;
}

/* ---------- RENDER: PLAN ---------- */
function renderPlan() {
  const cur = currentDayNum();
  let html = '';
  for (let wk = 1; wk <= 4; wk++) {
    html += `<div class="weekblock"><div class="weektitle"><span class="wn">${WEEK_NAME[wk]}</span><span class="wp">${WEEK_RPE[wk]}</span><span class="wbar"></span></div>`;
    for (let i = 0; i < 7; i++) {
      const dn = (wk - 1) * 7 + i + 1, sess = sessionFor(dn), pr = dayPct(dn);
      const isToday = dn === cur, isComplete = pr.pct === 100;
      const chk = pr.pct === 100 ? '<span class="pchk full">DONE ✓</span>' : pr.done > 0 ? `<span class="pchk part">${pr.pct}%</span>` : '<span class="pchk none">—</span>';
      html += `<div class="pday ${isToday ? 'today' : ''} ${isComplete ? 'complete' : ''}" data-day="${dn}">
        <div class="num">${String(dn).padStart(2, '0')}</div>
        <div class="pinfo"><div class="pt">${sess.title}</div><div class="pf">${sess.day} · ${sess.tag}</div></div>
        <span class="mintag ${sess.min}">${sess.tag.slice(0, 4)}</span>${chk}</div>`;
    }
    html += `</div>`;
  }
  $('#planHost').innerHTML = html;
  document.querySelectorAll('.pday').forEach((el) => {
    el.onclick = () => {
      viewDay = +el.dataset.day;
      renderToday();
      switchView('today');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
}

/* ---------- RENDER: PROGRESS ---------- */
function renderProgress() {
  renderWorm();
  let cleared = 0, reps = 0;
  for (let d = 1; d <= TOTAL; d++) {
    const v = Object.values(dayProgress(d)).filter(Boolean).length;
    reps += v;
    if (dayPct(d).pct === 100) cleared++;
  }
  $('#stDone').innerHTML = cleared + '<small>/28</small>';
  $('#stReps').textContent = reps;
  const w = latestWeight();
  const lost = w !== null ? Math.max(0, START_W - w) : 0;
  $('#stLost').innerHTML = lost.toFixed(1) + '<small>kg</small>';
  let streak = 0;
  for (let d = currentDayNum(); d >= 1; d--) { if (dayPct(d).pct >= 50) streak++; else break; }
  $('#stStreak').textContent = streak;
  const ad = adaptive(), rate = weeklyRate();
  let cl = ad.html.replace(/<\/?b>/g, '');
  if (rate !== null) {
    const proj = latestWeight() + rate * ((TOTAL - currentDayNum()) / 7);
    cl += ` &nbsp;·&nbsp; At this rate you project to <b style="color:var(--chalk)">${proj.toFixed(1)}kg by Day 28</b> (par ${PAR_DAY28}).`;
  }
  $('#coachLine').innerHTML = cl;
}

/* ---------- CHIPS / NAV / TOAST ---------- */
function refreshChips() {
  const dn = currentDayNum();
  $('#chipDay').textContent = 'DAY ' + dn + ' / 28';
  $('#chipDate').textContent = fmtDate(todayISO());
}

function switchView(v) {
  document.querySelectorAll('.view').forEach((x) => x.classList.remove('on'));
  $('#v-' + v).classList.add('on');
  document.querySelectorAll('.nav button').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'plan') renderPlan();
  if (v === 'prog') renderProgress();
  if (v === 'today') { renderToday(); renderWeightCard(); }
}

document.querySelectorAll('.nav button').forEach((b) => {
  b.onclick = () => {
    if (b.dataset.v === 'today') viewDay = null;
    switchView(b.dataset.v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
});

let toastT;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- WEIGHT LOGGING ---------- */
$('#wLog').onclick = async () => {
  const f = $('#wField'), v = parseFloat(f.value);
  if (isNaN(v) || v < 40 || v > 200) { toast('ENTER A VALID WEIGHT'); return; }
  const today = todayISO(), ex = STATE.weights.find((x) => x.d === today);
  if (ex) ex.w = v; else STATE.weights.push({ d: today, w: v });
  STATE.weights.sort((a, b) => (a.d < b.d ? -1 : 1));
  await dbSet('pp_weights', STATE.weights);
  f.value = '';
  renderWeightCard();
  renderToday();
  toast('LOGGED ' + v.toFixed(1) + 'KG');
};
$('#wField').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#wLog').click(); });

$('#resetBtn').onclick = async () => {
  STATE.start = todayISO();
  await dbSet('pp_start', STATE.start);
  viewDay = null;
  refreshChips();
  renderToday();
  renderWeightCard();
  toast('PROGRAM RESET · DAY 1 = TODAY');
};

/* ---------- INIT ---------- */
(async function init() {
  await load();
  refreshChips();
  renderToday();
  renderWeightCard();
  window.addEventListener('resize', () => {
    if ($('#v-prog').classList.contains('on')) renderWorm();
  });
})();
