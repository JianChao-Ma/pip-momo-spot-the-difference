// art.js — procedural SVG painters for Pip the puppy, Momo the cat and scene props.
// Every painter returns an SVG fragment string; scenes.js composes them. No image files.

/** Momo the white cat, sitting. (x, y) is the ground point under her, s scales her ~92px height. */
export function paintCat(x, y, { s = 1, bow = '#ff7fab', eyes = 'open', scarf = null, flip = false } = {}) {
  const eyePair = eyes === 'closed'
    ? `<path d="M-13 -58 q5 5 10 0 M3 -58 q5 5 10 0" stroke="#4a3428" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : `<circle cx="-8" cy="-59" r="3.6" fill="#3a86c8"/><circle cx="8" cy="-59" r="3.6" fill="#e09a2b"/>
       <circle cx="-6.8" cy="-60.4" r="1.2" fill="#fff"/><circle cx="9.2" cy="-60.4" r="1.2" fill="#fff"/>`;
  const bowSvg = bow ? `
    <g transform="translate(17,-84) rotate(18)">
      <path d="M0 0 L-13 -7 Q-16 0 -13 7 Z" fill="${bow}"/><path d="M0 0 L13 -7 Q16 0 13 7 Z" fill="${bow}"/>
      <circle r="4.2" fill="${bow}" stroke="rgba(0,0,0,.12)"/>
    </g>` : '';
  const scarfSvg = scarf ? `
    <path d="M-19 -40 Q0 -31 19 -40 L17 -29 Q0 -21 -17 -29 Z" fill="${scarf}"/>
    <rect x="9" y="-31" width="10" height="21" rx="4" fill="${scarf}"/>` : '';
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
    <path class="tail-wag" d="M20 -8 Q44 -14 42 -36" stroke="#f3e9dc" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M20 -8 Q44 -14 42 -36" stroke="#e5d5bf" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="0 26 7 40" opacity=".8"/>
    <g class="breathe">
      <ellipse cx="0" cy="-24" rx="27" ry="26" fill="#fffaf2"/>
      <ellipse cx="0" cy="-16" rx="16" ry="15" fill="#fff1de"/>
      <ellipse cx="-17" cy="-3" rx="10" ry="5.5" fill="#fffaf2"/><ellipse cx="17" cy="-3" rx="10" ry="5.5" fill="#fffaf2"/>
      <circle cx="-19" cy="-3.5" r="2.2" fill="#ffb3c6"/><circle cx="19" cy="-3.5" r="2.2" fill="#ffb3c6"/>
      <path d="M-24 -76 L-27 -96 L-8 -84 Z" fill="#fffaf2"/><path d="M24 -76 L27 -96 L8 -84 Z" fill="#fffaf2"/>
      <path d="M-21.5 -79 L-23.5 -90 L-13 -82.5 Z" fill="#ffb3c6"/><path d="M21.5 -79 L23.5 -90 L13 -82.5 Z" fill="#ffb3c6"/>
      <circle cx="0" cy="-62" r="27" fill="#fffaf2"/>
      <path d="M-6 -88 q2 -7 6 -8 M3 -88 q4 -6 8 -6" stroke="#e5d5bf" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${eyePair}
      <path d="M-2.6 -51 h5.2 l-2.6 3.4 Z" fill="#ff8fab"/>
      <path d="M0 -47.6 q-1 4 -6 3.4 M0 -47.6 q1 4 6 3.4" stroke="#4a3428" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="-17" cy="-50" rx="6" ry="3.8" fill="#ffc2d1" opacity=".85"/>
      <ellipse cx="17" cy="-50" rx="6" ry="3.8" fill="#ffc2d1" opacity=".85"/>
      <path d="M-27 -54 l-11 -2 M-27 -48 l-11 2 M27 -54 l11 -2 M27 -48 l11 2" stroke="#d9c6ac" stroke-width="1.8" stroke-linecap="round"/>
      ${scarfSvg}${bowSvg}
    </g>
  </g>`;
}

