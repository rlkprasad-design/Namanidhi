// Paramapada Sopanam: the devotional Snakes and Ladders screen.
// Rules live in ladders-engine.js; this file draws the board and runs a
// game turn by turn. Ladders are virtues, snakes are vices; dice give the
// chance, and questions drawn from the app's own name pool give the
// knowledge (escape a snake's bite, or earn another roll on a lotus square).

import {
  buildBoard, squareToRowCol, rowOf, chakraOf, rollDie, moveBy, landingEffect,
  computerAnswersCorrectly, buildQuestion,
} from './ladders-engine.js';
import { getLaddersStats, recordLaddersGame } from './storage.js';

const TOKEN_STYLES = [
  { shape: 'circle', color: '#7a1f2b' },
  { shape: 'square', color: '#1f5a8a' },
  { shape: 'triangle', color: '#2f7a45' },
  { shape: 'diamond', color: '#6a3d8f' },
  { shape: 'pentagon', color: '#b8651b' },
  { shape: 'hexagon', color: '#0f7f7a' },
];
const MAX_PLAYERS = TOKEN_STYLES.length;

const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Messages the player has to read keep their full time even with reduced
// motion (that setting removes movement, not reading time).
const hold = (ms) => new Promise((r) => setTimeout(r, window.__namaTestFast ? 40 : ms));
const sleep = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? Math.min(ms, 60) : ms));

let boardPromise = null;
function loadBoard() {
  if (!boardPromise) {
    boardPromise = fetch('data/ladders-board.json')
      .then((res) => { if (!res.ok) throw new Error(`board ${res.status}`); return res.json(); })
      .then(buildBoardWithData)
      .catch((e) => { boardPromise = null; throw e; });
  }
  return boardPromise;
}
function buildBoardWithData(data) {
  // layout.cells = [square, row, x, y, w, h] in picture pixels
  const byN = {};
  const rowBottom = [];
  for (const [n, row, x, y, w, h] of data.layout.cells) {
    byN[n] = { n, row, x, y, w, h };
    rowBottom[row] = Math.max(rowBottom[row] || 0, y + h);
  }
  return { ...buildBoard(data), raw: data, layout: { ...data.layout, byN, rowBottom } };
}

// ---------------------------------------------------------------- menu

const FADE_KEY = 'namanidhi.laddersFade';
function getFade() { try { return localStorage.getItem(FADE_KEY) === '1'; } catch { return false; } }
function setFade(on) { try { localStorage.setItem(FADE_KEY, on ? '1' : '0'); } catch { /* ignore */ } }

const SETUP_KEY = 'namanidhi.laddersSetup';
function loadSetup(state) {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(SETUP_KEY) || '{}'); } catch { /* ignore */ }
  const humans = Math.max(1, Math.min(MAX_PLAYERS, Number(s.humans) || 1));
  const names = Array.isArray(s.names) ? s.names.slice(0, MAX_PLAYERS) : [];
  if (!names[0] && state.playerName) names[0] = state.playerName;
  return { humans, naami: humans === 1 ? true : s.naami !== false && humans < MAX_PLAYERS, names };
}
function saveSetup(s) { try { localStorage.setItem(SETUP_KEY, JSON.stringify(s)); } catch { /* ignore */ } }

