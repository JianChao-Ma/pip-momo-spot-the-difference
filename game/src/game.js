// game.js — pure game state and rules: timer, scoring, combo, hints, stars.
// No DOM here; render.js draws what this module reports through callbacks.
import { LEVELS } from './scenes.js';

export const MISS_TIME_PENALTY = 3;      // seconds lost on a wrong click
export const MISS_SCORE_PENALTY = 25;
export const HINT_SCORE_COST = 50;
export const HINTS_PER_LEVEL = 3;
export const COMBO_WINDOW_MS = 6000;     // finds closer than this grow the combo
export const FIND_BASE_POINTS = 100;

export class SpotGame {
  constructor(onEvent) {
    this.onEvent = onEvent;              // (type, payload) => void
    this.levelIndex = 0;
    this.bestStars = LEVELS.map(() => 0);
    this.totalScore = 0;
    this.resetLevel(0);
  }

  get level() { return LEVELS[this.levelIndex]; }
  get remaining() { return this.level.diffs.filter((d) => !this.found.has(d.id)); }
  get leftCount() { return this.remaining.length; }

  resetLevel(index) {
    this.levelIndex = index;
    this.found = new Set();
    this.timeLeft = this.level.seconds;
    this.score = 0;
    this.misses = 0;
    this.hintsLeft = HINTS_PER_LEVEL;
    this.combo = 0;
    this.lastFindAt = 0;
    this.state = 'ready';                // ready | playing | paused | won | lost
    this.timerId = null;
  }

  startLevel(index) {
    this.stopTimer();
    this.resetLevel(index);
    this.state = 'playing';
    this.startTimer();
    this.onEvent('level-start', { level: this.level });
  }

  startTimer() {
    this.stopTimer();
    let last = performance.now();
    this.timerId = setInterval(() => {
      const now = performance.now();
      if (this.state === 'playing') {
        this.timeLeft -= (now - last) / 1000;
        if (this.timeLeft <= 5.05 && Math.ceil(this.timeLeft) !== Math.ceil(this.timeLeft + (now - last) / 1000)) {
          this.onEvent('tick', { timeLeft: this.timeLeft });
        }
        if (this.timeLeft <= 0) {
          this.timeLeft = 0;
          this.state = 'lost';
          this.stopTimer();
          this.onEvent('lost', { found: this.found.size, total: this.level.diffs.length });
        }
        this.onEvent('time', { timeLeft: this.timeLeft });
      }
      last = now;
    }, 100);
  }

  stopTimer() {
    if (this.timerId) clearInterval(this.timerId);
    this.timerId = null;
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.onEvent('paused', {});
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.onEvent('resumed', {});
  }

  /** A click at panel coordinates (x, y). Returns the diff found, or null for a miss. */
  clickAt(x, y) {
    if (this.state !== 'playing') return null;
    const hit = this.remaining.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
    if (!hit) {
      this.misses += 1;
      this.combo = 0;
      this.score = Math.max(0, this.score - MISS_SCORE_PENALTY);
      this.timeLeft = Math.max(0, this.timeLeft - MISS_TIME_PENALTY);
      this.onEvent('miss', { x, y, misses: this.misses });
      if (this.timeLeft <= 0) {
        this.state = 'lost';
        this.stopTimer();
        this.onEvent('lost', { found: this.found.size, total: this.level.diffs.length });
      }
      return null;
    }
    const now = performance.now();
    this.combo = now - this.lastFindAt <= COMBO_WINDOW_MS ? this.combo + 1 : 1;
    this.lastFindAt = now;
    const points = FIND_BASE_POINTS + (this.combo - 1) * 25;
    this.score += points;
    this.found.add(hit.id);
    this.onEvent('found', { diff: hit, points, combo: this.combo, left: this.leftCount });
    if (this.leftCount === 0) this.winLevel();
    return hit;
  }

  /** Spend a hint: rings one unfound difference. Returns it, or null when out of hints. */
  useHint() {
    if (this.state !== 'playing' || this.hintsLeft <= 0 || this.leftCount === 0) return null;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - HINT_SCORE_COST);
    const diff = this.remaining[Math.floor(Math.random() * this.remaining.length)];
    this.onEvent('hint', { diff, hintsLeft: this.hintsLeft });
    return diff;
  }

  winLevel() {
    this.state = 'won';
    this.stopTimer();
    const timeBonus = Math.round(this.timeLeft) * 5;
    this.score += timeBonus;
    this.totalScore += this.score;
    const stars = this.starsEarned();
    this.bestStars[this.levelIndex] = Math.max(this.bestStars[this.levelIndex], stars);
    this.onEvent('won', {
      level: this.level, score: this.score, timeBonus, stars,
      timeLeft: this.timeLeft, misses: this.misses,
      hasNext: this.levelIndex < LEVELS.length - 1,
    });
  }

  starsEarned() {
    const frac = this.timeLeft / this.level.seconds;
    if (frac >= 0.38 && this.misses <= 2) return 3;
    if (frac >= 0.16 && this.misses <= 5) return 2;
    return 1;
  }

  /** Stage a mid-game moment for screenshots: some diffs found, clock and score set. */
  stageForShot(foundCount, timeLeft, score) {
    this.stopTimer();
    this.level.diffs.slice(0, foundCount).forEach((d) => this.found.add(d.id));
    this.timeLeft = timeLeft;
    this.score = score;
    this.combo = 2;
    this.state = 'playing';
  }
}
