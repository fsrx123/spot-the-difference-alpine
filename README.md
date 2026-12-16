# Emberpine Lodge — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/fsrx123/spot-the-difference-alpine/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/fsrx123/spot-the-difference-alpine/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A cosy alpine cabin at dusk, drawn entirely in code on two canvases. The
pictures look identical — but seven little things have changed: the moon's
phase, a candle on the mantel, the cat's coat, and more. Find them all
before the cocoa goes cold. Three evenings, seven differences each, one
very smug cat.

## How to play

- **Mouse:** click a difference in either picture. Found differences get a
  golden ring and a green tick on both panels.
- **Keyboard:** arrow keys move the ring, `Enter` marks a guess, `H` asks
  for a hint, `R` restarts the round.
- The header always shows the round, how many differences are **still
  hiding**, your score, and the clock. Progress dots under the pictures
  fill in as you find each one.
- Wrong clicks cost 15 points; hints cost bonus. Finishing a round quickly
  with few mistakes earns a time bonus.

## The three evenings

1. **Dusk at the Lodge** — sunset through the window, garland overhead.
2. **Deep Night** — a snowman outside, an owl on the shelf, the lantern out.
3. **First Light** — dawn colours, a blooming plant, a missing mitten.

Each round hides 7 differences chosen from 18 hand-placed changes, so the
cabin rewards a careful eye: check the mantel, the shelf, the window, and
always check the cat.

## Running it

The game is static files with no build step and no network requests. Serve
the `game/` folder with any static HTTP server and open `index.html` in a
desktop browser:

```sh
cd game && python3 -m http.server 8000
# then open http://localhost:8000/
```

## Layout

- `game/index.html` — page, styling, HUD.
- `game/src/scene.js` — paints the cabin interior on canvas.
- `game/src/rounds.js` — round palettes and the 18 difference definitions.
- `game/src/game.js` — state, input, markers, hints, scoring.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game mid-round.

All art is original and drawn in code; no external assets, fonts, or
libraries are loaded. The fireplace flickers, the hint ring pulses, and
the cat sleeps through all of it.