/** Pip the orange puppy, sitting. (x, y) is the ground point, s scales his ~92px height. */
export function paintDog(x, y, { s = 1, cap = '#ffd23f', scarf = null, tongue = true, flip = false } = {}) {
  const capSvg = cap ? `
    <path d="M-25 -76 A25 25 0 0 1 25 -76 Z" fill="${cap}"/>
    <ellipse cx="0" cy="-75" rx="29" ry="6" fill="${cap}"/>
    <circle cx="0" cy="-99" r="5" fill="#fff3e0"/>
    <circle cx="-11" cy="-86" r="3.4" fill="#fff3e0" opacity=".85"/><circle cx="12" cy="-83" r="2.6" fill="#fff3e0" opacity=".85"/>` : '';
  const scarfSvg = scarf ? `
    <path d="M-20 -40 Q0 -31 20 -40 L18 -28 Q0 -20 -18 -28 Z" fill="${scarf}"/>
    <rect x="-19" y="-31" width="10" height="22" rx="4" fill="${scarf}"/>` : '';
  const tongueSvg = tongue ? `<path d="M-5 -42 h10 v7 a5 5 0 0 1 -10 0 Z" fill="#ff8fab"/>` : '';
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
    <path class="tail-wag" d="M21 -9 Q42 -10 45 -28" stroke="#f0a35e" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g class="breathe">
      <ellipse cx="0" cy="-24" rx="28" ry="26" fill="#f6b26b"/>
      <ellipse cx="0" cy="-15" rx="16" ry="15" fill="#fff1de"/>
      <ellipse cx="-18" cy="-3" rx="10.5" ry="5.5" fill="#f6b26b"/><ellipse cx="18" cy="-3" rx="10.5" ry="5.5" fill="#f6b26b"/>
      <path d="M-25 -82 Q-40 -70 -34 -44 Q-26 -38 -21 -52 Q-18 -70 -25 -82Z" fill="#d97e36"/>
      <path d="M25 -82 Q40 -70 34 -44 Q26 -38 21 -52 Q18 -70 25 -82Z" fill="#d97e36"/>
      <circle cx="0" cy="-62" r="28" fill="#f6b26b"/>
      <ellipse cx="13" cy="-72" rx="10" ry="8" fill="#fff1de" opacity=".9"/>
      <ellipse cx="0" cy="-50" rx="15" ry="11" fill="#fff1de"/>
      <circle cx="-10" cy="-64" r="3.8" fill="#4a3428"/><circle cx="10" cy="-64" r="3.8" fill="#4a3428"/>
      <circle cx="-8.8" cy="-65.4" r="1.3" fill="#fff"/><circle cx="11.2" cy="-65.4" r="1.3" fill="#fff"/>
      <path d="M-16 -73 q5 -3 10 -1 M6 -74 q5 -2 10 1" stroke="#b96a28" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-55" rx="5.4" ry="4" fill="#4a3428"/>
      <path d="M0 -51 v4 M0 -47 q-6 5 -11 1 M0 -47 q6 5 11 1" stroke="#4a3428" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      ${tongueSvg}
      <ellipse cx="-19" cy="-52" rx="6" ry="3.8" fill="#ffb08a" opacity=".9"/>
      <ellipse cx="19" cy="-52" rx="6" ry="3.8" fill="#ffb08a" opacity=".9"/>
      ${scarfSvg}${capSvg}
    </g>
  </g>`;
}

/** A puffy cloud centred on (x, y). */
export function paintCloud(x, y, s = 1, fill = '#ffffff', cls = 'cloud-drift') {
  return `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}" fill="${fill}" opacity=".95">
    <ellipse cx="0" cy="0" rx="34" ry="16"/><ellipse cx="-22" cy="5" rx="22" ry="12"/>
    <ellipse cx="23" cy="5" rx="24" ry="13"/><ellipse cx="2" cy="-9" rx="22" ry="14"/>
  </g></g>`;
}

/** The sun; face=true gives it a smile, face=false plain rays. */
export function paintSun(x, y, { face = true } = {}) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const x1 = Math.cos(a) * 36, y1 = Math.sin(a) * 36, x2 = Math.cos(a) * 47, y2 = Math.sin(a) * 47;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ffb703" stroke-width="5" stroke-linecap="round"/>`;
  }).join('');
  const faceSvg = face ? `
    <circle cx="-10" cy="-3" r="3.4" fill="#8a5a00"/><circle cx="10" cy="-3" r="3.4" fill="#8a5a00"/>
    <path d="M-9 7 q9 8 18 0" stroke="#8a5a00" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="-17" cy="5" rx="5.5" ry="3.4" fill="#ff9e5e" opacity=".8"/><ellipse cx="17" cy="5" rx="5.5" ry="3.4" fill="#ff9e5e" opacity=".8"/>` : '';
  return `<g transform="translate(${x},${y})">${rays}<circle r="31" fill="#ffd23f" stroke="#ffb703" stroke-width="3"/>${faceSvg}</g>`;
}

