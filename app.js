'use strict';
const SB_URL = 'https://ticqsmbymrfkzlfioist.supabase.co';
const SB_KEY = 'sb_publishable_AYHystybVsm9H6bpbNmQww_llQkGGzj';
const PRICE_CIG = 1, PRICE_JOINT = 3;

/* ---------- utilità ---------- */
const $app = document.getElementById('app');
const $sheet = document.getElementById('sheet-root');
const DOW = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const toD = (s) => new Date(s + 'T00:00:00Z');
const fromD = (d) => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = toD(s); d.setUTCDate(d.getUTCDate() + n); return fromD(d); };
const diffDays = (a, b) => Math.round((toD(a) - toD(b)) / 86400000);
const ym = (s) => s.slice(0, 7);
const daysInMonth = (m) => { const [y, mo] = m.split('-').map(Number); return new Date(Date.UTC(y, mo, 0)).getUTCDate(); };
const addMonths = (m, n) => { const [y, mo] = m.split('-').map(Number); const d = new Date(Date.UTC(y, mo - 1 + n, 1)); return fromD(d).slice(0, 7); };
const dow = (s) => DOW[toD(s).getUTCDay()];
const dayNum = (s) => Number(s.slice(8, 10));
const monthName = (m) => MONTHS[Number(m.slice(5, 7)) - 1];
const fmtLong = (s) => `${cap(dow(s))} ${dayNum(s)} ${monthName(s)}`;
const fmtShort = (s) => `${dayNum(s)} ${monthName(s)}`;
const fmtMonth = (m) => `${cap(monthName(m))} ${m.slice(0, 4)}`;
const euro = (n) => `${n} €`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const cost = (e) => (e ? e.c * PRICE_CIG + e.j * PRICE_JOINT : 0);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const what = (e) => {
  if (!e) return 'non dichiarato';
  if (!e.c && !e.j) return 'pulito';
  const parts = [];
  if (e.c) parts.push(plural(e.c, 'sizza', 'sizze'));
  if (e.j) parts.push(plural(e.j, 'canna', 'canne'));
  return parts.join(' + ');
};
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600);
}

