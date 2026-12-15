// render.js — everything that touches the DOM: panels, markers, HUD, toast, modal, confetti.
import { LEVELS } from './scenes.js';

export const els = {};
for (const id of [
  'level-tabs', 'mute-btn', 'found-count', 'left-count', 'pips', 'timer-fill', 'timer-text',
  'score-count', 'combo-badge', 'hint-btn', 'hint-count', 'pause-btn', 'restart-btn',
  'panel-left', 'panel-right', 'panel-left-card', 'panel-right-card',
  'scene-name-left', 'scene-name-right', 'toast', 'modal-backdrop', 'modal', 'confetti',
]) {
  els[id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = document.getElementById(id);
}
export const panels = { left: els.panelLeft, right: els.panelRight };

const pct = (v, total) => `${(v / total) * 100}%`;

/** Draw both scene panels and clear old markers. */
export function drawPanels(level) {
  for (const side of ['left', 'right']) {
    panels[side].innerHTML =
      `<svg class="scene" viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${level.paint(side)}</svg>`;
  }
  els.sceneNameLeft.textContent = `${level.emoji} ${level.name}`;
  els.sceneNameRight.textContent = level.tagline;
}

/** Level tabs in the top bar, with earned stars. */
export function drawLevelTabs(game, onPick) {
  els.levelTabs.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const btn = document.createElement('button');
    btn.className = `level-tab${i === game.levelIndex ? ' active' : ''}`;
    const stars = game.bestStars[i] ? `<span class="stars">${'★'.repeat(game.bestStars[i])}</span>` : '';
    btn.innerHTML = `${level.emoji} ${level.name}${stars}`;
    btn.title = `Level ${i + 1} (${i + 1})`;
    btn.addEventListener('click', () => onPick(i));
    els.levelTabs.appendChild(btn);
  });
}

/** Refresh the found counter, pips, timer bar, score and hint button. */
export function drawHud(game) {
  const total = game.level.diffs.length;
  els.foundCount.textContent = `${game.found.size} / ${total}`;
  els.leftCount.textContent = game.leftCount === 1 ? '1 left' : `${game.leftCount} left`;
  els.pips.innerHTML = game.level.diffs
    .map((d) => `<span class="pip${game.found.has(d.id) ? ' on' : ''}"></span>`).join('');
  const frac = Math.max(0, game.timeLeft / game.level.seconds);
  els.timerFill.style.width = `${frac * 100}%`;
  els.timerFill.classList.toggle('low', game.timeLeft <= 15);
  const secs = Math.ceil(game.timeLeft);
  els.timerText.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  els.timerText.classList.toggle('low', game.timeLeft <= 15);
  els.scoreCount.textContent = game.score.toLocaleString('en-US');
  els.comboBadge.hidden = game.combo < 2;
  if (game.combo >= 2) els.comboBadge.textContent = `Combo ×${game.combo}`;
  els.hintCount.textContent = game.hintsLeft;
  els.hintBtn.disabled = game.hintsLeft <= 0 || game.state !== 'playing';
}

/** A gold ring with a check badge on both panels, plus a sparkle burst. */
export function drawFoundMarker(diff) {
  for (const side of ['left', 'right']) {
    const marker = document.createElement('div');
    marker.className = 'marker';
    marker.style.left = pct(diff.x, 480);
    marker.style.top = pct(diff.y, 360);
    panels[side].appendChild(marker);
    for (let i = 0; i < 7; i++) {
      const spark = document.createElement('span');
      spark.className = 'sparkle';
      spark.textContent = '✦';
      spark.style.left = pct(diff.x, 480);
      spark.style.top = pct(diff.y, 360);
      spark.style.color = ['#ffd23f', '#ff8fab', '#2a9d8f'][i % 3];
      const angle = (i / 7) * Math.PI * 2;
      spark.style.setProperty('--dx', `${Math.cos(angle) * 52}px`);
      spark.style.setProperty('--dy', `${Math.sin(angle) * 52}px`);
      panels[side].appendChild(spark);
      setTimeout(() => spark.remove(), 950);
    }
  }
}

/** A red ✕ where a wrong click landed, and a panel shake. */
export function drawMissMark(side, x, y) {
  const mark = document.createElement('div');
  mark.className = 'miss-mark';
  mark.textContent = '✕';
  mark.style.left = pct(x, 480);
  mark.style.top = pct(y, 360);
  panels[side].appendChild(mark);
  setTimeout(() => mark.remove(), 820);
  const card = side === 'left' ? els.panelLeftCard : els.panelRightCard;
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
}

