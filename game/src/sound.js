// sound.js — tiny WebAudio synth for finds, misses, hints and fanfares. No audio files.
let ctx = null;
let muted = false;

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { at = 0, dur = 0.16, type = 'sine', gain = 0.16 } = {}) {
  if (muted) return;
  const ac = audio();
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

/** A bright two-note chime; pitch climbs with the combo. */
export function playFind(combo = 1) {
  const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
  tone(base, { dur: 0.14, type: 'triangle', gain: 0.2 });
  tone(base * 1.5, { at: 0.08, dur: 0.22, type: 'triangle', gain: 0.2 });
  tone(base * 2, { at: 0.16, dur: 0.3, gain: 0.1 });
}

/** A soft low buzz for a wrong click. */
export function playMiss() {
  tone(160, { dur: 0.22, type: 'square', gain: 0.06 });
  tone(120, { at: 0.05, dur: 0.26, type: 'square', gain: 0.05 });
}

/** A sparkly arpeggio when a hint rings a difference. */
export function playHint() {
  [880, 1108, 1318, 1760].forEach((f, i) => tone(f, { at: i * 0.07, dur: 0.24, gain: 0.09 }));
}

/** The last-seconds tick. */
export function playTick() { tone(1046, { dur: 0.07, type: 'square', gain: 0.045 }); }

/** Level-complete fanfare. */
export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) =>
    tone(f, { at: i * 0.13, dur: 0.34, type: 'triangle', gain: 0.17 }));
}

/** Time-up descending line. */
export function playLose() {
  [392, 349, 311, 261].forEach((f, i) => tone(f, { at: i * 0.18, dur: 0.34, type: 'triangle', gain: 0.13 }));
}

/** UI click. */
export function playClick() { tone(740, { dur: 0.06, type: 'triangle', gain: 0.07 }); }
