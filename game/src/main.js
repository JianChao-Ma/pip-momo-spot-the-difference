// main.js — boot, input wiring and the bridge between game rules and rendering.
import { SpotGame } from './game.js';
import { LEVELS } from './scenes.js';
import * as view from './render.js';
import * as sound from './sound.js';

const FIND_LINES = ['Found it!', 'Sharp eyes!', 'There it is!', 'Got one!', 'Nice spot!'];
let findLineAt = 0;

const game = new SpotGame((type, payload) => {
  if (type === 'level-start') {
    view.drawPanels(payload.level);
    view.drawLevelTabs(game, pickLevel);
    view.hideModal();
  } else if (type === 'found') {
    view.drawFoundMarker(payload.diff);
    sound.playFind(payload.combo);
    const line = FIND_LINES[findLineAt++ % FIND_LINES.length];
    view.showToast(
      payload.left === 0 ? 'That was the last one!' : `${line} +${payload.points} · ${payload.left} to go`,
      'good',
    );
  } else if (type === 'miss') {
    sound.playMiss();
    view.showToast('Not there! −3 seconds', 'bad');
  } else if (type === 'hint') {
    view.drawHintRing(payload.diff);
    sound.playHint();
    view.showToast('💡 Look inside the pink ring…');
  } else if (type === 'tick') {
    sound.playTick();
  } else if (type === 'won') {
    sound.playWin();
    view.rainConfetti();
    view.drawLevelTabs(game, pickLevel);
    setTimeout(() => view.showModal(view.winModalHtml(payload)), 650);
  } else if (type === 'lost') {
    sound.playLose();
    setTimeout(() => view.showModal(view.loseModalHtml(payload)), 450);
  } else if (type === 'paused') {
    view.showModal(view.pauseModalHtml());
  } else if (type === 'resumed') {
    view.hideModal();
  }
  view.drawHud(game);
});

function pickLevel(index) {
  sound.playClick();
  game.startLevel(index);
}

/** Convert a click on a panel into 480x360 scene coordinates. */
function panelPoint(event, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 480,
    y: ((event.clientY - rect.top) / rect.height) * 360,
  };
}

for (const side of ['left', 'right']) {
  view.panels[side].addEventListener('click', (event) => {
    if (game.state !== 'playing') return;
    const { x, y } = panelPoint(event, view.panels[side]);
    const before = game.misses;
    game.clickAt(x, y);
    if (game.misses > before) view.drawMissMark(side, x, y);
    view.drawHud(game);
  });
}

view.els.hintBtn.addEventListener('click', () => { game.useHint(); view.drawHud(game); });
view.els.pauseBtn.addEventListener('click', () => {
  if (game.state === 'playing') game.pause();
  else if (game.state === 'paused') game.resume();
});
view.els.restartBtn.addEventListener('click', () => pickLevel(game.levelIndex));
view.els.muteBtn.addEventListener('click', () => {
  sound.setMuted(!sound.isMuted());
  view.els.muteBtn.textContent = sound.isMuted() ? '🔇' : '🔊';
  if (!sound.isMuted()) sound.playClick();
});

/** Modal buttons, delegated: play / next / replay / resume / menu. */
view.els.modal.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  sound.playClick();
  if (action === 'play') game.startLevel(Number(btn.dataset.level));
  else if (action === 'next') game.startLevel(game.levelIndex + 1);
  else if (action === 'replay') game.startLevel(game.levelIndex);
  else if (action === 'resume') game.resume();
  else if (action === 'menu') {
    game.stopTimer();
    game.state = 'ready';
    view.showModal(view.startModalHtml(game));
    view.drawHud(game);
  }
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { game.useHint(); view.drawHud(game); }
  else if (key === 'p' || key === 'escape') {
    if (game.state === 'playing') game.pause();
    else if (game.state === 'paused') game.resume();
  } else if (key === 'r' && game.state !== 'ready') pickLevel(game.levelIndex);
  else if (key === 'm') view.els.muteBtn.click();
  else if (['1', '2', '3'].includes(key)) pickLevel(Number(key) - 1);
  else if (key === 'enter' && game.state === 'ready') game.startLevel(0);
});

/**
 * Screenshot staging (?shot=cover|cafe|camp|win): a real mid-game moment rendered by the
 * game's own code — some differences already ringed, several still hiding, clock mid-run.
 */
function stageShot(name) {
  const shots = {
    cover: { level: 0, found: 3, timeLeft: 96, score: 375 },
    cafe: { level: 1, found: 3, timeLeft: 84, score: 425 },
    camp: { level: 2, found: 4, timeLeft: 71, score: 550 },
    win: { level: 0, found: 6, timeLeft: 58, score: 940 },
  };
  const shot = shots[name];
  if (!shot) return false;
  game.levelIndex = shot.level;
  game.bestStars = [3, 2, 0];
  game.resetLevel(shot.level);
  game.stageForShot(shot.found, shot.timeLeft, shot.score);
  view.drawPanels(game.level);
  view.drawLevelTabs(game, pickLevel);
  game.level.diffs.slice(0, shot.found).forEach((diff) => view.drawFoundMarker(diff));
  view.drawHud(game);
  if (name === 'win') {
    view.showModal(view.winModalHtml({
      level: game.level, score: 940, timeBonus: 290, stars: 3,
      timeLeft: 58, misses: 1, hasNext: true,
    }));
  }
  return true;
}

const shotName = new URLSearchParams(location.search).get('shot');
if (!stageShot(shotName)) {
  view.drawPanels(LEVELS[0]);
  view.drawLevelTabs(game, pickLevel);
  view.drawHud(game);
  view.showModal(view.startModalHtml(game));
}
