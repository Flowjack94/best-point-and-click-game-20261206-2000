# Mira and the Tide Lantern

![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Flowjack94/best-point-and-click-game-20261206-2000/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Flowjack94/best-point-and-click-game-20261206-2000/reward.svg)

A complete, original point and click game that plays offline in a desktop
browser from static files. All art is painted in code on a 2D canvas —
no external assets, no network requests.

**The story:** Dusk falls over a stilt pier. Mira must light the tide
lantern before the night ferry arrives. Talk to old fisherman Pak Darman,
find the oil can, oil the rusted lantern, unlock its hatch with the brass
key, and light it — then watch the ferry come in.

**How to play:** Click anywhere to walk. Click a hotspot to use it —
Mira walks over and answers at once. Hover a hotspot to see what it is.
Use the oil can and the brass key from the inventory strip at the bottom.

**Features**

- Painted dusk scene: sunset sky, sea, wooden pier, lantern post
- Click-to-move character with walk animation
- Three usable hotspots: Pak Darman (an NPC who remembers your progress),
  the rusted lantern post, and a wooden crate
- Dialogue box with speaker names; dialogue changes after every step
- Inventory strip with two objects: brass key and oil can
- Story-driven chained puzzle, no random combining
- WebAudio sounds made with oscillators in code — no sound files
- Four screenshots in `screenshots/`, real renders of the game

**Play it:** serve `game/` with any static HTTP server and open
`index.html`, e.g. `node serve.ts` or `python3 -m http.server` inside
`game/`.

**Hand-in:** `main.ts` (Node 22, standard library only) copies `game/`
and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes
`/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

Made for the make.fun bounty
[Make the best point and click game](https://make.fun).
