# Pip & Momo — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/JianChao-Ma/pip-momo-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/JianChao-Ma/pip-momo-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built for the [make.fun](https://make.fun) bounty "Make the best spot the difference game".

A cozy spot-the-difference game for the desktop browser. Pip the puppy and Momo the cat
star in three hand-drawn scenes — a sunny picnic, a rainy café and a starlight camp.
Each scene hides 6–8 sneaky changes between the original picture and its twin: a sun
that lost its smile, a clock telling a new time, a lantern gone dark. Click a change in
either picture to ring it before the clock runs out. Wrong clicks cost 3 seconds, finds
in quick succession build a combo, and three hints per scene pulse a ring around a
hiding difference. Every picture is procedural SVG drawn by the game's own code — no
image files, no libraries, no network requests — and every sound is synthesized with
WebAudio.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Node.js 22.18 or later. The game itself is plain static files under `game/`; any static
HTTP server can serve it, and it plays fully offline.

Hand-in (copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to play

- Click a difference in **either** picture. Found changes get a gold ring on both sides.
- The counter and pips track how many remain; the bar is your time.
- Wrong click: −3 seconds and your combo resets.
- Finds within 6 seconds of each other grow a combo worth bonus points.
- `H` hint (3 per scene) · `P` pause · `R` restart · `M` mute · `1`/`2`/`3` pick a scene.
- Finish fast and clean for three stars.

## Layout

- `game/index.html` — page chrome: top bar, HUD, twin panels, modal.
- `game/src/art.js` — procedural SVG painters for Pip, Momo and the props.
- `game/src/scenes.js` — the three scenes and their hidden differences.
- `game/src/game.js` — rules: timer, scoring, combo, hints, stars.
- `game/src/render.js` — DOM rendering: panels, markers, HUD, modal, confetti.
- `game/src/sound.js` — WebAudio synth for chimes, buzzes and fanfares.
- `game/src/main.js` — boot and input wiring.
- `main.ts` — hand-in program; `vendor/makefun-game.ts` is the kit library, unchanged.
- `screenshots/` — real renders of the game (first by name is the cover).

MIT licensed; see `LICENSE`.
