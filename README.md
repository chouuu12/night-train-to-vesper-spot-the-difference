# 🚂 The Night Train to Vesper — Spot the Difference

[![make.fun bounty](https://img.shields.io/badge/make.fun-best--spot--the--difference--game-7a3b4f)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game built for the
[make.fun "best spot the difference game" bounty](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400).
It plays offline in a desktop browser from its own static files — no build
step, no network request, no assets: every scene is painted procedurally on
canvas and every sound is a WebAudio chime.

## The journey

Six plates aboard the night train, **10 differences each (60 total)**, with
rising difficulty and time pressure:

1. **Sleeping-Car Corridor** — berth doors, brass lamps, luggage rack
2. **Dining Car** — three laid tables under snowy windows
3. **Luggage Van** — crates, parcels, a bicycle and a sleeping cat
4. **Observation Deck** — rear windows, telescope, star map
5. **Snowy Station Platform** — ten minutes at Vesper
6. **Engine Cab at Dawn** — gauges, levers, furnace glow

## How to play

- Click a difference in **either** picture — found rings appear on both.
- The giant counter shows how many remain; each plate tab shows progress pips.
- A brass **loupe** (2.2×) follows your cursor. Wrong clicks shake the panels
  and cost 5 seconds. Combos multiply your score.
- **Hint** button (or `H`) rings one hiding spot, with a 20-second cooldown.
- Keyboard: arrows/WASD move the reticle, `Enter` marks, `1`–`6` switch plates.

## Run it

```sh
node serve.ts            # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: game/ + screenshots/ + dossier.json
```

## Layout

- `game/index.html`, `game/style.css` — page shell
- `game/src/scene-*.js` — one painted plate per file (props + its 10 differences)
- `game/src/paint-primitives.js` — lamps, suitcases, clocks, people, cats…
- `game/src/game-state.js` — plates, score, combo, timer, hints
- `game/src/markers-and-hud.js` — counter, rings, plate selector, overlays
- `game/src/loupe.js`, `game/src/input-keyboard-mouse.js`, `game/src/audio-chimes.js`
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun kit library, copied unchanged

MIT licensed. All art, names and sounds are original.
