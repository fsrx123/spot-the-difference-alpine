// Emberpine Lodge game state and input.
// Click a difference in either panel, or move the ring with the arrow keys
// and press Enter. H asks for a hint, R restarts the round.

import { ROUNDS, DIFFS, PANEL_W, PANEL_H } from './rounds.js';
import { drawScene } from './scene.js';

const left = document.getElementById('leftCanvas');
const right = document.getElementById('rightCanvas');
const roundLabel = document.getElementById('roundLabel');
const remainingLabel = document.getElementById('remainingLabel');
const scoreLabel = document.getElementById('scoreLabel');
const timeLabel = document.getElementById('timeLabel');
const dotsEl = document.getElementById('dots');
const messageEl = document.getElementById('message');
const banner = document.getElementById('banner');
const bannerTitle = document.getElementById('bannerTitle');
const bannerText = document.getElementById('bannerText');
const bannerButton = document.getElementById('bannerButton');

const state = {
  round: 0,
  found: new Set(),
  score: 0,
  mistakes: 0,
  hints: 0,
  startedAt: performance.now(),
  finished: false,
  hintId: null,
  hintUntil: 0,
  wrongAt: null,
  wrongUntil: 0,
  ring: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
};

function round() { return ROUNDS[state.round]; }
function remaining() { return round().diffs.length - state.found.size; }

function say(text) { messageEl.textContent = text; }

function refreshHud() {
  roundLabel.textContent = `${state.round + 1} / ${ROUNDS.length}`;
  remainingLabel.textContent = String(remaining());
  scoreLabel.textContent = String(state.score);
  dotsEl.innerHTML = '';
  for (const id of round().diffs) {
    const d = document.createElement('span');
    d.className = 'dot' + (state.found.has(id) ? ' found' : '');
    dotsEl.appendChild(d);
  }
}

function startRound(index, keepScore) {
  state.round = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hints = 0;
  state.finished = false;
  state.hintId = null;
  state.startedAt = performance.now();
  if (!keepScore) state.score = 0;
  banner.style.display = 'none';
  say(`${round().title}: seven little changes are hiding in the lodge.`);
  refreshHud();
}

function drawPanel(canvas, changed, t) {
  const ctx = canvas.getContext('2d');
  drawScene(ctx, round(), changed, t);
  // Found markers: a golden ring and tick on both pictures.
  for (const id of state.found) {
    const d = DIFFS[id];
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,234,0.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 + 4, 0, Math.PI * 2); ctx.stroke();
    const bx = d.x + d.r * 0.62, by = d.y - d.r * 0.62;
    ctx.fillStyle = '#2e8a5c';
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
  }
  // Hint pulse.
  if (state.hintId && performance.now() < state.hintUntil) {
    const d = DIFFS[state.hintId];
    const pulse = 1 + Math.sin(t * 7) * 0.14;
    ctx.strokeStyle = '#7ad3f7';
    ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  // Wrong-click ripple.
  if (state.wrongAt && performance.now() < state.wrongUntil) {
    const { x, y } = state.wrongAt;
    ctx.strokeStyle = 'rgba(224,90,60,0.95)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 10); ctx.lineTo(x + 10, y + 10);
    ctx.moveTo(x + 10, y - 10); ctx.lineTo(x - 10, y + 10);
    ctx.stroke();
  }
  // Keyboard ring.
  if (state.ring.visible) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#c94f30';
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 23.5, 0, Math.PI * 2); ctx.stroke();
  }
}

function frame(now) {
  const t = now / 1000;
  drawPanel(left, new Set(), t);
  drawPanel(right, new Set(round().diffs), t);
  if (!state.finished) {
    const secs = Math.floor((now - state.startedAt) / 1000);
    timeLabel.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  }
  requestAnimationFrame(frame);
}