export function showLaddersMenu(ctx) {
  const { el, setScreen, topBar, languageToggle, t, state, showHome, escapeHtml } = ctx;
  const stats = getLaddersStats(state.playerName);
  const setup = loadSetup(state);
  const screen = el(`
    <div class="lad-menu">
      <div class="title-block">
        <h1 class="display">${t('laddersTitle')}</h1>
        <p class="tagline">${t('laddersSub')}</p>
      </div>
      <p class="lad-howto">${t('laddersHowTo')}</p>
      <div class="lad-setup">
        <p class="lad-setup-title">${t('laddersHowMany')}</p>
        <div class="lad-stepper">
          <button type="button" class="btn btn-secondary" data-step="-1" aria-label="-">&minus;</button>
          <span class="lad-count" data-count aria-live="polite">${setup.humans}</span>
          <button type="button" class="btn btn-secondary" data-step="1" aria-label="+">+</button>
        </div>
        <div class="lad-names" data-names></div>
        <label class="lad-naami-opt"><input type="checkbox" data-naami> ${t('laddersNaamiJoins')}</label>
        <p class="lad-setup-note" data-note></p>
        <div class="lad-menu-buttons">
          <button type="button" class="btn btn-primary" data-begin>${t('laddersBegin')}</button>
          <button type="button" class="btn btn-link" data-key>${t('laddersBoardKey')}</button>
          <label class="lad-fade-opt"><input type="checkbox" data-fade${getFade() ? ' checked' : ''}> ${t('laddersFade')}</label>
        </div>
      </div>
      ${stats.played ? `<p class="stats-note">${t('laddersStats', stats.played, stats.won, stats.correct, stats.asked)}</p>` : ''}
    </div>
  `);
  screen.prepend(languageToggle(() => showLaddersMenu(ctx)));
  screen.prepend(topBar({ backAction: showHome }));
  const namesEl = screen.querySelector('[data-names]');
  const countEl = screen.querySelector('[data-count]');
  const naamiEl = screen.querySelector('[data-naami]');
  const noteEl = screen.querySelector('[data-note]');
  naamiEl.checked = setup.naami;
  function drawNames() {
    // Keep what has already been typed when the number changes.
    const typed = [...namesEl.querySelectorAll('input')].map((i) => i.value);
    typed.forEach((v, i) => { if (i < setup.names.length) setup.names[i] = v; });
    namesEl.innerHTML = '';
    for (let i = 0; i < setup.humans; i++) {
      const input = el(`<input type="text" class="lad-name" maxlength="20" autocomplete="off" aria-label="${escapeHtml(t('laddersNameFor', i + 1))}" placeholder="${escapeHtml(t('laddersNameFor', i + 1))}">`);
      input.value = setup.names[i] || '';
      namesEl.appendChild(input);
    }
    countEl.textContent = String(setup.humans);
    // A single person always plays with Naami; at the limit nobody more can join.
    if (setup.humans === 1) { naamiEl.checked = true; naamiEl.disabled = true; setup.naami = true; }
    else if (setup.humans >= MAX_PLAYERS) { naamiEl.checked = false; naamiEl.disabled = true; setup.naami = false; }
    else naamiEl.disabled = false;
    noteEl.textContent = setup.humans + (naamiEl.checked ? 1 : 0) >= MAX_PLAYERS ? t('laddersMaxPlayers', MAX_PLAYERS) : '';
  }
  screen.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    setup.humans = Math.max(1, Math.min(MAX_PLAYERS, setup.humans + Number(b.dataset.step)));
    drawNames();
  }));
  naamiEl.addEventListener('change', () => { setup.naami = naamiEl.checked; drawNames(); });
  drawNames();
  screen.querySelector('[data-begin]').addEventListener('click', () => {
    const names = [...namesEl.querySelectorAll('input')].map((i) => i.value.trim());
    const fade = screen.querySelector('[data-fade]').checked;
    setFade(fade);
    saveSetup({ humans: setup.humans, naami: naamiEl.checked, names });
    startGame(ctx, { humans: setup.humans, computer: naamiEl.checked, names, fade });
  });
  screen.querySelector('[data-key]').addEventListener('click', async () => {
    try { openKey(ctx, screen, await loadBoard()); } catch { /* shown on game start instead */ }
  });
  setScreen(screen);
}

function openKey(ctx, host, board) {
  const { el, t, getLang, escapeHtml } = ctx;
  const lang = getLang();
  const row = (item, from, to) => `
    <li><strong>${escapeHtml(item.name[lang])}</strong> <span class="lad-key-squares">${from} → ${to}</span>
    <div>${escapeHtml(item.meaning[lang])}</div></li>`;
  const overlay = el(`
    <div class="lad-overlay" role="dialog" aria-modal="true">
      <div class="lad-card lad-key">
        <h2 class="display">${t('laddersVirtues')}</h2>
        <ul>${board.raw.ladders.map((l) => row(l, l.foot, l.top)).join('')}</ul>
        <h2 class="display">${t('laddersVices')}</h2>
        <ul>${board.raw.snakes.map((s) => row(s, s.head, s.tail)).join('')}</ul>
        <div class="btn-row"><button type="button" class="btn btn-primary" data-close>${t('laddersClose')}</button></div>
      </div>
    </div>`);
  overlay.querySelector('[data-close]').addEventListener('click', () => overlay.remove());
  host.appendChild(overlay);
  overlay.querySelector('[data-close]').focus();
}

// ---------------------------------------------------------------- game

// The questions come from the whole library: the main question bank plus the
// stotram and Sai Satcharitra packs. Big packs (a thousand names) are sampled
// so they do not drown out everything else. Read-only: the packs themselves
// are not changed.
async function loadGamePool(ctx, lang) {
  const base = await ctx.loadEntryPool(lang);
  let packs = [];
  try {
    const [stotrams, sai] = await Promise.all([ctx.loadStotrams(lang), ctx.loadSaiSatcharitra(lang)]);
    packs = [...stotrams, ...sai].map((p) => (Array.isArray(p.entries) ? p.entries.map((e) => ({ ...e, group: `pack-${p.id}` })) : [])).filter((e) => e.length);
  } catch { /* fall back to the main bank alone */ }
  const seen = new Set(base.map((e) => e.word));
  const out = base.slice();
  for (const entries of packs) {
    const pick = entries.length > 120 ? entries.slice().sort(() => Math.random() - 0.5).slice(0, 120) : entries;
    for (const e of pick) {
      if (e && e.word && e.meaning && ['easy', 'medium', 'difficult'].includes(e.difficulty) && !seen.has(e.word)) { seen.add(e.word); out.push(e); }
    }
  }
  return out;
}

async function startGame(ctx, config) {
  const { t, setScreen, el, state, loadEntryPool, getLang } = ctx;
  let board;
  let pool;
  try {
    [board, pool] = await Promise.all([loadBoard(), loadGamePool(ctx, getLang())]);
  } catch {
    setScreen(el(`<div><p class="tagline">${t('laddersLoadError')}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-retry>${t('back')}</button></div></div>`));
    ctx.root.querySelector('[data-retry]').addEventListener('click', () => showLaddersMenu(ctx));
    return;
  }
  const players = [];
  for (let i = 0; i < config.humans; i++) {
    const typed = (config.names && config.names[i]) || '';
    players.push({ name: typed || (i === 0 && state.playerName ? state.playerName : t('laddersPlayerN', i + 1)), computer: false, pos: 0, style: TOKEN_STYLES[players.length] });
  }
  if (config.computer) players.push({ name: t('laddersComputerName'), computer: true, pos: 0, style: TOKEN_STYLES[players.length] });
  players.forEach((p, i) => { p.index = i; });
  runGame(ctx, { board, pool, players, config });
}