/** A round-canopy tree with apples; apples lists which of the five spots carry fruit. */
export function paintTree(x, y, { s = 1, apples = [0, 1, 2, 3, 4], canopy = '#5da85f', dark = '#4c9450' } = {}) {
  const spots = [[-38, -118], [6, -138], [42, -112], [-14, -96], [28, -82]];
  const fruit = spots.map(([ax, ay], i) => apples.includes(i)
    ? `<circle cx="${ax}" cy="${ay}" r="7" fill="#e63946"/><path d="M${ax} ${ay - 7} q3 -5 7 -5" stroke="#4c9450" stroke-width="2.4" fill="none"/><circle cx="${ax - 2.4}" cy="${ay - 2.4}" r="2" fill="#ffb3ab"/>`
    : '').join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 0 Q-6 -52 -13 -78 L13 -78 Q7 -50 10 0 Z" fill="#8a5a3b"/>
    <path d="M-4 -44 Q-30 -58 -40 -76 M5 -52 Q28 -64 38 -80" stroke="#8a5a3b" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="-42" cy="-96" r="34" fill="${canopy}"/><circle cx="42" cy="-96" r="34" fill="${canopy}"/>
    <circle cx="0" cy="-122" r="42" fill="${canopy}"/><circle cx="-20" cy="-84" r="30" fill="${dark}"/>
    <circle cx="24" cy="-86" r="29" fill="${dark}"/><circle cx="0" cy="-104" r="34" fill="${canopy}"/>
    <circle cx="-30" cy="-128" r="7" fill="#ffffff" opacity=".18"/><circle cx="18" cy="-140" r="5" fill="#ffffff" opacity=".18"/>
    ${fruit}
  </g>`;
}

/** A five-petal flower on a stem; (x, y) is the ground point. */
export function paintFlower(x, y, { petal = '#ff8fab', center = '#ffd23f', s = 1 } = {}) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    return `<circle cx="${(Math.cos(a) * 7).toFixed(1)}" cy="${(-26 + Math.sin(a) * 7).toFixed(1)}" r="6" fill="${petal}"/>`;
  }).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0 0 Q2 -14 0 -24" stroke="#4c9450" stroke-width="3" fill="none"/>
    <path d="M0 -12 q-10 -2 -12 -10 q10 0 12 10 M1 -9 q10 -3 11 -11 q-10 1 -11 11" fill="#5da85f"/>
    ${petals}<circle cx="0" cy="-26" r="4.6" fill="${center}"/>
  </g>`;
}

/** A butterfly with two-tone wings, centred on (x, y). */
export function paintButterfly(x, y, { wing = '#f4842c', spot = '#ffd23f' } = {}) {
  return `<g transform="translate(${x},${y})"><g class="butterfly-bob">
    <ellipse cx="-13" cy="-8" rx="13" ry="9" fill="${wing}" transform="rotate(-28 -13 -8)"/>
    <ellipse cx="13" cy="-8" rx="13" ry="9" fill="${wing}" transform="rotate(28 13 -8)"/>
    <ellipse cx="-11" cy="7" rx="10" ry="7.5" fill="${wing}" opacity=".82" transform="rotate(24 -11 7)"/>
    <ellipse cx="11" cy="7" rx="10" ry="7.5" fill="${wing}" opacity=".82" transform="rotate(-24 11 7)"/>
    <circle cx="-14" cy="-9" r="3.6" fill="${spot}"/><circle cx="14" cy="-9" r="3.6" fill="${spot}"/>
    <ellipse cx="0" cy="0" rx="3.6" ry="13" fill="#4a3428"/>
    <path d="M-2 -12 q-7 -8 -12 -8 M2 -12 q7 -8 12 -8" stroke="#4a3428" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="-14" cy="-20" r="2.4" fill="#4a3428"/><circle cx="14" cy="-20" r="2.4" fill="#4a3428"/>
  </g></g>`;
}

/** A strawberry layer cake on a plate; berries = strawberries on top (0–3). */
export function paintCake(x, y, { berries = 3 } = {}) {
  const berryAt = [[-17, -40], [0, -45], [17, -40]];
  const fruit = berryAt.slice(0, berries).map(([bx, by]) => `
    <path d="M${bx} ${by} q7 1 6 8 q-1 7 -6 10 q-5 -3 -6 -10 q-1 -7 6 -8Z" fill="#e63946"/>
    <path d="M${bx - 5} ${by + 1} q5 -5 10 0 q-5 3 -10 0Z" fill="#4c9450"/>`).join('');
  return `<g transform="translate(${x},${y})">
    <ellipse cx="0" cy="2" rx="42" ry="8" fill="#dbeafe"/><ellipse cx="0" cy="0" rx="42" ry="8" fill="#eff6ff"/>
    <rect x="-30" y="-30" width="60" height="28" rx="5" fill="#f7c8a0"/>
    <rect x="-30" y="-19" width="60" height="7" fill="#fff1de"/>
    <path d="M-30 -30 h60 v6 q-7 9 -14 1 q-6 10 -15 2 q-8 9 -16 1 q-7 8 -15 0 Z" fill="#fff7ea"/>
    ${fruit}
  </g>`;
}

