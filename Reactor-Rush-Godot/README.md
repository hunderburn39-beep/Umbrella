# Reactor Rush V5.3 — Godot (WebGL)

Graphics front-end in **Godot 4.3** (Compatibility renderer → WebGL 2). The rules, the maths and the house reserve
are **not** reimplemented: the Web export loads `Reactor-Rush/engine/engine.js` (Reactoonz 2 rules, independent rounds)
through `web/rr_bridge.js` (credited win `round2(win × bet)`), and Godot only draws the frames it returns.

- `scripts/main.gd` — layout over the approved artwork (landscape 1920×1080, portrait 1080×1920), HUD, round playback, info screen with the rules.
- `scripts/board.gd` — 7×7 board in the frame opening, drop-in, win highlight, explosions with particles, cascades.
- `scripts/block_fx.gd` — 2×2 / 3×3 giant wilds (Energoon, Gargantoon) drawn as one animated block; splits burst and pop in.
- `scripts/quantum_panel.gd`, `scripts/fluct_panel.gd` — animated reactor panels (original design).
- `scripts/sfx.gd` — music (`assets/audio/quantum_arcade.mp3`) and synthesised effects.
- `assets/` — images extracted from the approved skin, Fira Sans (SIL OFL, `assets/fonts/OFL-FiraSans.txt`).

Outside the Web export there is no engine: the editor shows a preview board and pays nothing.

Info screen: rules, paytable with the board artwork, custom horizontal background (V3.3 layout, kept in the browser), replacement music (.mp3, session only).
Test mode for the automatic browser test only: `?rrtest_garg=1` (Quantumeter levels 8/14/20/26, label MODO DE TESTE on screen).

**Build:** workflow `.github/workflows/reactor-rush-godot-web.yml` (branch `reactor-rush-paytable-validation`) exports with
Godot 4.3 headless, copies `engine.js` and `rr_bridge.js` next to `index.html`, and tests the build in Chromium
(SwiftShader WebGL 2). Download the artifact `reactor-rush-godot-web` and serve the folder over HTTP
(`python3 -m http.server`), it does not run from `file://`. Nothing is published to `main` or GitHub Pages.