function dieFaceHtml(n) {
  const on = {
    1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8],
  }[n] || [];
  return Array.from({ length: 9 }, (_, i) => `<span class="pip${on.includes(i) ? ' on' : ''}"></span>`).join('');
}

function tokenSwatch(player, small) {
  return `<span class="lad-token-wrap ${small ? 'small' : ''}"><span class="lad-token ${player.style.shape}" style="background:${player.style.color}">${player.index + 1}</span></span>`;
}

// The board is the yogi picture; every square is a
// rectangle in picture pixels taken from data/ladders-board.json.
const geometry = (board) => ({ W: board.layout.size[0], H: board.layout.size[1] });

const LOTUS_SVG = `<svg class="lad-lotus" viewBox="0 0 24 24" aria-hidden="true"><g fill="#a1457a" fill-opacity="0.85"><ellipse cx="12" cy="8" rx="3" ry="6"/><ellipse cx="12" cy="8" rx="3" ry="6" transform="rotate(-50 12 17)"/><ellipse cx="12" cy="8" rx="3" ry="6" transform="rotate(50 12 17)"/></g><ellipse cx="12" cy="18.5" rx="8" ry="2" fill="#2f7a45" fill-opacity="0.7"/></svg>`;

function boardCellsHtml(board) {
  const { W, H } = geometry(board);
  const chakraSquares = new Set(board.chakras.map((c) => c.from));
  let html = '';
  for (let n = 1; n <= board.size; n++) {
    const c = board.layout.byN[n];
    const cls = ['lad-cell', (c.row + Math.round(c.x / c.w)) % 2 ? 'alt' : '', board.nama.has(n) ? 'nama' : '', chakraSquares.has(n) ? 'chak' : '', n === board.size ? 'final' : ''].join(' ');
    const pct = (v, total) => ((v / total) * 100).toFixed(3);
    html += `<div class="${cls}" data-row="${c.row}" style="left:${pct(c.x, W)}%;top:${pct(c.y, H)}%;width:${pct(c.w, W)}%;height:${pct(c.h, H)}%"><span class="lad-num">${n}</span>${board.nama.has(n) ? LOTUS_SVG : ''}</div>`;
  }
  return html;
}

function centerOf(n, board) {
  const c = board.layout.byN[n];
  return { x: c.x + c.w / 2, y: c.y + c.h / 2 };
}

// A lotus of `petals` petals that opens from the centre.
function lotusSvg(color, petals) {
  let out = '<svg class="lad-lotus-bloom" viewBox="-50 -50 100 100">';
  const r = 42;
  for (let k = 0; k < petals; k++) {
    const a = (k * 360) / petals;
    out += `<g transform="rotate(${a})"><ellipse class="pt" style="animation-delay:${(k * 55).toFixed(0)}ms" cx="0" cy="${-r / 2}" rx="${Math.max(4, Math.min(11, (Math.PI * r) / petals * 0.7)).toFixed(1)}" ry="${r / 2}" fill="${color}" fill-opacity="0.88" stroke="#fff" stroke-opacity="0.6" stroke-width="0.8"/></g>`;
  }
  return `${out}<circle r="7" fill="#fff6d6" stroke="${color}" stroke-width="2"/></svg>`;
}

// The thousand-petalled lotus: rings of petals, coloured through the seven chakras.
function sahasraraSvg(colors) {
  let out = '<svg class="lad-lotus-bloom big" viewBox="-60 -60 120 120">';
  const rings = [[44, 30], [38, 26], [32, 22], [26, 18], [20, 14], [14, 10]];
  rings.forEach(([r, n], ri) => {
    const color = colors[colors.length - 1 - (ri % colors.length)];
    for (let k = 0; k < n; k++) {
      const a = (k * 360) / n + (ri % 2 ? 180 / n : 0);
      out += `<g transform="rotate(${a.toFixed(2)})"><ellipse class="pt" style="animation-delay:${ri * 260 + k * 18}ms" cx="0" cy="${-r * 0.62}" rx="${Math.max(2.2, (Math.PI * r) / n * 0.42).toFixed(1)}" ry="${(r * 0.62).toFixed(1)}" fill="${color}" fill-opacity="0.7" stroke="#fff" stroke-opacity="0.45" stroke-width="0.4"/></g>`;
    }
  });
  return `${out}<circle r="6" fill="#fff6d6" stroke="#d9a93a" stroke-width="1.6"/></svg>`;
}

function ladderSvg(l, board) {
  const a = centerOf(l.foot, board);
  const b = centerOf(l.top, board);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 6.5;
  const ny = (dx / len) * 6.5;
  let out = `<line x1="${a.x + nx}" y1="${a.y + ny}" x2="${b.x + nx}" y2="${b.y + ny}" class="lad-rail"/><line x1="${a.x - nx}" y1="${a.y - ny}" x2="${b.x - nx}" y2="${b.y - ny}" class="lad-rail"/>`;
  const rungs = Math.max(2, Math.floor(len / 26));
  for (let i = 1; i < rungs; i++) {
    const f = i / rungs;
    const cx = a.x + dx * f;
    const cy = a.y + dy * f;
    out += `<line x1="${cx + nx}" y1="${cy + ny}" x2="${cx - nx}" y2="${cy - ny}" class="lad-rung"/>`;
  }
  return out;
}

