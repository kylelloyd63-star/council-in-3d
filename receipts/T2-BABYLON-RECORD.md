# T2 — THE COUNCIL, REBUILT IN BABYLON.JS (Kyle's ruling 2026-11-26 09:59 ET: "Settled")

Deliverable: `council-babylon.html` — 1,973,719 B, SHA-256 292d3e5f4b97d89ae45306f455ef152be69c1769348003630cd2a0ab320ba309
The three.js original (`../council-3d.html`) is untouched and remains the fallback.

## What changed
- **Engine:** three.js r160 (CDN, dead offline) → **Babylon.js 9.38**, tree-shaken with esbuild from @babylonjs/core (entry: `shake/entry.js`) to a 1,921,983 B IIFE and **inlined into the single file** (zero `</script` sequences in the bundle, checked). Full UMD was 8,928,008 B — the shake is 4.6× smaller. **Plays offline from a double-click. T0 gap 1 CLOSED.**
- **Finish (T0 gap 2 CLOSED):** Babylon GlowLayer (0.45) + DefaultRenderingPipeline bloom (threshold 0.8, weight 0.32) + ACES tone mapping, exposure 1.0 — the finish is the engine's own, per Kyle's Babylon framing. Two tuning rounds from screenshots: v1 nuclear (point light 900 in Babylon's units + double glow), v2 blue-saturated disc + white specular hotspots (StandardMaterial default specular is white — now blacked on gems/crystal/Roc), v3 shipped.
- **Core:** extracted **verbatim** from council-3d.html by build-babylon.mjs. `judge-babylon.mjs`: **5/5 PASS exact** (185/49 · 206/27 · 167/11 · 219/30 + flip) and storm counts identical (6/5/0/7 wrong-through). The measured brain did not move.
- **Frame cost (gap 3 CLOSED):** live perf line — fps labeled "on this host", total vertices (1,476), active meshes (36), render scale, camera radius, viewport. Adaptive resolution: hardware scaling steps toward a 0.75 render-scale floor when fps < 28 (it correctly floored under SwiftShader), back up above 55.
- **Phone (gap 4 CLOSED):** panel is a bottom sheet ≤38vh; camera fit solves portrait properly (radius = 23/aspect, cap raised to 56). Verified at **true 390×844 DPR 2 via Playwright** (VM Chromium, SwiftShader) — Mac headless Chrome clamps window width to 500 (its perf line read vp 500×701), which is why the first "phone" shots lied; recorded so no lane trusts them again.
- **Texture churn (gap 5 CLOSED):** one DynamicTexture per seat created once, redrawn in place per vote; beams disposed on rebuild.
- **Reduced motion / no-WebGL (gap 6 CLOSED):** prefers-reduced-motion renders on demand only; engine failure drops to a CSS-gradient stage with the panel fully functional (votes + verdicts in text).
- **Touch (gap 7 CLOSED):** tapping a tower/gem pulses that seat and re-states its vote (PointerEventTypes picking).

## Build trap found (worth every lane's time)
`String.replace(placeholder, bigString)` **mangles the replacement** when it contains `$&`, `$'`, `` $` `` sequences — minified Babylon does. v1 shipped with a corrupted bundle and a dead stage ("__BABYLON_JS__ is not defined" once error surfacing was added). Fix: replacer functions `() => bundle`. The scene script now also surfaces engine errors into the perf line instead of dying silent.

## Measured (final file)
- Desktop gate: Mac Chrome headless, SwiftShader, 1440×920 — shot-bab-desktop.png, eyeballed clean: all 8 seats + Roc stone legible, votes correct ("don't dance": 6 dance, C# + ¬ abstain, verdict dance).
- Phone gate: Playwright true 390×844 DPR 2 — shot-bab-phone-true.png, eyeballed clean: full ring in frame, bottom sheet usable.
- Pixels (PIL, full frames): desktop mean luma **25.0** (three.js build: 15.4 — the finish roughly doubles stage light without blowing out), lit fraction 8.6%; phone luma 26.4, lit 11.2%. Red-formula (r>g+50 ∧ r>b+50 ∧ r>110): desktop **77 px of 1,324,800**, phone **0** — those 77 are the saturated cores of the palette's own fuchsia (#e879f9) gems under ACES; there is no red anywhere in the design. (A hand-rolled PNG decoder used mid-build reported inflated luma/red numbers — caught by PIL cross-check; its eyeball-based tuning conclusions stood, its numbers are discarded.)
- fps: 2–5 on SwiftShader software rendering (labeled as such on the page). **Real-GPU fps: UNKNOWN** — the T3 Lane Board slot on Vira is the only honest route and has not been run for this lane.

## Scores (mine, pre-Kyle-verdict)
Finish 8/10 · Motion life 7/10 · Measured honesty 10/10 · Viewport truth 9/10 · Offline robustness 10/10 · Interaction 7/10 · Core integrity 10/10 (unchanged, judge-exact)

## Open
- T3 GPU board run (≤5 min slot, planned: load page on Vira, read fps at 1440p + gauntlet run) — not yet requested from the board.
- Launch-folder filing + X drafts (in ../X-DRAFTS.md) still await Kyle's tap. Nothing posted, nothing deployed.