/** A dashed pink ring pulsing around a hinted difference, on both panels. */
export function drawHintRing(diff) {
  for (const side of ['left', 'right']) {
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    ring.style.left = pct(diff.x, 480);
    ring.style.top = pct(diff.y, 360);
    panels[side].appendChild(ring);
    setTimeout(() => ring.remove(), 1650);
  }
}

let toastTimer = null;
export function showToast(text, kind = '') {
  els.toast.textContent = text;
  els.toast.className = kind;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.hidden = true; }, 1900);
}

export function hideModal() { els.modalBackdrop.hidden = true; }

/** Fill and show the modal; buttons wire through data-action clicks handled in main.js. */
export function showModal(html) {
  els.modal.innerHTML = html;
  els.modalBackdrop.hidden = false;
}

const starRow = (stars) =>
  `<div class="big-stars">${[1, 2, 3].map((i) => `<span class="${i <= stars ? '' : 'off'}">★</span>`).join('')}</div>`;

export function startModalHtml(game) {
  const cards = LEVELS.map((level, i) => `
    <button class="level-card" data-action="play" data-level="${i}">
      <span class="lc-emoji">${level.emoji}</span><b>${level.name}</b>
      <span>${level.diffs.length} differences · ${Math.floor(level.seconds / 60)}:${String(level.seconds % 60).padStart(2, '0')}</span>
      <span class="lc-stars">${'★'.repeat(game.bestStars[i])}${'☆'.repeat(3 - game.bestStars[i])}</span>
    </button>`).join('');
  return `
    <div class="modal-emoji">🐱🔍🐶</div>
    <h2>Pip &amp; Momo</h2>
    <p>Two pictures look the same… but they are not!<br>
    Click every sneaky change before the clock runs out.<br>
    Wrong clicks cost 3 seconds — hints are precious.</p>
    <div class="level-cards">${cards}</div>
    <div class="btn-row"><button class="btn-primary" data-action="play" data-level="0">▶ Start the hunt</button></div>`;
}

export function winModalHtml({ level, score, timeBonus, stars, timeLeft, misses, hasNext }) {
  const secs = Math.ceil(timeLeft);
  return `
    <div class="modal-emoji">🎉</div>
    <h2>${level.name} complete!</h2>
    ${starRow(stars)}
    <div class="stat-row">
      <div class="stat"><b>${score.toLocaleString('en-US')}</b><span>Score</span></div>
      <div class="stat"><b>+${timeBonus}</b><span>Time bonus</span></div>
      <div class="stat"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>Time left</span></div>
      <div class="stat"><b>${misses}</b><span>Misses</span></div>
    </div>
    <p>${stars === 3 ? 'Sharp eyes! Pip and Momo are impressed.' : stars === 2 ? 'Great hunting — a cleaner run earns three stars.' : 'You found them all! Try for a faster, cleaner run.'}</p>
    <div class="btn-row">
      <button class="btn-ghost" data-action="replay">↻ Replay</button>
      ${hasNext
        ? '<button class="btn-primary" data-action="next">Next scene ▶</button>'
        : '<button class="btn-primary" data-action="menu">🏆 All scenes done!</button>'}
    </div>`;
}

export function loseModalHtml({ found, total }) {
  return `
    <div class="modal-emoji">⏰</div>
    <h2>Time's up!</h2>
    <p>You found <b>${found} of ${total}</b> differences.<br>The last ${total - found === 1 ? 'one is' : `${total - found} are`} still hiding in the picture…</p>
    <div class="btn-row">
      <button class="btn-ghost" data-action="menu">Scenes</button>
      <button class="btn-primary" data-action="replay">↻ Try again</button>
    </div>`;
}

export function pauseModalHtml() {
  return `
    <div class="modal-emoji">⏸</div>
    <h2>Paused</h2>
    <p>The pictures are waiting. No peeking at the clock!</p>
    <div class="btn-row">
      <button class="btn-ghost" data-action="menu">Scenes</button>
      <button class="btn-primary" data-action="resume">▶ Keep hunting</button>
    </div>`;
}

/** A burst of falling confetti for a level win. */
export function rainConfetti(count = 90) {
  const colors = ['#f2784b', '#ffd23f', '#2a9d8f', '#ff8fab', '#4dabf7', '#c77dff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetto';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    els.confetti.appendChild(piece);
    setTimeout(() => piece.remove(), 5200);
  }
}
