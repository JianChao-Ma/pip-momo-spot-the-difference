// scenes.js — the three hand-drawn scenes and their hidden differences.
// paint(side) renders one 480x360 panel; side 'right' applies every change in diffs[].
// Each diff carries the click target (x, y, r in panel coordinates) and a label for the recap.
import {
  paintCat, paintDog, paintCloud, paintSun, paintTree, paintFlower, paintButterfly,
  paintCake, paintBasket, paintMug, paintMoon, paintStar, paintCampfire, paintLantern, paintOwl,
} from './art.js';

/* ---------------- Level 1: Sunny Picnic ---------------- */
function paintPicnic(side) {
  const R = side === 'right';
  const u = `pic-${side}`;
  const flowers = [
    [36, 338, '#ff8fab'], [66, 312, '#c77dff'], [104, 344, '#ffd23f'], [398, 344, '#ff8fab'],
    [442, 322, '#c77dff'], [416, 296, '#ffffff'], [150, 262, '#ffffff'], [352, 262, '#ffd23f'],
  ].map(([x, y, c]) => paintFlower(x, y, { petal: c, s: 0.85 })).join('');
  const fence = [384, 412, 440, 468].map((x) =>
    `<rect x="${x}" y="206" width="13" height="58" rx="5" fill="#e8d5bd"/><path d="M${x} 212 l6.5 -10 l6.5 10Z" fill="#e8d5bd"/>`).join('')
    + `<rect x="378" y="222" width="102" height="9" rx="4" fill="#dcc39e"/><rect x="378" y="242" width="102" height="9" rx="4" fill="#dcc39e"/>`;
  return `
  <defs>
    <linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd8f7"/><stop offset=".65" stop-color="#c9f0fd"/><stop offset="1" stop-color="#eafaf1"/>
    </linearGradient>
    <pattern id="${u}-check" width="34" height="34" patternUnits="userSpaceOnUse">
      <rect width="34" height="34" fill="#fff7ea"/><rect width="17" height="17" fill="#f2784b"/>
      <rect x="17" y="17" width="17" height="17" fill="#f2784b"/>
    </pattern>
    <clipPath id="${u}-blanket"><polygon points="142,270 350,270 382,344 110,344"/></clipPath>
  </defs>
  <rect width="480" height="360" fill="url(#${u}-sky)"/>
  ${paintSun(408, 62, { face: !R })}
  ${paintCloud(98, 54, 1)}${paintCloud(262, 38, 0.72, '#ffffff', 'cloud-drift-slow')}
  <ellipse cx="60" cy="292" rx="190" ry="86" fill="#a5dd8f"/>
  <ellipse cx="440" cy="300" rx="190" ry="92" fill="#93d47e"/>
  <rect y="282" width="480" height="78" fill="#7cc465"/>
  <ellipse cx="240" cy="352" rx="300" ry="42" fill="#6fb957"/>
  ${fence}
  <ellipse cx="452" cy="272" rx="34" ry="24" fill="#5da85f"/><ellipse cx="428" cy="282" rx="26" ry="18" fill="#4c9450"/>
  <circle cx="444" cy="262" r="4" fill="#ff8fab"/><circle cx="462" cy="276" r="4" fill="#ffd23f"/><circle cx="432" cy="282" r="3.4" fill="#ff8fab"/>
  ${paintTree(78, 294, { s: 1.05, apples: R ? [0, 1, 3, 4] : [0, 1, 2, 3, 4] })}
  <g clip-path="url(#${u}-blanket)">
    <rect x="100" y="262" width="292" height="90" fill="url(#${u}-check)"/>
    <rect x="100" y="262" width="292" height="90" fill="#f2784b" opacity=".08"/>
  </g>
  <polygon points="142,270 350,270 382,344 110,344" fill="none" stroke="#e05d33" stroke-width="3" stroke-linejoin="round"/>
  ${paintBasket(140, 336)}
  ${paintCat(198, 324, { s: 0.95, bow: R ? '#4dabf7' : '#ff7fab' })}
  ${paintDog(314, 326, { s: 0.95, cap: R ? null : '#ffd23f' })}
  ${paintCake(256, 308, { berries: R ? 2 : 3 })}
  <g transform="translate(362,334)">
    <circle r="17" fill="#4dabf7"/><path d="M-17 0 a17 17 0 0 1 34 0Z" fill="#ffd23f"/>
    <path d="M-12 -12 a17 17 0 0 1 24 0 l-5 7 a12 12 0 0 0 -14 0Z" fill="#ff7fab"/>
  </g>
  <g transform="translate(168,346) rotate(-8)">
    <rect x="-21" y="-7" width="42" height="14" rx="3" fill="#2a9d8f"/>
    <rect x="-21" y="-7" width="7" height="14" fill="#1f7a6e"/>
    <path d="M-8 -2 h22 M-8 3 h16" stroke="#d8f3ee" stroke-width="2.4"/>
  </g>
  ${paintButterfly(362, 158, R ? { wing: '#9b5de5', spot: '#f1c0e8' } : { wing: '#f4842c', spot: '#ffd23f' })}
  ${flowers}
  <path d="M22 300 q6 -8 12 0 M40 306 q6 -8 12 0 M428 306 q6 -8 12 0" stroke="#4c9450" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}

/* ---------------- Level 2: Rainy Café ---------------- */
function paintCafe(side) {
  const R = side === 'right';
  const u = `cafe-${side}`;
  const bulbColors = ['#ffd23f', '#ff8fab', '#7bd5c8', '#ffb703', '#c77dff', '#ff8fab', '#ffd23f', '#7bd5c8', '#ffb703'];
  const bulbs = bulbColors.map((c, i) => {
    const x = 42 + i * 49.5;
    const y = 34 + Math.sin((i / (bulbColors.length - 1)) * Math.PI) * 17;
    const off = R && i === 3;
    return `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y}" stroke="#8a6d5c" stroke-width="2.4"/>
      ${off ? '' : `<circle cx="${x}" cy="${y + 6}" r="13" fill="${c}" opacity=".3" class="glow-pulse"/>`}
      <circle cx="${x}" cy="${y + 6}" r="6.4" fill="${off ? '#b8a894' : c}" stroke="rgba(74,52,40,.25)"/>`;
  }).join('');
  const rain = Array.from({ length: 26 }, (_, i) => {
    const x = 66 + (i * 37) % 164, y = 66 + (i * 53) % 150;
    return `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 15}" stroke="#cfe8f5" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>`;
  }).join('');
  const clockHands = R
    ? `<line x1="292" y1="82" x2="279" y2="92" stroke="#4a3428" stroke-width="4.4" stroke-linecap="round"/>
       <line x1="292" y1="82" x2="306" y2="70" stroke="#4a3428" stroke-width="3.2" stroke-linecap="round"/>`
    : `<line x1="292" y1="82" x2="304" y2="92" stroke="#4a3428" stroke-width="4.4" stroke-linecap="round"/>
       <line x1="292" y1="82" x2="292" y2="64" stroke="#4a3428" stroke-width="3.2" stroke-linecap="round"/>`;
  const menuIcon = R
    ? `<path d="M382 162 l4.6 10.6 11.4 1.2 -8.6 7.6 2.6 11.2 -10 -6 -10 6 2.6 -11.2 -8.6 -7.6 11.4 -1.2Z" fill="none" stroke="#ffe9a8" stroke-width="3" stroke-linejoin="round"/>`
    : `<g stroke="#fff7ea" stroke-width="3" fill="none" stroke-linecap="round">
         <path d="M364 188 h36 M368 188 v-12 h28 v12 M368 176 q7 -8 14 0 q7 -8 14 0"/>
         <circle cx="382" cy="162" r="4.4" fill="#ff8fab" stroke="none"/></g>`;
  const umbrella = R
    ? `<path d="M452 206 Q424 238 428 268 Q440 256 452 268 Q464 256 476 268 Q480 238 452 206Z" fill="#4dabf7"/>
       <circle cx="440" cy="238" r="4.6" fill="#fff7ea"/><circle cx="462" cy="230" r="4" fill="#fff7ea"/>
       <circle cx="452" cy="252" r="4.2" fill="#fff7ea"/><circle cx="436" cy="258" r="3.4" fill="#fff7ea"/>`
    : `<path d="M452 206 Q424 238 428 268 Q440 256 452 268 Q464 256 476 268 Q480 238 452 206Z" fill="#e63946"/>
       <path d="M452 206 Q442 234 440 262 Q446 254 452 262 Q458 254 464 262 Q462 234 452 206Z" fill="#fff7ea"/>`;
  return `
  <defs>
    <linearGradient id="${u}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f9e7d2"/><stop offset="1" stop-color="#f3d9ba"/>
    </linearGradient>
    <linearGradient id="${u}-outside" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d94ad"/><stop offset="1" stop-color="#a9c2d4"/>
    </linearGradient>
    <clipPath id="${u}-window"><path d="M58 238 V118 a86 74 0 0 1 172 0 V238Z"/></clipPath>
  </defs>
  <rect width="480" height="360" fill="url(#${u}-wall)"/>
  <rect y="306" width="480" height="54" fill="#c98d5f"/>
  <path d="M0 322 h480 M0 340 h480" stroke="#b07a45" stroke-width="3"/>
  <ellipse cx="205" cy="340" rx="150" ry="17" fill="#e8b4a0"/><ellipse cx="205" cy="340" rx="118" ry="12" fill="#f2c9b8"/>
  <g clip-path="url(#${u}-window)">
    <rect x="58" y="40" width="172" height="200" fill="url(#${u}-outside)"/>
    <rect x="66" y="140" width="42" height="100" fill="#5d748c"/><rect x="116" y="118" width="36" height="122" fill="#6c86a0"/>
    <rect x="186" y="150" width="40" height="90" fill="#5d748c"/>
    ${[76, 92, 126, 140, 196, 212].map((x, i) => `<rect x="${x}" y="${150 + (i % 3) * 26}" width="9" height="12" fill="#ffd98a" opacity=".9"/>`).join('')}
    <circle cx="168" cy="196" r="17" fill="#ffd98a" opacity=".45" class="glow-pulse"/>
    <circle cx="168" cy="196" r="7" fill="#ffe9a8"/><rect x="165.5" y="196" width="5" height="44" fill="#43586c"/>
    <g class="rain-fall">${rain}</g>
    <ellipse cx="120" cy="232" rx="34" ry="5" fill="#d7ecf7" opacity=".65"/>
    <ellipse cx="196" cy="226" rx="24" ry="4" fill="#d7ecf7" opacity=".55"/>
  </g>
  <path d="M58 238 V118 a86 74 0 0 1 172 0 V238" fill="none" stroke="#8a5a3b" stroke-width="9"/>
  <path d="M144 46 V238 M58 150 h172" stroke="#8a5a3b" stroke-width="6"/>
  <rect x="48" y="238" width="192" height="13" rx="5" fill="#a96f36"/>
  <g transform="translate(88,240)">
    <path d="M-15 -6 h30 l-4 22 h-22Z" fill="#d96c47"/><rect x="-17" y="-12" width="34" height="8" rx="3" fill="#c25a38"/>
    <path d="M0 -12 q-16 -18 -24 -14 q4 14 24 14 M0 -12 q2 -22 -6 -30 q12 6 6 30 M0 -12 q16 -16 25 -12 q-5 13 -25 12" fill="#4c9450"/>
    ${R ? '' : `<circle cx="-4" cy="-38" r="7" fill="#ff8fab"/><circle cx="-4" cy="-38" r="3" fill="#ffd23f"/>
    <circle cx="14" cy="-28" r="5.4" fill="#ffb3c6"/><circle cx="14" cy="-28" r="2.4" fill="#ffd23f"/>`}
  </g>
  ${paintCat(196, 242, { s: 0.78, bow: null, eyes: R ? 'open' : 'closed' })}
  <path d="M30 22 Q240 66 450 22" stroke="#8a6d5c" stroke-width="2.6" fill="none"/>
  ${bulbs}
  <g>
    <circle cx="292" cy="82" r="31" fill="#fffaf2" stroke="#8a5a3b" stroke-width="6"/>
    ${[0, 90, 180, 270].map((a) => {
      const rad = (a * Math.PI) / 180;
      return `<circle cx="${292 + Math.sin(rad) * 23}" cy="${82 - Math.cos(rad) * 23}" r="2.8" fill="#8a6d5c"/>`;
    }).join('')}
    ${clockHands}<circle cx="292" cy="82" r="3.6" fill="#e63946"/>
  </g>
  <g>
    <line x1="382" y1="0" x2="382" y2="66" stroke="#8a6d5c" stroke-width="3.4"/>
    <circle cx="382" cy="104" r="34" fill="#ffd98a" opacity=".4" class="glow-pulse"/>
    <path d="M352 96 L366 64 h32 l14 32Z" fill="#2a9d8f"/>
    <ellipse cx="382" cy="96" rx="30" ry="6" fill="#1f7a6e"/>
    <circle cx="382" cy="102" r="8" fill="#ffe9a8"/>
  </g>
  <g>
    <rect x="336" y="150" width="92" height="106" rx="8" fill="#3d4a42" stroke="#8a5a3b" stroke-width="6"/>
    ${menuIcon}
    <path d="M352 206 h60 M352 220 h44 M352 234 h54" stroke="#e8f0e9" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  </g>
  <g>
    <rect x="248" y="294" width="176" height="13" rx="6" fill="#a96f36"/>
    <rect x="262" y="307" width="10" height="42" fill="#8a5a3b"/><rect x="400" y="307" width="10" height="42" fill="#8a5a3b"/>
    <g transform="translate(272,294)">
      <rect x="-3" y="-16" width="6" height="16" fill="#b8c4cc"/><ellipse cx="0" cy="0" rx="20" ry="4.6" fill="#dbe4ea"/>
      <ellipse cx="0" cy="-18" rx="27" ry="6" fill="#eff6ff"/>
      <path d="M-18 -20 q4 -13 18 -13 q14 0 18 13 q-18 6 -36 0Z" fill="#e9b872"/>
      <path d="M-10 -27 q10 -5 20 0" stroke="#c98d4b" stroke-width="3" fill="none"/>
    </g>
    ${paintMug(330, 296, { color: R ? '#2a9d8f' : '#e63946' })}
    ${paintMug(388, 296, { color: '#f4b942' })}
  </g>
  ${paintDog(150, 344, { s: 0.88, cap: null, scarf: '#2a9d8f' })}
  <g>
    ${umbrella}
    <path d="M452 206 v-12 q0 -9 9 -9" stroke="#5b4636" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <path d="M452 262 v62 q0 12 -13 10" stroke="#5b4636" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M436 318 h34 l-4 34 h-26Z" fill="#7a8b99"/><rect x="434" y="312" width="38" height="9" rx="4" fill="#5d748c"/>
  </g>
  <g transform="translate(66,332)">
    <rect x="-24" y="-58" width="9" height="62" rx="4" fill="#8a5a3b"/><rect x="15" y="-58" width="9" height="62" rx="4" fill="#8a5a3b"/>
    <rect x="-26" y="-52" width="52" height="9" rx="4" fill="#a96f36"/><rect x="-26" y="-34" width="52" height="9" rx="4" fill="#a96f36"/>
    <rect x="-28" y="-16" width="56" height="11" rx="5" fill="#d96c47"/>
  </g>`;
}