/** A woven picnic basket with a baguette peeking out. */
export function paintBasket(x, y) {
  return `<g transform="translate(${x},${y})">
    <path d="M-26 -34 Q0 -62 26 -34" stroke="#b07a45" stroke-width="6" fill="none"/>
    <rect x="8" y="-52" width="13" height="34" rx="6.5" fill="#e9b872" transform="rotate(24 14 -35)"/>
    <path d="M11 -46 l7 4 M9 -37 l7 4" stroke="#c98d4b" stroke-width="2.4"/>
    <path d="M-32 -34 h64 l-6 36 a6 6 0 0 1 -6 5 h-40 a6 6 0 0 1 -6 -5 Z" fill="#c98d4b"/>
    <path d="M-31 -22 h62 M-29 -10 h58" stroke="#a96f36" stroke-width="3.4"/>
    <path d="M-16 -34 l3 40 M0 -34 v41 M16 -34 l-3 40" stroke="#a96f36" stroke-width="3.4"/>
    <rect x="-34" y="-39" width="68" height="9" rx="4.5" fill="#b07a45"/>
    <path d="M-20 -39 q4 -12 14 -12 q-1 10 -14 12 M20 -39 q-4 -12 -14 -12 q1 10 14 12" fill="#fff7ea"/>
  </g>`;
}

/** A steaming mug; (x, y) is its base centre. */
export function paintMug(x, y, { color = '#e63946', steam = true } = {}) {
  const steamSvg = steam ? `
    <path class="steam-rise" d="M-7 -34 q-4 -7 0 -13 q4 -6 0 -12" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path class="steam-rise" style="animation-delay:1.2s" d="M7 -34 q-4 -7 0 -13 q4 -6 0 -12" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x},${y})">${steamSvg}
    <path d="M17 -24 q15 2 12 12 q-2 9 -13 8" stroke="${color}" stroke-width="6" fill="none"/>
    <path d="M-18 -28 h36 l-3 26 a6 6 0 0 1 -6 5 h-18 a6 6 0 0 1 -6 -5 Z" fill="${color}"/>
    <ellipse cx="0" cy="-28" rx="18" ry="4.6" fill="#6f4e37"/>
    <path d="M0 -19 c-6 -7 -15 -1 -8 6 l8 6 8 -6 c7 -7 -2 -13 -8 -6Z" fill="#fff7ea"/>
  </g>`;
}