/* ---------- icone ---------- */
const svg = (inner, color, size = 24, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" color="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const P_LUNG = '<path d="M12 3v8M12 11l-3 2M12 11l3 2"/><path d="M9 7C6 7 4 11 4 16c0 3 2 4 4 4 1.5 0 2-1 2-3v-7c0-2-.3-3-1-3z"/><path d="M15 7c3 0 5 4 5 9 0 3-2 4-4 4-1.5 0-2-1-2-3v-7c0-2 .3-3 1-3z"/>';
const P_CIG = '<rect x="2" y="13" width="14" height="4" rx="1"/><rect x="16" y="13" width="6" height="4" rx="1"/><path d="M18 10c0-2 2-2 2-4M15 10c0-2 2-2 2-4"/>';
const P_LEAF = '<path fill="currentColor" stroke="none" d="M12 17.5Q15.8 9.5 12 1.5Q8.2 9.5 12 17.5ZM12 17.5Q11.6 9.3 5.2 4Q5.6 12.2 12 17.5ZM12 17.5Q18.4 12.2 18.8 4Q12.4 9.3 12 17.5ZM12 17.5Q8.5 11.8 2 10Q5.5 15.8 12 17.5ZM12 17.5Q18.5 15.8 22 10Q15.5 11.8 12 17.5ZM12 17.5Q8.5 15.1 4.5 16.5Q8.0 18.9 12 17.5ZM12 17.5Q16.0 18.9 19.5 16.5Q15.5 15.1 12 17.5Z"/><path d="M12 17.5V22"/>';
const P_HOME = '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>';
const P_CAL = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>';
const P_EUR = '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3.5 3.5 0 1 0 0 5M7.5 11h6M7.5 13h6"/>';
const P_MAIL = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>';
const P_CHECK = '<path d="M5 12l5 5 9-10"/>';
const P_LOCK = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
const iLung = (c = '#fff', s = 24, w = 2) => svg(P_LUNG, c, s, w);
const iCig = (c = '#fff', s = 24, w = 2) => svg(P_CIG, c, s, w);
const iLeaf = (c = '#3A2500', s = 24, w = 2) => svg(P_LEAF, c, s, w);

/* ---------- stato ---------- */
const S = {
  token: localStorage.getItem('ns_token'),
  me: localStorage.getItem('ns_me'),
  data: null,
  view: 'loading',
  params: {},
  calMonth: null,
  contiMonth: null,
  sheetOpen: false,
  busy: false,
};

async function rpc(name, args = {}) {
  let r;
  try {
    r = await fetch(`${SB_URL}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
  } catch {
    throw new Error('Niente connessione. Riprova tra poco.');
  }
  const txt = await r.text();
  let d = null;
  try { d = txt ? JSON.parse(txt) : null; } catch { d = txt; }
  if (!r.ok) {
    const m = (d && d.message) || 'Qualcosa è andato storto';
    if (m === 'NO_SESSION') { logout(true); throw new Error('Sessione scaduta, rientra'); }
    throw new Error(m);
  }
  return d;
}

function saveSession(s) {
  S.token = s.token; S.me = s.player;
  localStorage.setItem('ns_token', s.token);
  localStorage.setItem('ns_me', s.player);
}
function logout(silent) {
  if (S.token && !silent) rpc('logout_player', { p_token: S.token }).catch(() => {});
  localStorage.removeItem('ns_token'); localStorage.removeItem('ns_me');
  S.token = null; S.me = null; S.data = null; S.sheetOpen = false; $sheet.innerHTML = '';
  showLogin().catch((e) => toast(e.message));
}

async function refresh() {
  if (!S.token) return;
  const d = await rpc('get_state', { p_token: S.token });
  setData(d);
}
function setData(d) {
  S.data = d;
  S.me = d.me;
  if (!S.calMonth) S.calMonth = ym(d.today);
  if (!S.contiMonth) S.contiMonth = ym(d.today);
}

/* ---------- logica di gioco ---------- */
function player(id) { return S.data.players.find((p) => p.id === id); }
function otherId(id = S.me) { return id === 'gio' ? 'alex' : 'gio'; }
function nameOf(id) { return player(id)?.name ?? (id === 'gio' ? 'Gio' : 'Alex'); }
function dmap(id, override) {
  const m = {};
  for (const x of S.data.days) if (x.p === id) m[x.d] = { c: x.c, j: x.j };
  if (override) Object.assign(m, override);
  return m;
}
function info(id, override) {
  const p = player(id);
  const today = S.data.today;
  const m = dmap(id, override);
  const res = { id, claimed: !!p?.claimed, start: p?.start || null, m, streak: 0, record: 0, last: null, pending: [], backlog: [], streakStart: null };
  if (!res.start) return res;
  let run = 0, d = res.start;
  while (d <= today && m[d]) {
    const e = m[d];
    if (!e.c && !e.j) { run++; if (run > res.record) res.record = run; } else run = 0;
    res.last = d; d = addDays(d, 1);
  }
  res.streak = run;
  res.streakStart = run ? addDays(res.last, -(run - 1)) : null;
  for (let x = d; x <= today; x = addDays(x, 1)) res.pending.push(x);
  res.backlog = res.pending.filter((x) => x < today);
  return res;
}
function status(id, day, I) {
  I = I || info(id);
  if (!I.start || day < I.start) return day > S.data.today ? 'future' : 'before';
  if (day > S.data.today) return 'future';
  const e = I.m[day];
  if (!e) return 'pending';
  if (!e.c && !e.j) return 'clean';
  if (e.c && e.j) return 'mixed';
  return e.c ? 'cig' : 'joint';
}
function monthStats(id, month) {
  const m = dmap(id);
  let clean = 0, relapses = 0, c = 0, j = 0;
  for (const [d, e] of Object.entries(m)) {
    if (ym(d) !== month) continue;
    if (!e.c && !e.j) clean++; else relapses++;
    c += e.c; j += e.j;
  }
  return { clean, relapses, c, j, cost: c * PRICE_CIG + j * PRICE_JOINT };
}
function net(month) {
  // positivo = io devo all'altro
  return monthStats(S.me, month).cost - monthStats(otherId(), month).cost;
}
function netLabel(month, pov = S.me) {
  const n = monthStats(pov, month).cost - monthStats(otherId(pov), month).cost;
  const o = nameOf(otherId(pov));
  if (n > 0) return { text: `Devi ${euro(n)} a ${o}`, cls: 'owe', n };
  if (n < 0) return { text: `${o} ti deve ${euro(-n)}`, cls: '', n };
  return { text: 'Siete pari', cls: 'even', n };
}
function phaseIndex(n) { return Math.max(0, window.PHASES.findIndex((p) => n <= p.max)); }
const fill = (t) => t.replaceAll('{altro}', nameOf(otherId()));

/* ---------- navigazione ---------- */
function go(view, params = {}) {
  S.view = view; S.params = params;
  render();
  window.scrollTo(0, 0);
}
function render() {
  const fn = VIEWS[S.view] || VIEWS.home;
  $app.innerHTML = fn();
  bind();
  renderSheet();
}
function nav(active) {
  const b = (v, p, label) => `<button type="button" data-go="${v}" class="${active === v ? 'on' : ''}">${svg(p, active === v ? '#0E7C6B' : '#55655F', 22, 1.8)}<span>${label}</span></button>`;
  return `<nav class="tabs">${b('home', P_HOME, 'Home')}${b('calendar', P_CAL, 'Calendario')}${b('conti', P_EUR, 'Conti')}</nav>`;
}
function bind() {
  $app.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => go(el.dataset.go)));
  const h = HANDLERS[S.view];
  if (h) h();
}
async function act(fn, btn) {
  if (S.busy) return;
  S.busy = true;
  if (btn) btn.disabled = true;
  try { await fn(); } catch (e) { toast(e.message); if (btn) btn.disabled = false; }
  finally { S.busy = false; }
}

/* ---------- anello habit tracker ---------- */
function ring(month) {
  const N = daysInMonth(month), cx = 180, cy = 180, seg = 360 / N, gap = 1.4;
  const rings = [{ id: 'gio', r0: 124, r1: 152, s: 0.5 }, { id: 'alex', r0: 92, r1: 120, s: 0.42 }];
  const pt = (r, a) => { const t = (a * Math.PI) / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
  const arc = (r0, r1, a0, a1, fillc, extra = '') => {
    const [x1, y1] = pt(r1, a0), [x2, y2] = pt(r1, a1), [x3, y3] = pt(r0, a1), [x4, y4] = pt(r0, a0);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r1} ${r1} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}A${r0} ${r0} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}Z" fill="${fillc}"${extra}/>`;
  };
  const icon = (paths, color, r, a, s) => {
    const [x, y] = pt(r, a);
    return `<g transform="translate(${(x - 12 * s).toFixed(1)} ${(y - 12 * s).toFixed(1)}) scale(${s})" fill="none" stroke="${color}" color="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${paths}</g>`;
  };
  let out = '';
  const counts = {};
  for (const R of rings) {
    const I = info(R.id);
    counts[R.id] = 0;
    for (let i = 0; i < N; i++) {
      const day = `${month}-${String(i + 1).padStart(2, '0')}`;
      const st = status(R.id, day, I);
      const a0 = -90 + i * seg + gap / 2, a1 = -90 + (i + 1) * seg - gap / 2, am = (a0 + a1) / 2, rm = (R.r0 + R.r1) / 2;
      if (st === 'clean') { counts[R.id]++; out += arc(R.r0, R.r1, a0, a1, '#0E7C6B') + icon(P_LUNG, '#FFFFFF', rm, am, R.s); }
      else if (st === 'cig') out += arc(R.r0, R.r1, a0, a1, '#D9482B') + icon(P_CIG, '#FFFFFF', rm, am, R.s);
      else if (st === 'joint') out += arc(R.r0, R.r1, a0, a1, '#E9A23B') + icon(P_LEAF, '#3A2500', rm, am, R.s);
      else if (st === 'mixed') {
        const rmid = rm;
        out += arc(rmid, R.r1, a0, a1, '#D9482B') + arc(R.r0, rmid, a0, a1, '#E9A23B');
        out += icon(P_CIG, '#FFFFFF', (rmid + R.r1) / 2, am, R.s * 0.72) + icon(P_LEAF, '#3A2500', (R.r0 + rmid) / 2, am, R.s * 0.72);
      } else if (st === 'pending') out += arc(R.r0, R.r1, a0, a1, '#D5DCD9', ' stroke="#9AA8A3" stroke-width="1" stroke-dasharray="2 2"');
      else out += arc(R.r0, R.r1, a0, a1, '#E9EEEC');
    }
  }
  for (let i = 0; i < N; i++) {
    const day = `${month}-${String(i + 1).padStart(2, '0')}`;
    const [x, y] = pt(166, -90 + (i + 0.5) * seg);
    const isToday = day === S.data.today;
    out += `<text x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="${isToday ? 700 : 500}" fill="${isToday ? '#15211E' : '#55655F'}" font-family="Inter, sans-serif">${i + 1}</text>`;
  }
  out += `<text x="172" y="${180 - 138 + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#15211E" font-family="Inter, sans-serif">${esc(nameOf('gio'))}</text>`;
  out += `<text x="172" y="${180 - 106 + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#15211E" font-family="Inter, sans-serif">${esc(nameOf('alex'))}</text>`;
  out += `<text x="180" y="166" text-anchor="middle" font-size="12" font-weight="600" fill="#55655F" font-family="Inter, sans-serif">${monthName(month).toUpperCase()}</text>`;
  out += `<text x="180" y="196" text-anchor="middle" font-size="30" font-weight="700" fill="#15211E" font-family="Space Grotesk, sans-serif">${counts.gio} vs ${counts.alex}</text>`;
  out += `<text x="180" y="216" text-anchor="middle" font-size="12" fill="#55655F" font-family="Inter, sans-serif">giorni puliti</text>`;
  const label = `${fmtMonth(month)}: ${nameOf('gio')} ${counts.gio} giorni puliti, ${nameOf('alex')} ${counts.alex}`;
  return `<svg viewBox="0 0 360 360" role="img" aria-label="${esc(label)}">${out}</svg>`;
}
const legend = () => `<div class="legend">
  <span><span class="sw" style="background:#0E7C6B">${iLung('#fff', 13, 2.2)}</span>pulito</span>
  <span><span class="sw" style="background:#D9482B">${iCig('#fff', 13, 2.2)}</span>sizza</span>
  <span><span class="sw" style="background:#E9A23B">${iLeaf('#3A2500', 13, 2.2)}</span>canna</span>
  <span><span class="sw wide mixed">${iCig('#fff', 11, 2.4)}${iLeaf('#3A2500', 11, 2.4)}</span>sizza + canna</span>
  <span><span class="sw pend"></span>da dichiarare</span></div>`;
function swatch(e, size = 26, icon = 16) {
  if (!e) return `<span class="mv-s" style="width:${size}px;height:${size}px;border-radius:8px;background:#D5DCD9;border:1px dashed #9AA8A3;display:flex"></span>`;
  let bg = '#0E7C6B', ic = iLung('#fff', icon, 2.2);
  if (e.c && e.j) { bg = 'linear-gradient(90deg,#D9482B 50%,#E9A23B 50%)'; ic = iCig('#fff', icon * 0.7, 2.4) + iLeaf('#3A2500', icon * 0.7, 2.4); }
  else if (e.c) { bg = '#D9482B'; ic = iCig('#fff', icon, 2.2); }
  else if (e.j) { bg = '#E9A23B'; ic = iLeaf('#3A2500', icon, 2.2); }
  return `<span style="width:${size}px;height:${size}px;border-radius:8px;background:${bg};display:flex;align-items:center;justify-content:space-around;flex-shrink:0">${ic}</span>`;
}

/* ---------- schermate ---------- */
const VIEWS = {
  loading: () => `<div class="screen"><p class="spin">Carico…</p></div>`,

  login: () => {
    const st = S.params.status || [];
    const sel = S.params.sel;
    const p = st.find((x) => x.id === sel);
    return `<div class="screen">
      <div class="center" style="display:flex;flex-direction:column;gap:8px;margin-top:24px">
        <span class="avatar" style="width:72px;height:72px">${iLung('#fff', 40, 1.8)}</span>
        <h1 style="font-size:44px">Smettila.</h1>
        <p class="muted">Due amici, zero sizze, un conto aperto. Chi fuma paga, chi resiste incassa.</p>
      </div>
      <span class="eyebrow" style="margin-top:12px">Chi sei?</span>
      <div class="who">${st.map((x) => `<button type="button" data-sel="${x.id}" class="${sel === x.id ? 'sel' : ''}"><span class="avatar ${x.id === 'alex' ? 'alt' : ''}">${esc(x.name[0])}</span>${esc(x.name)}<span class="xs muted" style="font-weight:500">${x.claimed ? 'entra col PIN' : 'primo accesso'}</span></button>`).join('')}</div>
      ${p && p.claimed ? `
        <div class="field"><label for="pin">PIN a 4 cifre</label>
        <input id="pin" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="current-password"></div>
        <div class="err" id="err"></div>
        <button type="button" class="btn" id="enter">Entra</button>
        <button type="button" class="btn ghost" data-go="forgot">Ho dimenticato il PIN</button>` : ''}
      <p class="xs muted center" style="margin-top:auto;text-align:center">Il PIN serve a non far dichiarare l’altro al posto tuo. Non che lo farebbe. Forse.</p>
    </div>`;
  },

  first: () => {
    const id = S.params.sel, name = id === 'gio' ? 'Gio' : 'Alex', other = id === 'gio' ? 'Alex' : 'Gio';
    return `<div class="screen">
      <button type="button" class="back" id="back">‹ Non sono ${name}</button>
      <div class="row" style="gap:14px"><span class="avatar ${id === 'alex' ? 'alt' : ''}">${name[0]}</span>
        <div><span class="eyebrow">Primo accesso</span><h1 style="font-size:32px">Benvenuto, ${name}</h1></div></div>
      <p class="muted">Due cose e sei dentro. L’email serve solo a recuperare il PIN se te lo scordi, non a mandarti promozioni sulle cartine.</p>
      <div class="field"><label for="mail">La tua email</label><input id="mail" type="email" autocomplete="email" inputmode="email"></div>
      <div class="field"><label for="p1">Scegli un PIN di 4 cifre</label><input id="p1" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="new-password"></div>
      <div class="field"><label for="p2">Ripeti il PIN</label><input id="p2" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="new-password"></div>
      <p class="small muted">Niente 0000 e niente data di nascita: ${other} la conosce.</p>
      <div class="err" id="err"></div>
      <button type="button" class="btn" id="create" style="margin-top:auto">Crea il mio account</button>
    </div>`;
  },

  forgot: () => `<div class="screen">
      <button type="button" class="back" data-go="login">‹ Torna al login</button>
      <h1 style="font-size:32px">PIN dimenticato?</h1>
      <p class="muted">Capita anche ai migliori, figurati a voi due. Ti mandiamo una mail con un link per scegliere un PIN nuovo.</p>
      <div class="field"><label for="mail">La tua email</label><input id="mail" type="email" autocomplete="email" inputmode="email"><span class="xs muted">Quella che hai registrato al primo accesso.</span></div>
      <div class="err" id="err"></div>
      <button type="button" class="btn" id="send">${svg(P_MAIL, '#fff', 22)}<span>Mandami il link</span></button>
      <div id="sent" class="card row" style="display:none;align-items:flex-start"><span class="sw" style="background:#0E7C6B;width:36px;height:36px;border-radius:10px">${svg(P_CHECK, '#fff', 20)}</span>
        <div><b>Mail inviata</b><p class="small muted">Se l’email è quella giusta, il link arriva tra poco. Aprilo entro 30 minuti, scegli 4 cifre nuove e sei dentro. Guarda anche nello spam.</p></div></div>
      <p class="small muted" style="margin-top:auto">Il vecchio PIN non te lo possiamo rimandare: è salvato cifrato e nemmeno noi lo vediamo.</p>
    </div>`,

  newpin: () => `<div class="screen">
      <span class="eyebrow">Recupero PIN</span>
      <h1 style="font-size:32px">Scegli 4 cifre nuove</h1>
      <p class="muted">E stavolta scrivile da qualche parte che non sia il pacchetto di sizze.</p>
      <div class="field"><label for="p1">Nuovo PIN</label><input id="p1" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="new-password"></div>
      <div class="field"><label for="p2">Ripeti il PIN</label><input id="p2" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="new-password"></div>
      <div class="err" id="err"></div>
      <button type="button" class="btn" id="save" style="margin-top:auto">Salva e entra</button>
    </div>`,

  home: () => {
    const d = S.data, today = d.today, month = ym(today);
    const me = info(S.me), oth = info(otherId());
    const nl = netLabel(month);
    const card = (I) => {
      const blocked = I.backlog.length > 0;
      const sub = !I.claimed ? 'non si è ancora registrato' : blocked ? `bloccata: ${plural(I.backlog.length, 'giorno', 'giorni')} da dichiarare` : I.streak && I.streak === I.record ? 'record personale' : `record: ${plural(I.record, 'giorno', 'giorni')}`;
      return `<div class="card" style="flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:2px">
        <span class="small" style="font-weight:600;color:#55655F">Serie ${esc(nameOf(I.id))}</span>
        <span class="grot" style="font-size:28px;line-height:1.1;color:${I.streak && !blocked ? '#0E7C6B' : '#15211E'}">${plural(I.streak, 'giorno', 'giorni')}</span>
        <span class="xs muted">${sub}</span></div>`;
    };
    let action = '';
    if (me.backlog.length) {
      const first = me.backlog[0];
      const total = me.backlog.length;
      action = `<div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div><span class="eyebrow">Alto là</span>
        <p style="margin-top:4px">Non dichiari da ${plural(total, 'giorno', 'giorni')} e la tua serie è ferma. Prima di oggi racconta com’è andata, un giorno alla volta, in ordine. Il tempo non si ferma, il conto nemmeno.</p></div>
        <div class="pend-row now"><span class="num">${dayNum(first)}</span><div style="flex:1"><b>${fmtLong(first)}</b><div class="xs muted">Da dichiarare adesso</div></div></div>
        ${total > 1 ? `<p class="xs muted">Dopo: ${me.backlog.slice(1, 4).map(fmtShort).join(', ')}${total > 4 ? '…' : ''}, poi oggi.</p>` : '<p class="xs muted">Poi tocca a oggi.</p>'}
        <span style="font-weight:700;text-align:center">Il ${fmtShort(first)} hai fumato?</span>
        <button type="button" class="btn" id="b-clean" data-day="${first}">${iLung()}<span>No, il ${dayNum(first)} ero pulito</span></button>
        <button type="button" class="btn red" id="b-smoke" data-day="${first}">${iCig()}<span>Sì, il ${dayNum(first)} ho fumato</span></button>
      </div>`;
    } else if (me.pending.includes(today)) {
      action = `<span style="font-weight:700;text-align:center">Nelle ultime 24 ore hai fumato?</span>
        <button type="button" class="btn" id="b-clean" data-day="${today}">${iLung()}<span>Sono PULITO</span></button>
        <button type="button" class="btn red" id="b-smoke" data-day="${today}"><span class="row" style="gap:4px">${iCig()}${iLeaf('#fff')}</span><span class="two">Sono una MERDA!<br>CONFESSO</span></button>`;
    } else {
      const e = me.m[today];
      action = `<div class="card today-done">${swatch(e, 44, 24)}<div style="flex:1"><div class="small muted">Oggi hai dichiarato</div><b>${what(e)}${e && (e.c || e.j) ? ` · ${euro(cost(e))} a ${esc(nameOf(otherId()))}` : ''}</b></div></div>
        ${!e.c && !e.j ? `<button type="button" class="btn dark" id="b-summary">Vedi i tuoi progressi</button>` : ''}
        <button type="button" class="btn ghost" id="b-fix">Ti sei sbagliato? Correggi oggi</button>`;
    }
    const wait = !oth.claimed ? `<div class="note">${esc(nameOf(otherId()))} non si è ancora registrato. Mandagli il link di questa pagina: al primo accesso tocca il suo nome.</div>` : '';
    return `<div class="screen with-nav">
      <div class="row between"><div><div class="small muted">${fmtLong(today)}</div><h1>Ciao ${esc(nameOf(S.me))}</h1></div>
        <button type="button" class="chip ${nl.cls}" data-go="conti">${nl.text}</button></div>
      <div class="ring-wrap">${ring(month)}</div>
      ${legend()}
      <div class="row" style="align-items:stretch">${card(info('gio'))}${card(info('alex'))}</div>
      ${wait}
      ${action}
      <button type="button" class="btn ghost" id="logout" style="font-size:13px;min-height:36px">Esci da questo telefono</button>
    </div>${nav('home')}`;
  },

  checkin: () => {
    const me = info(S.me), month = ym(S.data.today), ms = monthStats(S.me, month);
    const n = me.streak, ph = phaseIndex(n), P = window.PHASES[ph];
    const nic = window.TEXTS.nicotina[ph], thc = window.TEXTS.cannabis[ph];
    const phaseCard = (badge, T) => `<div class="card" style="display:flex;flex-direction:column;gap:8px">
      <div class="row" style="gap:8px;flex-wrap:wrap">${badge}<span class="xs" style="font-weight:700;color:#55655F">Fase: ${P.label.toLowerCase()}</span></div>
      <p style="font-size:14px">${esc(fill(T.t))}</p>
      <p class="gain"><b>Già ottenuto:</b> ${esc(fill(T.b))} ${T.s ? `<span class="muted">(${esc(T.s)})</span>` : ''}</p></div>`;
    return `<div class="screen">
      <div class="center" style="display:flex;flex-direction:column;gap:6px">
        <span class="row" style="gap:6px;font-size:14px;font-weight:700;color:#0E7C6B">${svg(P_CHECK, '#0E7C6B', 18, 2.4)}CHECK-IN FATTO</span>
        <span class="hero-num">${n}</span>
        <span class="grot" style="font-size:22px">${n === 1 ? 'giorno pulito' : 'giorni puliti di fila'}</span>
        <p class="muted" style="font-size:15px">${n > 1 ? `Pulito dal ${fmtShort(me.streakStart)}. ` : ''}Un euro in meno per le vacanze di ${esc(nameOf(otherId()))}.</p>
      </div>
      <div class="grid3">
        <div class="stat"><div class="v">${ms.clean}</div><div class="l">puliti a ${monthName(month)}</div></div>
        <div class="stat"><div class="v">${me.record}</div><div class="l">record${me.record === n ? ' (è questo)' : ''}</div></div>
        <div class="stat"><div class="v">${euro(ms.cost)}</div><div class="l">persi a ${monthName(month)}</div></div>
      </div>
      ${phaseCard(`<span class="badge nic">${iCig('#A8331C', 13, 2.2)}Nicotina</span>`, nic)}
      ${phaseCard(`<span class="badge thc">${iLeaf('#8A5A00', 13, 2.2)}Cannabis</span>`, thc)}
      <p class="xs muted" style="text-align:center">Le canne le rollate col tabacco, quindi vedi tutti e due. Non è un consiglio medico: se l’umore crolla, chiama il medico o il Telefono Verde contro il Fumo dell’ISS, <a href="tel:800554088">800 554 088</a>.</p>
      <button type="button" class="btn dark" data-go="home" style="margin-top:auto">Torna alla home</button>
    </div>`;
  },

  confess: () => {
    const { day, c = 0, j = 0, from } = S.params;
    const me = info(S.me);
    const after = info(S.me, { [day]: { c, j } });
    const before = me.streak;
    const tot = c * PRICE_CIG + j * PRICE_JOINT;
    const isToday = day === S.data.today;
    const isEdit = !!me.m[day];
    const step = (k, label, sub, ic, bg, n) => `<div class="stepper"><span class="ic" style="background:${bg}">${ic}</span>
      <div class="lbl"><b>${label}</b><span class="xs muted">${sub}</span></div>
      <button type="button" data-step="${k}" data-d="-1" aria-label="Togli una">−</button><span class="n">${n}</span><button type="button" data-step="${k}" data-d="1" aria-label="Aggiungi una">+</button></div>`;
    return `<div class="screen">
      <button type="button" class="back" id="back">‹ Indietro</button>
      <div><h1 style="font-size:40px">Confessa.</h1><p class="muted">Nessuno ti giudica. ${esc(nameOf(otherId()))} sì, ma con affetto e calcolatrice.</p></div>
      <div class="small"><span class="muted">Giorno:</span> <b>${isToday ? 'oggi, ' : ''}${fmtLong(day).toLowerCase()}</b></div>
      ${step('c', 'Sizze', '1 € l’una', iCig('#fff'), '#D9482B', c)}
      ${step('j', 'Canne', '3 € l’una', iLeaf('#3A2500'), '#E9A23B', j)}
      <div class="card" style="background:#FBE6E1;display:flex;flex-direction:column;gap:6px">
        <div class="row between"><b>Serie: ${before} → ${tot ? after.streak : before}</b><b style="color:#A8331C">${euro(tot)} a ${esc(nameOf(otherId()))}</b></div>
        <p class="small">${tot ? esc(S.params.zero) : 'Segna almeno una sizza o una canna. Se eri pulito, torna indietro.'}</p>
      </div>
      ${tot ? `<div class="card" style="display:flex;flex-direction:column;gap:6px"><b>Domani è di nuovo giorno 1</b><p class="small muted">${esc(fill(S.params.motiv.replaceAll('{n}', String(before || 'tuoi'))))}</p></div>` : ''}
      ${isEdit ? `<div class="note">Stai correggendo un giorno già dichiarato: ${esc(nameOf(otherId()))} vedrà un avviso con la modifica.</div>` : ''}
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:6px">
        <button type="button" class="btn red" id="confirm" ${tot ? '' : 'disabled'}>Confermo, ho fumato</button>
        <button type="button" class="btn ghost" id="cancel">Annulla, mi sono confuso</button>
      </div>
    </div>`;
  },

  calendar: () => {
    const month = S.calMonth, today = S.data.today;
    const first = `${month}-01`, N = daysInMonth(month);
    const lead = (toD(first).getUTCDay() + 6) % 7;
    const section = (id) => {
      const I = info(id), ms = monthStats(id, month), mine = id === S.me;
      const nextPending = I.pending[0];
      let cells = ['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((x) => `<span class="dow">${x}</span>`).join('') + '<span></span>'.repeat(lead);
      for (let i = 1; i <= N; i++) {
        const day = `${month}-${String(i).padStart(2, '0')}`;
        const st = status(id, day, I);
        let ic = '';
        if (st === 'clean') ic = iLung('#fff', 15, 2.2);
        else if (st === 'cig') ic = iCig('#fff', 15, 2.2);
        else if (st === 'joint') ic = iLeaf('#3A2500', 15, 2.2);
        else if (st === 'mixed') ic = `<span class="ics">${iCig('#fff', 12, 2.4)}${iLeaf('#3A2500', 12, 2.4)}</span>`;
        const cls = `cell ${st}${st === 'mixed' ? ' mixed' : ''}${day === today ? ' today' : ''}`;
        const tappable = mine && (I.m[day] || day === nextPending);
        const lab = `${i} ${monthName(month)}, ${st === 'pending' ? 'da dichiarare' : st === 'clean' ? 'pulito' : st === 'future' || st === 'before' ? '' : what(I.m[day])}`;
        cells += tappable
          ? `<button type="button" class="${cls}" data-day="${day}" aria-label="${esc(lab)}, modifica">${ic}<span>${i}</span></button>`
          : `<span class="${cls}" aria-label="${esc(lab)}">${ic}<span>${i}</span></span>`;
      }
      return `<section class="card" style="padding:12px;display:flex;flex-direction:column;gap:8px">
        <div class="row between" style="align-items:baseline"><h2>${esc(nameOf(id))}${mine ? ' <span class="xs muted" style="font-family:Inter;font-weight:500">(tu)</span>' : ''}</h2>
        <span class="xs muted">${plural(ms.clean, 'pulito', 'puliti')} · ${plural(ms.relapses, 'ricaduta', 'ricadute')}</span></div>
        <div class="cal-grid">${cells}</div></section>`;
    };
    const minMonth = ym([player('gio')?.start, player('alex')?.start].filter(Boolean).sort()[0] || today);
    return `<div class="screen with-nav">
      <div class="row between">
        <button type="button" class="chip even" id="prev" aria-label="Mese precedente" style="width:44px;justify-content:center;padding:0" ${month <= minMonth ? 'disabled' : ''}>‹</button>
        <h1 style="font-size:22px">${fmtMonth(month)}</h1>
        <button type="button" class="chip even" id="next" aria-label="Mese successivo" style="width:44px;justify-content:center;padding:0" ${month >= ym(today) ? 'disabled' : ''}>›</button>
      </div>
      ${section(S.me)}
      ${section(otherId())}
      ${legend()}
      <p class="xs muted" style="text-align:center">Tocca un tuo giorno per correggerlo.</p>
    </div>${nav('calendar')}`;
  },

  day: () => {
    const { day } = S.params;
    const me = info(S.me);
    const e = me.m[day];
    return `<div class="screen">
      <button type="button" class="back" data-go="calendar">‹ Calendario</button>
      <div><span class="eyebrow">${esc(nameOf(S.me))} · ${dow(day)}</span><h1 style="font-size:36px">${fmtShort(day)}</h1></div>
      <div class="card today-done">${swatch(e, 44, 24)}<div style="flex:1"><div class="small muted">${e ? 'Hai dichiarato' : 'Ancora da dichiarare'}</div><b>${what(e)}${e && (e.c || e.j) ? ` · ${euro(cost(e))} a ${esc(nameOf(otherId()))}` : ''}</b></div></div>
      ${e ? `<p class="muted">Ti sei sbagliato? Ridichiara il giorno da capo. Serie e conti si ricalcolano da soli.</p>
      <div class="note">${esc(nameOf(otherId()))} vedrà un avviso con la modifica la prossima volta che apre l’app. Capita di premere il tasto sbagliato: meglio dirlo che pagare per una canna mai fumata.</div>` : ''}
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px">
        <span style="font-weight:700;text-align:center">Il ${fmtShort(day)} hai fumato?</span>
        <button type="button" class="btn" id="b-clean">${iLung()}<span>Sono PULITO</span></button>
        <button type="button" class="btn red" id="b-smoke"><span class="row" style="gap:4px">${iCig()}${iLeaf('#fff')}</span><span class="two">Sono una MERDA!<br>CONFESSO</span></button>
      </div>
    </div>`;
  },

  conti: () => {
    const month = S.contiMonth, today = S.data.today, cur = ym(today);
    const me = S.me, ot = otherId();
    const a = monthStats(me, month), b = monthStats(ot, month);
    const nl = netLabel(month);
    const paid = S.data.payments.find((p) => p.m === month);
    const lastDay = `${month}-${String(daysInMonth(month)).padStart(2, '0')}`;
    let sub;
    if (nl.n === 0) sub = 'Nessun debito: o siete due santi, o due ricaduti pari.';
    else if (month === cur) { const left = diffDays(lastDay, today); sub = `Si paga il ${fmtShort(lastDay)}, ${left === 0 ? 'oggi' : `tra ${plural(left, 'giorno', 'giorni')}`}. ${nl.n > 0 ? 'Inizia a risparmiare.' : `${esc(nameOf(ot))}, inizia a risparmiare.`}`; }
    else if (paid) sub = `Pagato, segnato da ${esc(nameOf(paid.by))} il ${fmtShort(paid.at.slice(0, 10))}.`;
    else sub = 'Mese chiuso: si salda.';
    const moves = S.data.days.filter((x) => ym(x.d) === month && (x.c || x.j)).sort((x, y) => (x.d < y.d ? 1 : -1));
    const minMonth = ym([player('gio')?.start, player('alex')?.start].filter(Boolean).sort()[0] || today);
    const tile = (id, s) => `<div class="card" style="flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:2px"><span class="small" style="font-weight:600;color:#55655F">${esc(nameOf(id))} ha fumato</span><span class="grot" style="font-size:26px">${euro(s.cost)}</span><span class="xs muted">${plural(s.c, 'sizza', 'sizze')}, ${plural(s.j, 'canna', 'canne')}</span></div>`;
    return `<div class="screen with-nav">
      <div class="row between">
        <button type="button" class="chip even" id="prev" aria-label="Mese precedente" style="width:44px;justify-content:center;padding:0" ${month <= minMonth ? 'disabled' : ''}>‹</button>
        <h1 style="font-size:22px">I conti di ${monthName(month)}</h1>
        <button type="button" class="chip even" id="next" aria-label="Mese successivo" style="width:44px;justify-content:center;padding:0" ${month >= cur ? 'disabled' : ''}>›</button>
      </div>
      <div style="background:${nl.n > 0 ? '#C23B1F' : '#0E7C6B'};color:#fff;border-radius:22px;padding:20px;display:flex;flex-direction:column;gap:4px">
        <span class="small" style="font-weight:600">Saldo netto di ${monthName(month)}</span>
        <span class="grot" style="font-size:36px;line-height:1.1">${nl.text}</span>
        <span class="small">${sub}</span></div>
      <div class="row" style="align-items:stretch">${tile(me, a)}${tile(ot, b)}</div>
      <section class="card" style="padding:12px 16px 4px"><h2 style="margin-bottom:4px">Movimenti</h2>
        ${moves.length ? moves.map((x) => `<div class="mv"><span class="d">${dayNum(x.d)} ${monthName(x.d).slice(0, 3)}</span>${swatch({ c: x.c, j: x.j })}<span style="flex:1;font-size:15px"><b>${esc(nameOf(x.p))}</b> · ${what({ c: x.c, j: x.j })}</span><span style="font-weight:700;color:${x.j && !x.c ? '#8A5A00' : '#B8391F'}">${euro(cost({ c: x.c, j: x.j }))}</span></div>`).join('') : '<p class="small muted" style="padding:10px 0 14px">Nessuna ricaduta. Per ora.</p>'}
      </section>
      ${paid ? '' : `<button type="button" class="btn outline" id="paid" ${month < cur && nl.n !== 0 ? '' : 'disabled'}>Segna come pagato${month >= cur ? ` (dal ${fmtShort(lastDay)})` : ''}</button>`}
    </div>${nav('conti')}`;
  },
};

/* ---------- avviso modifiche (pannello dal basso) ---------- */
function renderSheet() {
  const show = S.data && S.data.edits && S.data.edits.length && S.token && ['home', 'calendar', 'conti'].includes(S.view) && !S.sheetOpen;
  if (!show) { if (!S.sheetOpen) $sheet.innerHTML = ''; return; }
  S.sheetOpen = true;
  const ot = otherId();
  const edits = S.data.edits.slice();
  // valori originali: per ogni giorno, il "vecchio" della modifica più vecchia non vista
  const orig = {};
  for (const e of edits.slice().reverse()) if (!(e.d in orig)) orig[e.d] = { c: e.oc, j: e.oj };
  const byDay = {};
  for (const e of edits) if (!byDay[e.d]) byDay[e.d] = { d: e.d, old: orig[e.d], now: { c: e.nc, j: e.nj } };
  const list = Object.values(byDay).sort((a, b) => (a.d < b.d ? 1 : -1));
  const before = info(ot, orig), now = info(ot);
  const delta = list.reduce((s, x) => s + cost(x.now) - cost(x.old), 0);
  const month = ym(S.data.today);
  const monthOrig = {}; for (const [d, v] of Object.entries(orig)) if (ym(d) === month) monthOrig[d] = v;
  const m0 = (() => { const m = dmap(ot, monthOrig); let c = 0; for (const [d, e] of Object.entries(m)) if (ym(d) === month) c += cost(e); return c; })();
  const mine = monthStats(S.me, month).cost;
  const fmtNet = (otherCost) => { const n = otherCost - mine; return n > 0 ? `ti deve ${euro(n)}` : n < 0 ? `gli devi ${euro(-n)}` : 'pari'; };
  $sheet.innerHTML = `<div class="sheet-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
    <span class="grip"></span>
    <div class="row" style="gap:12px"><span class="avatar sm ${ot === 'alex' ? 'alt' : ''}">${esc(nameOf(ot)[0])}</span>
      <div><span class="eyebrow">Mentre non c’eri</span><h1 id="sh-t" style="font-size:24px">${esc(nameOf(ot))} ha corretto ${plural(list.length, 'giorno', 'giorni')}</h1></div></div>
    <p class="muted" style="font-size:15px">Dice che ha premuto il tasto sbagliato. Ci fidiamo, ma i numeri cambiano lo stesso.</p>
    <section class="card" style="padding:4px 16px">${list.map((x) => {
      const dd = cost(x.now) - cost(x.old);
      return `<div style="display:flex;flex-direction:column;gap:6px;padding:12px 0;border-top:1px solid #E6EBE9">
        <div class="row between"><b>${fmtLong(x.d)}</b><b style="color:${dd < 0 ? '#0E7C6B' : '#A8331C'}">${dd > 0 ? '+' : dd < 0 ? '−' : ''}${euro(Math.abs(dd))}</b></div>
        <div class="row small" style="gap:8px">${swatch(x.old, 30, 18)}<span class="strike">${what(x.old)}</span><span class="muted">→</span>${swatch(x.now, 30, 18)}<b>${what(x.now)}</b></div></div>`;
    }).join('')}</section>
    <div class="grid2">
      <div class="card" style="padding:10px 12px"><div class="xs muted">Serie di ${esc(nameOf(ot))}</div><div class="grot" style="font-size:20px">${before.streak} → ${plural(now.streak, 'giorno', 'giorni')}</div></div>
      <div class="card" style="padding:10px 12px"><div class="xs muted">Saldo di ${monthName(month)}: ${esc(nameOf(ot))}…</div><div class="grot" style="font-size:18px">${fmtNet(m0)} → ${fmtNet(monthStats(ot, month).cost)}</div></div>
    </div>
    ${delta && Object.keys(orig).some((d) => ym(d) !== month) ? `<p class="xs muted">Alcune modifiche toccano mesi passati: guarda i conti di quei mesi.</p>` : ''}
    <button type="button" class="btn" id="sh-ok">Ok, visto</button>
    <button type="button" class="btn ghost" id="sh-cal">Vedi nel calendario</button>
  </div></div>`;
  const close = async (then) => {
    try { setData(await rpc('mark_edits_seen', { p_token: S.token })); } catch (e) { toast(e.message); }
    S.sheetOpen = false; $sheet.innerHTML = '';
    if (then) go(then); else render();
  };
  document.getElementById('sh-ok').addEventListener('click', () => close());
  document.getElementById('sh-cal').addEventListener('click', () => {
    const ds = Object.keys(orig).sort(); if (ds.length) S.calMonth = ym(ds[ds.length - 1]);
    close('calendar');
  });
}

/* ---------- azioni ---------- */
async function declareClean(day, origin) {
  const wasNew = !info(S.me).m[day];
  setData(await rpc('declare_day', { p_token: S.token, p_day: day, p_cigs: 0, p_joints: 0 }));
  if (day === S.data.today && wasNew) return go('checkin');
  if (origin === 'day') { toast(`${fmtShort(day)}: segnato pulito`); return go('calendar'); }
  toast(`${fmtShort(day)}: pulito. ${info(S.me).backlog.length ? 'Avanti il prossimo.' : 'Ora tocca a oggi.'}`);
  go('home');
}
function openConfess(day, from) {
  const e = info(S.me).m[day];
  const had = e && (e.c || e.j);
  go('confess', { day, from, c: had ? e.c : 1, j: had ? e.j : 0, motiv: pick(window.MOTIVATION), zero: pick(window.ZERO_LINE) });
}
const pinOk = (p) => /^[0-9]{4}$/.test(p);

const HANDLERS = {
  login() {
    $app.querySelectorAll('[data-sel]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.sel, p = S.params.status.find((x) => x.id === id);
      if (!p.claimed) return go('first', { sel: id, status: S.params.status });
      S.params.sel = id; render();
      setTimeout(() => document.getElementById('pin')?.focus(), 50);
    }));
    const btn = document.getElementById('enter');
    if (!btn) return;
    const pin = document.getElementById('pin');
    const doLogin = () => act(async () => {
      const err = document.getElementById('err');
      if (!pinOk(pin.value)) { err.textContent = 'Servono 4 cifre'; btn.disabled = false; return; }
      try {
        saveSession(await rpc('login_player', { p_player: S.params.sel, p_pin: pin.value }));
      } catch (e) { err.textContent = e.message; pin.value = ''; btn.disabled = false; return; }
      await refresh(); go('home');
    }, btn);
    btn.addEventListener('click', doLogin);
    pin.addEventListener('input', () => { if (pin.value.length === 4) doLogin(); });
  },
  first() {
    document.getElementById('back').addEventListener('click', () => go('login', { status: S.params.status }));
    const btn = document.getElementById('create');
    btn.addEventListener('click', () => act(async () => {
      const mail = document.getElementById('mail').value.trim(), p1 = document.getElementById('p1').value, p2 = document.getElementById('p2').value;
      const err = document.getElementById('err');
      const fail = (m) => { err.textContent = m; btn.disabled = false; };
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return fail('Controlla l’email');
      if (!pinOk(p1)) return fail('Il PIN deve avere 4 cifre');
      if (p1 !== p2) return fail('I due PIN non coincidono');
      if (p1 === '0000') return fail('0000? Davvero? Scegline un altro');
      try { saveSession(await rpc('claim_player', { p_player: S.params.sel, p_email: mail, p_pin: p1 })); }
      catch (e) { return fail(e.message); }
      await refresh(); toast('Account creato. Benvenuto nella sfida.'); go('home');
    }, btn));
  },
  forgot() {
    const btn = document.getElementById('send');
    btn.addEventListener('click', () => act(async () => {
      const mail = document.getElementById('mail').value.trim(), err = document.getElementById('err');
      err.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { err.textContent = 'Controlla l’email'; btn.disabled = false; return; }
      let r, d;
      try {
        r = await fetch(`${SB_URL}/functions/v1/pin-reset`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify({ email: mail, redirect: location.origin + location.pathname }) });
        d = await r.json().catch(() => ({}));
      } catch { err.textContent = 'Niente connessione. Riprova.'; btn.disabled = false; return; }
      if (!r.ok) {
        err.textContent = d.error === 'EMAIL_NON_CONFIGURATA' ? 'L’invio delle mail non è ancora attivo. Fatti aiutare da Gio.' : (d.error || 'Invio non riuscito');
        btn.disabled = false; return;
      }
      document.getElementById('sent').style.display = 'flex';
    }, btn));
  },
  newpin() {
    const btn = document.getElementById('save');
    btn.addEventListener('click', () => act(async () => {
      const p1 = document.getElementById('p1').value, p2 = document.getElementById('p2').value, err = document.getElementById('err');
      const fail = (m) => { err.textContent = m; btn.disabled = false; };
      if (!pinOk(p1)) return fail('Il PIN deve avere 4 cifre');
      if (p1 !== p2) return fail('I due PIN non coincidono');
      try { saveSession(await rpc('reset_pin', { p_reset: S.params.reset, p_pin: p1 })); } catch (e) { return fail(e.message); }
      history.replaceState(null, '', location.pathname);
      await refresh(); toast('PIN nuovo salvato'); go('home');
    }, btn));
  },
  home() {
    const c = document.getElementById('b-clean'), s = document.getElementById('b-smoke');
    if (c) c.addEventListener('click', () => act(() => declareClean(c.dataset.day, 'home'), c));
    if (s) s.addEventListener('click', () => openConfess(s.dataset.day, 'home'));
    document.getElementById('b-summary')?.addEventListener('click', () => go('checkin'));
    document.getElementById('b-fix')?.addEventListener('click', () => go('day', { day: S.data.today }));
    document.getElementById('logout').addEventListener('click', () => logout());
  },
  confess() {
    const back = () => go(S.params.from === 'day' ? 'day' : 'home', S.params.from === 'day' ? { day: S.params.day } : {});
    document.getElementById('back').addEventListener('click', back);
    document.getElementById('cancel').addEventListener('click', back);
    $app.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.step; S.params[k] = Math.max(0, Math.min(200, S.params[k] + Number(b.dataset.d))); render();
    }));
    const btn = document.getElementById('confirm');
    btn.addEventListener('click', () => act(async () => {
      const { day, c, j, from } = S.params;
      setData(await rpc('declare_day', { p_token: S.token, p_day: day, p_cigs: c, p_joints: j }));
      toast(`Registrato: ${what({ c, j })}. Si riparte da zero.`);
      go(from === 'day' ? 'calendar' : 'home');
    }, btn));
  },
  calendar() {
    document.getElementById('prev').addEventListener('click', () => { S.calMonth = addMonths(S.calMonth, -1); render(); });
    document.getElementById('next').addEventListener('click', () => { S.calMonth = addMonths(S.calMonth, 1); render(); });
    $app.querySelectorAll('button.cell[data-day]').forEach((b) => b.addEventListener('click', () => go('day', { day: b.dataset.day })));
  },
  day() {
    const c = document.getElementById('b-clean');
    c.addEventListener('click', () => act(() => declareClean(S.params.day, 'day'), c));
    document.getElementById('b-smoke').addEventListener('click', () => openConfess(S.params.day, 'day'));
  },
  conti() {
    document.getElementById('prev').addEventListener('click', () => { S.contiMonth = addMonths(S.contiMonth, -1); render(); });
    document.getElementById('next').addEventListener('click', () => { S.contiMonth = addMonths(S.contiMonth, 1); render(); });
    const p = document.getElementById('paid');
    if (p) p.addEventListener('click', () => act(async () => {
      setData(await rpc('mark_paid', { p_token: S.token, p_month: S.contiMonth }));
      toast('Segnato come pagato'); render();
    }, p));
  },
};

/* ---------- avvio ---------- */
async function showLogin() {
  const status = await rpc('app_status');
  go('login', { status });
}
async function boot() {
  render();
  const q = new URLSearchParams(location.search);
  try {
    if (q.get('reset')) return go('newpin', { reset: q.get('reset') });
    if (!S.token) return showLogin();
    await refresh();
    go('home');
  } catch (e) {
    if (!S.token) { try { await showLogin(); } catch { $app.innerHTML = `<div class="screen"><p class="spin">${esc(e.message)}</p></div>`; } }
    else $app.innerHTML = `<div class="screen"><p class="spin">${esc(e.message)}</p><button class="btn" id="retry">Riprova</button></div>`, document.getElementById('retry').addEventListener('click', () => location.reload());
  }
}
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !S.token || !S.data) return;
  if (!['home', 'calendar', 'conti'].includes(S.view)) return;
  try { await refresh(); render(); } catch {}
});
boot();