function finishRound() {
  state.finished = true;
  const secs = Math.floor((performance.now() - state.startedAt) / 1000);
  const bonus = Math.max(0, 300 - secs * 2 - state.mistakes * 25 - state.hints * 40);
  state.score += bonus;
  refreshHud();
  const last = state.round === ROUNDS.length - 1;
  bannerTitle.textContent = last ? 'The lodge is yours!' : 'Round complete!';
  bannerText.textContent = last
    ? `Every difference found across all three evenings. Final score ${state.score} — the cat approves.`
    : `All seven found in ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} with ${state.mistakes} wrong clicks. Bonus +${bonus}.`;
  bannerButton.textContent = last ? 'Play again' : 'Next round';
  banner.style.display = 'flex';
}

function guess(x, y) {
  if (state.finished) return;
  for (const id of round().diffs) {
    if (state.found.has(id)) continue;
    const d = DIFFS[id];
    if (Math.hypot(x - d.x, y - d.y) <= d.r) {
      state.found.add(id);
      state.score += 100;
      if (state.hintId === id) state.hintId = null;
      say(`Found it — ${d.name.toLowerCase()}. ${remaining()} still hiding.`);
      refreshHud();
      if (remaining() === 0) finishRound();
      return;
    }
  }
  state.mistakes += 1;
  state.score = Math.max(0, state.score - 15);
  state.wrongAt = { x, y };
  state.wrongUntil = performance.now() + 650;
  say('Not there — the lodge keeps its secret. (−15)');
  refreshHud();
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

for (const canvas of [left, right]) {
  canvas.addEventListener('click', (event) => {
    const p = panelPoint(canvas, event);
    state.ring = { x: p.x, y: p.y, visible: false };
    guess(p.x, p.y);
  });
}

function hint() {
  if (state.finished) return;
  const hidden = round().diffs.filter((id) => !state.found.has(id));
  if (!hidden.length) return;
  state.hintId = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintUntil = performance.now() + 2600;
  state.hints += 1;
  say('A blue ring flickers near something that changed…');
}

document.getElementById('hintButton').addEventListener('click', hint);
document.getElementById('restartButton').addEventListener('click', () => startRound(state.round, true));
bannerButton.addEventListener('click', () => {
  if (state.round === ROUNDS.length - 1) startRound(0, false);
  else startRound(state.round + 1, true);
});

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 6 : 18;
  const moves = {
    ArrowLeft: [-step, 0], ArrowRight: [step, 0],
    ArrowUp: [0, -step], ArrowDown: [0, step],
  };
  if (moves[event.key]) {
    event.preventDefault();
    state.ring.visible = true;
    state.ring.x = Math.min(PANEL_W - 8, Math.max(8, state.ring.x + moves[event.key][0]));
    state.ring.y = Math.min(PANEL_H - 8, Math.max(8, state.ring.y + moves[event.key][1]));
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (state.ring.visible) guess(state.ring.x, state.ring.y);
  } else if (event.key === 'h' || event.key === 'H') {
    hint();
  } else if (event.key === 'r' || event.key === 'R') {
    startRound(state.round, true);
  }
});

// Screenshot presets: ?shot=1..4 stages a mid-round moment for the cover
// and dossier images. Normal play ignores the parameter.
function applyShotPreset() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  const presets = {
    1: { round: 0, found: 3, score: 300, secs: 74 },
    2: { round: 1, found: 4, score: 1150, secs: 96 },
    3: { round: 2, found: 2, score: 1900, secs: 51 },
    4: { round: 0, found: 5, score: 500, secs: 132, hint: true },
  };
  const preset = presets[shot];
  if (!preset) return false;
  startRound(preset.round, false);
  state.found = new Set(round().diffs.slice(0, preset.found));
  state.score = preset.score;
  state.startedAt = performance.now() - preset.secs * 1000;
  if (preset.hint) {
    state.hintId = round().diffs[preset.found];
    state.hintUntil = performance.now() + 60 * 60 * 1000;
  }
  say(`Found ${preset.found} of 7 — ${remaining()} still hiding in the lodge.`);
  refreshHud();
  return true;
}

if (!applyShotPreset()) startRound(0, false);
requestAnimationFrame(frame);