/** A crescent or full moon centred on (x, y). */
export function paintMoon(x, y, { full = false } = {}) {
  if (full) {
    return `<g transform="translate(${x},${y})">
      <circle r="34" fill="#ffe9a8" opacity=".28"/><circle r="27" fill="#ffedb3"/>
      <circle cx="-9" cy="-6" r="5" fill="#f2d98c"/><circle cx="10" cy="8" r="6.5" fill="#f2d98c"/><circle cx="13" cy="-12" r="3.6" fill="#f2d98c"/>
      <circle cx="-8" cy="2" r="2.6" fill="#8a6d2f"/><circle cx="8" cy="2" r="2.6" fill="#8a6d2f"/>
      <path d="M-6 10 q6 5 12 0" stroke="#8a6d2f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x},${y})">
    <circle r="34" fill="#ffe9a8" opacity=".22"/>
    <path d="M16 -26 A30 30 0 1 0 16 26 A23 23 0 1 1 16 -26Z" fill="#ffedb3"/>
    <circle cx="-14" cy="-4" r="2.6" fill="#8a6d2f"/>
    <path d="M-20 8 q5 4 10 1" stroke="#8a6d2f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`;
}

/** A four-point sparkle star centred on (x, y). */
export function paintStar(x, y, { s = 1, fill = '#ffe9a8', cls = 'twinkle', delay = 0 } = {}) {
  return `<path class="${cls}" style="animation-delay:${delay}s" transform="translate(${x},${y}) scale(${s})"
    d="M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11Z" fill="${fill}"/>`;
}

/** A campfire with logs and layered flames; flame scales the fire, logs counts the front logs. */
export function paintCampfire(x, y, { flame = 1, logs = 3 } = {}) {
  const logSvg = [[-30, 2, -14], [30, 2, 14], [0, 8, 0]].slice(0, logs).map(([lx, ly, rot]) =>
    `<g transform="translate(${lx},${ly}) rotate(${rot})"><rect x="-26" y="-6" width="52" height="12" rx="6" fill="#8a5a3b"/><circle cx="26" cy="0" r="6" fill="#d9a066"/><circle cx="26" cy="0" r="3" fill="#b07a45"/></g>`).join('');
  return `<g transform="translate(${x},${y})">
    <ellipse cx="0" cy="6" rx="58" ry="15" fill="#ffb703" opacity=".2" class="glow-pulse"/>
    ${logSvg}
    <g transform="scale(${flame})"><g class="flame-flicker">
      <path d="M0 -74 Q26 -40 20 -14 Q15 4 0 4 Q-15 4 -20 -14 Q-26 -40 0 -74Z" fill="#f4842c"/>
      <path d="M0 -54 Q17 -32 13 -13 Q10 1 0 1 Q-10 1 -13 -13 Q-17 -32 0 -54Z" fill="#ffb703"/>
      <path d="M0 -34 Q10 -20 8 -9 Q6 0 0 0 Q-6 0 -8 -9 Q-10 -20 0 -34Z" fill="#ffe9a8"/>
    </g></g>
    <circle class="firefly" cx="-24" cy="-52" r="2.6" fill="#ffd23f"/>
    <circle class="firefly" style="animation-delay:1.1s" cx="20" cy="-66" r="2.2" fill="#ffd23f"/>
    <circle class="firefly" style="animation-delay:2s" cx="6" cy="-84" r="1.9" fill="#ffe9a8"/>
  </g>`;
}

/** A glowing lantern; lit=false leaves it dark. (x, y) is its base. */
export function paintLantern(x, y, { lit = true } = {}) {
  const glow = lit ? `<circle cx="0" cy="-24" r="30" fill="#ffd23f" opacity=".3" class="glow-pulse"/>` : '';
  const core = lit
    ? `<path class="flame-flicker" d="M0 -36 Q8 -26 6 -18 Q4 -12 0 -12 Q-4 -12 -6 -18 Q-8 -26 0 -36Z" fill="#ffb703"/>`
    : `<path d="M0 -30 v14" stroke="#8a6d5c" stroke-width="3" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y})">${glow}
    <path d="M-9 -46 Q0 -58 9 -46" stroke="#5b4636" stroke-width="3.4" fill="none"/>
    <rect x="-13" y="-46" width="26" height="7" rx="3" fill="#5b4636"/>
    <rect x="-12" y="-39" width="24" height="32" rx="5" fill="${lit ? '#fff3c4' : '#cfd8dc'}" opacity=".92"/>
    ${core}
    <rect x="-14" y="-7" width="28" height="7" rx="3" fill="#5b4636"/>
  </g>`;
}

/** An owl perched facing forward; eyes 'open' or 'closed'. (x, y) is the perch point. */
export function paintOwl(x, y, { eyes = 'open' } = {}) {
  const eyeSvg = eyes === 'closed'
    ? `<path d="M-15 -34 q5 5 10 0 M5 -34 q5 5 10 0" stroke="#4a3428" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="-10" cy="-35" r="7.5" fill="#fff7ea"/><circle cx="10" cy="-35" r="7.5" fill="#fff7ea"/>
       <circle cx="-10" cy="-35" r="3.6" fill="#4a3428"/><circle cx="10" cy="-35" r="3.6" fill="#4a3428"/>
       <circle cx="-8.8" cy="-36.4" r="1.2" fill="#fff"/><circle cx="11.2" cy="-36.4" r="1.2" fill="#fff"/>`;
  return `<g transform="translate(${x},${y})">
    <path d="M-22 -52 L-15 -40 M22 -52 L15 -40" stroke="#7a5c48" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="0" cy="-27" rx="23" ry="27" fill="#9c7a5c"/>
    <ellipse cx="0" cy="-16" rx="14" ry="16" fill="#e8d5bd"/>
    <path d="M-8 -24 q4 4 8 0 q4 4 8 0 M-8 -14 q4 4 8 0 q4 4 8 0" stroke="#c9ab87" stroke-width="2.4" fill="none"/>
    <path d="M-23 -34 q-6 16 3 28 M23 -34 q6 16 -3 28" stroke="#7a5c48" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${eyeSvg}
    <path d="M-4 -26 h8 l-4 6 Z" fill="#f4a259"/>
    <path d="M-10 0 v5 M-4 0 v5 M4 0 v5 M10 0 v5" stroke="#f4a259" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