function snakeSvg(s, board) {
  const a = centerOf(s.head, board);
  const b = centerOf(s.tail, board);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const pts = [];
  const steps = 28;
  const waves = Math.max(2, Math.round(len / 120));
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const amp = 9 * Math.sin(Math.PI * f);
    const off = Math.sin(f * waves * Math.PI * 2) * amp;
    pts.push(`${(a.x + dx * f + px * off).toFixed(2)},${(a.y + dy * f + py * off).toFixed(2)}`);
  }
  const d = `M${pts.join(' L')}`;
  return `<path d="${d}" class="lad-snake-outline"/><path d="${d}" class="lad-snake-body"/><circle cx="${a.x}" cy="${a.y}" r="8" class="lad-snake-head"/><circle cx="${a.x - 3.2}" cy="${a.y - 2.6}" r="1.9" fill="#fff"/><circle cx="${a.x + 3.2}" cy="${a.y - 2.6}" r="1.9" fill="#fff"/>`;
}

function runGame(ctx, game) {
  const { el, setScreen, topBar, t, getLang, escapeHtml, state, showHome } = ctx;
  const { board, pool, players, config } = game;
  const lang = getLang();
  const used = new Set();
  const stats = { asked: 0, correct: 0 };
  let cancelled = false;
  let current = 0;

  const screen = el(`
    <div class="lad-game">
      <div class="lad-players" data-players></div>
      <p class="lad-status" data-status aria-live="polite"></p>
      <div class="lad-title-row"><span class="lad-title-main">${t('laddersTitle')}</span><span class="lad-title-sub">${t('laddersAlso')}</span></div>
      <div class="lad-board-wrap">
       <div class="lad-view" data-view style="aspect-ratio:${geometry(board).W} / ${geometry(board).H}">
        <div class="lad-zoom-ctl" data-zoomctl>
          <button type="button" class="lad-zbtn" data-zin aria-label="${t('laddersZoomIn')}">+</button>
          <button type="button" class="lad-zbtn" data-zout aria-label="${t('laddersZoomOut')}">&minus;</button>
          <button type="button" class="lad-zbtn" data-zfind aria-label="${t('laddersZoomFind')}">&#9678;</button>
          <button type="button" class="lad-zbtn" data-zfit aria-label="${t('laddersZoomFit')}" aria-pressed="false">&#128101;</button>
        </div>
        <div class="lad-pan" data-pan>
        <div class="lad-board" data-board>
          <div class="lad-zoom" data-zoom>
          <img class="lad-bg" data-bg src="${board.layout.image}" alt="" draggable="false">
          <div class="lad-cells">${boardCellsHtml(board)}</div>
          <svg class="lad-art" viewBox="0 0 ${geometry(board).W} ${geometry(board).H}" preserveAspectRatio="none" aria-hidden="true">
            <defs><clipPath id="ladVisible"><rect data-clip x="0" y="0" width="${geometry(board).W}" height="${geometry(board).H}"/></clipPath></defs>
            <g clip-path="url(#ladVisible)">
            ${board.raw.ladders.map((l) => ladderSvg(l, board)).join('')}${board.raw.snakes.map((sn) => snakeSvg(sn, board)).join('')}
            </g>
          </svg>
          <div class="lad-tokens" data-tokens></div>
          </div>
        </div>
        </div>
       </div>
      </div>
      <div class="lad-controls">
        <div class="lad-die" data-die aria-hidden="true">${dieFaceHtml(1)}</div>
        <button type="button" class="btn btn-primary lad-roll" data-roll disabled>${t('laddersRoll')}</button>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-link" data-key>${t('laddersBoardKey')}</button>
        <button type="button" class="btn btn-link" data-leave>${t('laddersLeave')}</button>
      </div>
    </div>
  `);
  const bar = topBar();
  screen.prepend(bar);
  setScreen(screen);

  const playersEl = screen.querySelector('[data-players]');
  const statusEl = screen.querySelector('[data-status]');
  const tokensEl = screen.querySelector('[data-tokens]');
  const dieEl = screen.querySelector('[data-die]');
  const rollBtn = screen.querySelector('[data-roll]');
  const alive = () => !cancelled && screen.isConnected;

  const tokenEls = players.map((p) => {
    const wrap = el(`<div class="lad-token-wrap" data-token="${p.index}"><span class="lad-token ${p.style.shape}" style="background:${p.style.color}">${p.index + 1}</span></div>`);
    tokensEl.appendChild(wrap);
    return wrap;
  });

  // "Fade" mode: rows below the rearmost token disappear; a snake bite
  // brings every row back until the player has slid down.
  let revealAll = false;
  const bandReached = players.map(() => -1);
  const cellEls = [...screen.querySelectorAll('.lad-cell')];
  const clipEl = screen.querySelector('[data-clip]');
  const bgEl = screen.querySelector('[data-bg]');
  const zoomEl = screen.querySelector('[data-zoom]');
  function applyFade() {
    const minRow = config.fade && !revealAll ? Math.min(...players.map((p) => rowOf(p.pos, board))) : -1;
    cellEls.forEach((c) => c.classList.toggle('gone', Number(c.dataset.row) < minRow));
    // The picture, the ladders and the snakes are cut at the edge of the
    // rows that remain, so what is still in view stays visible.
    const { W, H } = geometry(board);
    const keep = minRow > 0 ? board.layout.rowBottom[minRow] : H;
    clipEl.setAttribute('height', keep);
    bgEl.style.clipPath = minRow > 0 ? `inset(0 0 ${(((H - keep) / H) * 100).toFixed(2)}% 0)` : 'none';
    // The rows that remain grow to fill the board: scaled from the top
    // centre, as far as the widest remaining row allows.
    let scale = 1;
    if (minRow > 0) {
      const left = Math.min(...Object.values(board.layout.byN).filter((c) => c.row >= minRow).map((c) => c.x));
      const right = Math.max(...Object.values(board.layout.byN).filter((c) => c.row >= minRow).map((c) => c.x + c.w));
      scale = Math.min(W / (right - left + 60), H / (keep + 24));
    }
    zoomEl.style.transform = scale > 1 ? `scale(${scale.toFixed(3)})` : '';
  }

  function placeTokens(jumping) {
    applyFade();
    players.forEach((p, i) => {
      const w = tokenEls[i];
      w.classList.toggle('jumping', !!jumping);
      const sameSquare = players.filter((q) => q.pos === p.pos);
      const slot = sameSquare.indexOf(p);
      const offs = [[-2.2, -2.0], [2.2, -2.0], [-2.2, 2.0], [2.2, 2.0]];
      const [ox, oy] = sameSquare.length > 1 ? offs[slot % 4] : [0, 0];
      if (p.pos === 0) {
        w.style.left = `${5 + i * 8}%`;
        w.style.top = '106%';
      } else {
        const c = centerOf(p.pos, board);
        const { W, H } = geometry(board);
        w.style.left = `${(c.x / W) * 100 + ox}%`;
        w.style.top = `${(c.y / H) * 100 + oy}%`;
      }
    });
  }

  function renderPlayers() {
    playersEl.innerHTML = players.map((p, i) => `
      <div class="lad-player${i === current ? ' active' : ''}">${tokenSwatch(p, true)}<span class="lad-pname">${escapeHtml(p.name)}</span><span class="lad-ppos">${p.pos || t('laddersStartSquare')}</span></div>`).join('');
  }

  const boardEl = screen.querySelector('[data-view]');   // messages and blooms sit over the view, so they never zoom
  const panEl = screen.querySelector('[data-pan]');

  // ---- the player's own pinch zoom: two fingers to zoom, one finger to move
  // around while zoomed, double tap to zoom in or out, plus + / - buttons.
  // (This is separate from the rows that fade away.)
  const uz = { s: 1, x: 0, y: 0 };
  const ZMAX = 3;
  function applyUserZoom() {
    const r = boardEl.getBoundingClientRect();
    uz.s = Math.min(ZMAX, Math.max(1, uz.s));
    if (uz.s <= 1.001) { uz.s = 1; uz.x = 0; uz.y = 0; }
    uz.x = Math.min(0, Math.max(r.width * (1 - uz.s), uz.x));
    uz.y = Math.min(0, Math.max(r.height * (1 - uz.s), uz.y));
    panEl.style.transform = uz.s > 1 ? `translate(${uz.x}px, ${uz.y}px) scale(${uz.s})` : '';
    boardEl.classList.toggle('zoomed', uz.s > 1);
  }
  function zoomAt(px, py, ns) {
    // keep the point under (px, py), in view pixels, where it is
    const cx = (px - uz.x) / uz.s;
    const cy = (py - uz.y) / uz.s;
    uz.s = Math.min(ZMAX, Math.max(1, ns));
    uz.x = px - cx * uz.s;
    uz.y = py - cy * uz.s;
    applyUserZoom();
  }
  function manual() { if (follow) { follow = false; fitBtn.classList.remove('on'); fitBtn.setAttribute('aria-pressed', 'false'); } }
  function zoomButton(factor) {
    manual();
    const r = boardEl.getBoundingClientRect();
    zoomAt(r.width / 2, r.height / 2, uz.s * factor);
  }
  function focusOn(player) {
    manual();
    const w = tokenEls[player.index];
    const r = boardEl.getBoundingClientRect();
    const tr = w.getBoundingClientRect();
    const cx = (tr.left + tr.width / 2 - r.left - uz.x) / uz.s;
    const cy = (tr.top + tr.height / 2 - r.top - uz.y) / uz.s;
    const ns = Math.max(uz.s, 2.2);
    uz.s = Math.min(ZMAX, ns);
    uz.x = r.width / 2 - cx * uz.s;
    uz.y = r.height / 2 - cy * uz.s;
    applyUserZoom();
  }
  // Optional: keep every player in view at the best zoom that covers them all.
  // Switched off, the player is back on the fuller layout and zooms by hand.
  const fitBtn = screen.querySelector('[data-zfit]');
  let follow = false;
  let fitTimer = null;
  function fitPlayers() {
    const r = boardEl.getBoundingClientRect();
    if (!r.width) return;
    const pts = players.map((_, i) => {
      const tr = tokenEls[i].getBoundingClientRect();
      return { x: (tr.left + tr.width / 2 - r.left - uz.x) / uz.s, y: (tr.top + tr.height / 2 - r.top - uz.y) / uz.s };
    }).filter((p) => p.y < r.height * 1.02);   // players still at the start are off the board
    if (!pts.length) { uz.s = 1; applyUserZoom(); return; }
    const x0 = Math.min(...pts.map((p) => p.x)); const x1 = Math.max(...pts.map((p) => p.x));
    const y0 = Math.min(...pts.map((p) => p.y)); const y1 = Math.max(...pts.map((p) => p.y));
    const padX = r.width * 0.12; const padY = r.height * 0.07;   // about a square and a half around them
    const bw = x1 - x0 + 2 * padX; const bh = y1 - y0 + 2 * padY;
    const ns = Math.min(2.4, Math.max(1, Math.min(r.width / bw, r.height / bh)));
    uz.s = ns;
    uz.x = r.width / 2 - ((x0 + x1) / 2) * ns;
    uz.y = r.height / 2 - ((y0 + y1) / 2) * ns;
    panEl.classList.add('anim');
    applyUserZoom();
    setTimeout(() => panEl.classList.remove('anim'), 800);
  }
  function scheduleFit() {
    if (!follow) return;
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => { if (alive()) fitPlayers(); }, config.fade ? 1000 : 150);
  }
  function setFollow(on) {
    follow = on;
    fitBtn.classList.toggle('on', on);
    fitBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    try { localStorage.setItem('namanidhi.laddersFollow', on ? '1' : '0'); } catch { /* ignore */ }
    if (on) fitPlayers();
    else { uz.s = 1; panEl.classList.add('anim'); applyUserZoom(); setTimeout(() => panEl.classList.remove('anim'), 800); }
  }
  fitBtn.addEventListener('click', () => setFollow(!follow));
  screen.querySelector('[data-zin]').addEventListener('click', () => zoomButton(1.5));
  screen.querySelector('[data-zout]').addEventListener('click', () => zoomButton(1 / 1.5));
  screen.querySelector('[data-zfind]').addEventListener('click', () => focusOn(players[current]));
  screen.querySelector('[data-zoomctl]').addEventListener('pointerdown', (e) => e.stopPropagation());
  {
    const ptrs = new Map();
    let pinch = null;
    let lastTap = 0;
    const mid = () => {
      const [a, b] = [...ptrs.values()];
      const r = boardEl.getBoundingClientRect();
      return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top, d: Math.hypot(a.x - b.x, a.y - b.y) };
    };
    boardEl.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      manual();
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { boardEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      if (ptrs.size === 2) {
        const m = mid();
        pinch = { d: m.d, s: uz.s, cx: (m.x - uz.x) / uz.s, cy: (m.y - uz.y) / uz.s };
      } else if (ptrs.size === 1) {
        const now = Date.now();
        if (now - lastTap < 320) {
          const r = boardEl.getBoundingClientRect();
          zoomAt(e.clientX - r.left, e.clientY - r.top, uz.s > 1.2 ? 1 : 2.4);
          lastTap = 0;
        } else lastTap = now;
      }
    });
    boardEl.addEventListener('pointermove', (e) => {
      const prev = ptrs.get(e.pointerId);
      if (!prev) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2 && pinch) {
        const m = mid();
        uz.s = Math.min(ZMAX, Math.max(1, pinch.s * (m.d / pinch.d)));
        uz.x = m.x - pinch.cx * uz.s;
        uz.y = m.y - pinch.cy * uz.s;
        applyUserZoom();
      } else if (ptrs.size === 1 && uz.s > 1) {
        uz.x += e.clientX - prev.x;
        uz.y += e.clientY - prev.y;
        applyUserZoom();
      }
    });
    const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; };
    boardEl.addEventListener('pointerup', up);
    boardEl.addEventListener('pointercancel', up);
  }
  const say = (msg) => { statusEl.textContent = msg; };

  // A message card in the middle of the board, so it is seen where the player
  // is already looking (no scrolling up to the status line). It fades away by
  // itself; the status line still carries the same words for screen readers.
  async function flash(player, { big = '', line = '', ms = 1700, named = true }) {
    if (line) say(line);
    const node = el(`<div class="lad-flash" style="--ms:${ms}ms" aria-hidden="true">
      <div class="lad-flash-who">${tokenSwatch(player, true)}${named ? `<span>${escapeHtml(player.name)}</span>` : ''}</div>
      ${big !== '' ? `<div class="lad-flash-big">${escapeHtml(String(big))}</div>` : ''}
      ${line ? `<div class="lad-flash-line">${escapeHtml(line)}</div>` : ''}
    </div>`);
    boardEl.appendChild(node);
    await hold(ms);
    node.remove();
  }

  function leaveToMenu() {
    cancelled = true;
    showLaddersMenu(ctx);
  }
  const leaveBtn = screen.querySelector('[data-leave]');
  let leaveArmed = false;
  leaveBtn.addEventListener('click', () => {
    if (!leaveArmed) {
      leaveArmed = true;
      leaveBtn.textContent = t('laddersLeaveConfirm');
      setTimeout(() => { leaveArmed = false; if (leaveBtn.isConnected) leaveBtn.textContent = t('laddersLeave'); }, 3500);
      return;
    }
    leaveToMenu();
  });
  screen.querySelector('[data-key]').addEventListener('click', () => openKey(ctx, screen, board));
  placeTokens(false);
  renderPlayers();

  // ---- pieces of a turn

  async function rollFor(player) {
    rollBtn.textContent = t('laddersRoll');
    if (!player.computer) {
      rollBtn.disabled = false;
      rollBtn.focus({ preventScroll: true });
      await new Promise((resolve) => { rollBtn.onclick = resolve; });
      rollBtn.onclick = null;
      rollBtn.disabled = true;
    } else {
      await sleep(700);
    }
    if (!alive()) return null;
    const result = rollDie();
    rollBtn.textContent = t('laddersRolling');
    if (!reducedMotion()) {
      for (let i = 0; i < 8; i++) { dieEl.innerHTML = dieFaceHtml(1 + Math.floor(Math.random() * 6)); await sleep(70); }
    }
    dieEl.innerHTML = dieFaceHtml(result);
    rollBtn.textContent = t('laddersRoll');
    return result;
  }

  async function walk(player, target) {
    while (player.pos < target) {
      if (!alive()) return;
      player.pos += 1;
      placeTokens(false);
      renderPlayers();
      await sleep(250);
    }
  }

  async function jump(player, to) {
    await sleep(450);
    if (!alive()) return;
    player.pos = to;
    placeTokens(true);
    renderPlayers();
    await sleep(750);
    placeTokens(false);
  }

  function nameOf(item) { return item.name[lang]; }

  // Resolves true/false. Humans see the question; the computer's answer is
  // simulated from how hard the question is.
  async function ask(player, qopts, introText) {
    const q = buildQuestion(pool, qopts.difficulty, used, Math.random, qopts);
    if (!q) return null;
    if (player.computer) {
      // Naami's turn is shown, not hidden: the question appears, she
      // thinks for a moment, then her choice is marked.
      const right = computerAnswersCorrectly(q.difficulty);
      const wrongs = q.options.map((_, i) => i).filter((i) => i !== q.correctIndex);
      const picked = right ? q.correctIndex : wrongs[Math.floor(Math.random() * wrongs.length)];
      const view = el(`
        <div class="lad-overlay" role="dialog" aria-modal="true">
          <div class="lad-card" style="border-color:${player.style.color}">
            <div class="lad-q-who">${tokenSwatch(player, true)}<span>${escapeHtml(player.name)}</span></div>
            <p class="lad-q-meaning">${escapeHtml(q.meaning)}</p>
            <div class="lad-options">${q.options.map((o) => `<button type="button" class="btn btn-secondary lad-option" disabled>${escapeHtml(o)}</button>`).join('')}</div>
            <p class="lad-feedback" data-feedback></p>
          </div>
        </div>`);
      screen.appendChild(view);
      const btns = [...view.querySelectorAll('.lad-option')];
      await hold(3200);
      if (!alive()) { view.remove(); return null; }
      btns[picked].classList.add(right ? 'right' : 'wrong');
      if (!right) btns[q.correctIndex].classList.add('right');
      view.querySelector('[data-feedback]').textContent = right ? t('laddersCorrect') : t('laddersWrong', q.word);
      await hold(2600);
      view.remove();
      return right;
    }
    stats.asked += 1;
    const overlay = el(`
      <div class="lad-overlay" role="dialog" aria-modal="true">
        <div class="lad-card" style="border-color:${player.style.color}">
          <div class="lad-q-who">${tokenSwatch(player, true)}<span>${escapeHtml(player.name)}</span></div>
          <p class="lad-q-meaning">${escapeHtml(q.meaning)}</p>
          <div class="lad-options">${q.options.map((o, i) => `<button type="button" class="btn btn-secondary lad-option" data-i="${i}">${escapeHtml(o)}</button>`).join('')}</div>
          <p class="lad-feedback" data-feedback aria-live="polite"></p>
          <div class="btn-row"><button type="button" class="btn btn-primary" data-continue hidden>${t('laddersContinue')}</button></div>
        </div>
      </div>`);
    screen.appendChild(overlay);
    const optionBtns = [...overlay.querySelectorAll('.lad-option')];
    optionBtns[0]?.focus({ preventScroll: true });
    const picked = await new Promise((resolve) => {
      optionBtns.forEach((b) => b.addEventListener('click', () => resolve(Number(b.dataset.i)), { once: true }));
    });
    const right = picked === q.correctIndex;
    if (right) stats.correct += 1;
    optionBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correctIndex) b.classList.add('right');
      else if (i === picked) b.classList.add('wrong');
    });
    overlay.querySelector('[data-feedback]').textContent = right ? t('laddersCorrect') : t('laddersWrong', q.word);
    const cont = overlay.querySelector('[data-continue]');
    cont.hidden = false;
    cont.focus({ preventScroll: true });
    await new Promise((resolve) => { cont.addEventListener('click', resolve, { once: true }); });
    overlay.remove();
    return right;
  }

  async function finish(winner) {
    rollBtn.disabled = true;
    const humansWon = !winner.computer && winner.index === 0;
    const saved = recordLaddersGame({ won: humansWon, asked: stats.asked, correct: stats.correct }, state.playerName);
    const overlay = el(`
      <div class="lad-overlay" role="dialog" aria-modal="true">
        <div class="lad-card lad-win">
          <div class="lad-sahasrara" aria-hidden="true">${sahasraraSvg(board.chakras.map((c) => c.color))}</div>
          <h2 class="display">${escapeHtml(t('laddersWinTitle', winner.name))}</h2>
          <p class="lad-sahasrara-note">${t('laddersSahasrara')}</p>
          <p>${t('laddersWinBlessing')}</p>
          <p class="stats-note">${t('laddersStats', saved.played, saved.won, saved.correct, saved.asked)}</p>
          <div class="btn-row">
            <button type="button" class="btn btn-primary" data-again>${t('laddersPlayAgain')}</button>
            <button type="button" class="btn btn-secondary" data-menu>${t('back')}</button>
          </div>
        </div>
      </div>`);
    screen.appendChild(overlay);
    overlay.querySelector('[data-again]').addEventListener('click', () => startGame(ctx, config));
    overlay.querySelector('[data-menu]').addEventListener('click', () => showLaddersMenu(ctx));
  }

  // ---- a lotus blossoms for each chakra a player newly reaches

  async function bloom(band, player) {
    const c = board.chakras[band];
    const node = el(`<div class="lad-bloom" aria-hidden="true">${lotusSvg(c.color, Math.min(c.petals, 16), false)}<div class="lad-bloom-who">${escapeHtml(player.name)}</div><div class="lad-bloom-name" style="color:${c.color}">${escapeHtml(c.name[lang])}</div></div>`);
    boardEl.appendChild(node);
    await hold(2600);
    node.remove();
  }
  async function announceChakras(player) {
    const top = chakraOf(player.pos, board);
    while (alive() && bandReached[player.index] < top) {
      const band = ++bandReached[player.index];
      say(t('laddersChakra', player.name, board.chakras[band].name[lang]));
      if (band < board.chakras.length - 1) await bloom(band, player); // the last one blossoms on the win screen
    }
  }

  // ---- the game loop

  (async function loop() {
    while (alive()) {
      const player = players[current];
      renderPlayers();
      scheduleFit();
      const need = board.size - player.pos;
      say(need <= 6 && player.pos > 0 ? t('laddersNeedExact', player.name, need) : t('laddersYourTurn', player.name));
      const roll = await rollFor(player);
      if (roll == null || !alive()) return;
      const target = moveBy(player.pos, roll, board);
      if (target === player.pos) {
        // Exact finish: too big a roll is not played.
        await flash(player, { big: roll, line: t('laddersTooFar', player.name, roll, need), ms: 2600, named: false });
        if (!alive()) return;
        current = (current + 1) % players.length;
        continue;
      }
      await flash(player, { big: roll, line: `${player.pos || t('laddersStartSquare')} → ${target}`, ms: 1500 });
      await walk(player, target);
      if (!alive()) return;
      await announceChakras(player);
      if (!alive()) return;
      const effect = landingEffect(player.pos, board);
      let extraRoll = false;

      if (effect.type === 'win') { await sleep(300); if (alive()) finish(player); return; }

      if (effect.type === 'ladder') {
        const l = board.raw.ladders.find((x) => x.id === effect.id);
        const from = player.pos;
        let climbs = true;
        if (l.ask) {
          // The higher ladders must be deserved: a question first.
          await flash(player, { line: t('laddersDeserve', player.name, nameOf(l)), ms: 2200, named: false });
          if (!alive()) return;
          revealAll = true;
          applyFade();
          const right = await ask(player, { difficulty: l.ask }, '');
          if (!alive()) return;
          revealAll = false;
          applyFade();
          climbs = right !== false;
          if (!climbs) await flash(player, { line: t('laddersNotYet', player.name, nameOf(l)), ms: 2200, named: false });
        }
        if (climbs) {
          await flash(player, { line: t('laddersLadderMsg', player.name, nameOf(l), from, effect.to), ms: 2300, named: false });
          await jump(player, effect.to);
          await announceChakras(player);
        }
        if (!alive()) return;
      } else if (effect.type === 'snake') {
        const s = board.raw.snakes.find((x) => x.id === effect.id);
        const from = player.pos;
        // A snake's bite is only escaped with a hard question and tricky options.
        revealAll = true;
        applyFade();
        const right = await ask(player, { difficulty: 'difficult', confusing: true, strict: true }, t('laddersAvoidBite', nameOf(s)));
        if (!alive()) return;
        if (right) {
          await flash(player, { line: player.computer ? t('laddersComputerEscaped', player.name) : t('laddersEscaped'), ms: 1900, named: false });
          revealAll = false;
          applyFade();
        } else {
          if (player.computer) {
            await flash(player, { line: t('laddersComputerBitten', player.name), ms: 2000, named: false });
            if (!alive()) return;
          }
          await flash(player, { line: t('laddersSnakeMsg', player.name, nameOf(s), from, effect.to), ms: 2300, named: false });
          await jump(player, effect.to);
          revealAll = false;
          applyFade();
        }
      } else if (effect.type === 'nama') {
        // A lotus square can ask anything, from easy to difficult.
        const right = await ask(player, { difficulty: null }, t('laddersNamaSquare'));
        if (!alive()) return;
        if (right) {
          extraRoll = true;
          await flash(player, { line: player.computer ? t('laddersComputerNamaRight', player.name) : t('laddersRollAgain'), ms: 1900, named: false });
        } else if (right === false && player.computer) {
          await flash(player, { line: t('laddersComputerNamaWrong', player.name), ms: 1800, named: false });
        }
      }
      if (!alive()) return;
      if (!extraRoll) current = (current + 1) % players.length;
    }
  }());
}