/* ---------------- Level 3: Starlight Camp ---------------- */
function paintCamp(side) {
  const R = side === 'right';
  const u = `camp-${side}`;
  const starField = [
    [150, 44, 0.7], [196, 96, 0.55], [300, 40, 0.6], [404, 96, 0.7], [446, 44, 0.55],
    [116, 120, 0.5], [330, 118, 0.5], [34, 150, 0.55], [452, 150, 0.5], [226, 30, 0.5],
  ].map(([x, y, s], i) => paintStar(x, y, { s, delay: i * 0.35 })).join('');
  const pine = (x, y, s, fill) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-5" y="-26" width="10" height="28" fill="#4a3428"/>
    <path d="M0 -118 L30 -62 h-60Z" fill="${fill}"/><path d="M0 -92 L36 -34 h-72Z" fill="${fill}"/>
    <path d="M0 -62 L40 -4 h-80Z" fill="${fill}"/></g>`;
  const mallow = R ? '#c98d4b' : '#fff7ea';
  return `
  <defs>
    <linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16224a"/><stop offset=".6" stop-color="#2c3d6e"/><stop offset="1" stop-color="#4a5a8a"/>
    </linearGradient>
  </defs>
  <rect width="480" height="360" fill="url(#${u}-sky)"/>
  ${starField}
  ${R ? '' : paintStar(252, 74, { s: 1.35, fill: '#fff3c4' })}
  ${R ? '' : `<g>
    <path d="M392 34 L338 66" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>
    <path d="M404 26 L352 56" stroke="#ffe9a8" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    ${paintStar(398, 30, { s: 1.1, fill: '#ffffff' })}
  </g>`}
  ${paintMoon(72, 66, { full: R })}
  <path d="M0 238 L86 168 L150 224 L228 158 L306 226 L386 172 L480 240 V360 H0Z" fill="#2e4460"/>
  <path d="M86 168 l16 18 l-16 6 l-14 -8Z M228 158 l15 17 l-15 6 l-13 -8Z" fill="#dbeafe" opacity=".85"/>
  <rect y="292" width="480" height="68" fill="#274b43"/>
  <ellipse cx="250" cy="350" rx="300" ry="40" fill="#1f4038"/>
  ${pine(30, 318, 1.15, '#1d3a34')}${pine(66, 330, 0.85, '#245046')}
  ${pine(452, 322, 1.2, '#1d3a34')}${pine(414, 334, 0.8, '#245046')}
  <path d="M398 196 q30 -14 52 -8" stroke="#4a3428" stroke-width="9" fill="none" stroke-linecap="round"/>
  ${paintOwl(438, 196, { eyes: R ? 'closed' : 'open' })}
  <g>
    <polygon points="96,320 174,196 252,320" fill="#f2784b"/>
    <polygon points="174,196 252,320 206,320" fill="#e05d33"/>
    <polygon points="174,196 96,320 128,320" fill="#f68c5e"/>
    <polygon points="174,244 206,320 142,320" fill="#7a3b1e"/>
    <polygon points="174,244 196,320 174,320" fill="#ffb703" opacity=".9" class="glow-pulse"/>
    <path d="M174 196 V168" stroke="#8a5a3b" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M174 168 l30 8 l-30 9Z" fill="${R ? '#2a9d8f' : '#e63946'}"/>
    <path d="M96 320 L56 334 M252 320 L288 338" stroke="#d9c6ac" stroke-width="3"/>
    <circle cx="56" cy="334" r="4" fill="#d9c6ac"/><circle cx="288" cy="338" r="4" fill="#d9c6ac"/>
  </g>
  <ellipse cx="330" cy="344" rx="118" ry="15" fill="#33524a"/>
  ${paintLantern(126, 346, { lit: !R })}
  <g transform="translate(226,342)">
    <rect x="-17" y="-34" width="34" height="36" rx="11" fill="#4dabf7"/>
    <rect x="-17" y="-34" width="34" height="13" rx="6" fill="#3a86c8"/>
    <rect x="-10" y="-18" width="20" height="15" rx="5" fill="#ffd23f"/>
  </g>
  ${paintCat(272, 338, { s: 0.9, bow: '#ff7fab', scarf: '#ff8fab' })}
  <path d="M292 306 L316 284" stroke="#8a5a3b" stroke-width="3.6" stroke-linecap="round"/>
  <rect x="308" y="270" width="17" height="15" rx="6" fill="${mallow}" transform="rotate(-38 316 277)"/>
  ${paintCampfire(344, 330, { flame: R ? 0.68 : 1, logs: R ? 2 : 3 })}
  ${paintDog(412, 340, { s: 0.9, cap: null, scarf: '#f4b942' })}
  <path d="M392 310 L366 290" stroke="#8a5a3b" stroke-width="3.6" stroke-linecap="round"/>
  <rect x="356" y="276" width="16" height="14" rx="6" fill="#fff7ea" transform="rotate(38 364 283)"/>
  <circle class="firefly" cx="150" cy="286" r="3" fill="#ffe9a8"/>
  <circle class="firefly" style="animation-delay:1.4s" cx="300" cy="240" r="2.6" fill="#ffe9a8"/>
  <circle class="firefly" style="animation-delay:2.2s" cx="70" cy="250" r="2.4" fill="#ffe9a8"/>`;
}

export const LEVELS = [
  {
    id: 'picnic', name: 'Sunny Picnic', emoji: '🧺', seconds: 150, paint: paintPicnic,
    tagline: 'A blanket, a cake, and six little changes',
    diffs: [
      { id: 'sun-face', x: 408, y: 62, r: 40, label: "The sun lost its smile" },
      { id: 'apple', x: 122, y: 174, r: 32, label: 'An apple vanished from the tree' },
      { id: 'bow', x: 214, y: 244, r: 30, label: "Momo's bow turned blue" },
      { id: 'cap', x: 314, y: 238, r: 36, label: "Pip's cap is gone" },
      { id: 'berry', x: 273, y: 266, r: 28, label: 'A strawberry left the cake' },
      { id: 'butterfly', x: 362, y: 158, r: 32, label: 'The butterfly changed colour' },
    ],
  },
  {
    id: 'cafe', name: 'Rainy Café', emoji: '☕', seconds: 140, paint: paintCafe,
    tagline: 'Warm lights, wet windows, seven changes',
    diffs: [
      { id: 'bulb', x: 190, y: 57, r: 28, label: 'One string light went out' },
      { id: 'clock', x: 292, y: 82, r: 36, label: 'The clock tells a new time' },
      { id: 'menu', x: 382, y: 178, r: 30, label: 'The menu doodle became a star' },
      { id: 'plant', x: 86, y: 202, r: 30, label: "The plant's flowers disappeared" },
      { id: 'cat-eyes', x: 196, y: 192, r: 32, label: 'Momo woke up' },
      { id: 'mug', x: 330, y: 278, r: 30, label: 'The red mug turned teal' },
      { id: 'umbrella', x: 452, y: 240, r: 36, label: 'The umbrella swapped stripes for dots' },
    ],
  },
  {
    id: 'camp', name: 'Starlight Camp', emoji: '⛺', seconds: 130, paint: paintCamp,
    tagline: 'Campfire glow and eight sneaky changes',
    diffs: [
      { id: 'moon', x: 72, y: 66, r: 40, label: 'The crescent moon grew full' },
      { id: 'big-star', x: 252, y: 74, r: 28, label: 'The brightest star is missing' },
      { id: 'shooting-star', x: 366, y: 50, r: 34, label: 'The shooting star faded' },
      { id: 'flag', x: 188, y: 176, r: 28, label: 'The tent flag turned teal' },
      { id: 'owl', x: 438, y: 160, r: 34, label: 'The owl fell asleep' },
      { id: 'lantern', x: 126, y: 320, r: 30, label: 'The lantern went dark' },
      { id: 'mallow', x: 316, y: 277, r: 26, label: "Momo's marshmallow toasted" },
      { id: 'fire', x: 344, y: 286, r: 42, label: 'The campfire burned lower' },
    ],
  },
];
