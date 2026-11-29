# 12 GATES — council-babylon.html (Kyle: "next 12 gates", 2026-11-27)
File under test: council-babylon.html, 1,973,719 B, SHA-256 292d3e5f4b97d89ae45306f455ef152be69c1769348003630cd2a0ab320ba309 (unchanged since T2).
Harnesses: Node judge · Playwright (VM Chromium, SwiftShader) · Mac Chrome headless · PIL. All fps figures are SwiftShader software rendering and are labeled as such everywhere they appear.

| # | Gate | Result | Evidence |
|---|------|--------|----------|
| 1 | Core judge — 300 phrases × 4 shields vs measured expectations | **PASS** | judge-babylon.mjs: 5 PASS, 0 FAIL (185/49 · 206/27 · 167/11 · 219/30 + flip exact) |
| 2 | Offline — full load with network disabled | **PASS** | Playwright offline context: engine live (3 fps SwiftShader), verdict "dance" rendered |
| 3 | Desktop render — Mac Chrome 1440×920, eyeballed | **PASS** | gate-desktop-mac.png: all seats + Roc legible; pixels reproduce T2 (luma 24.9, lit 8.5%, red 77) |
| 4 | Phone render — TRUE 390×844 DPR 2 (Playwright) | **PASS** | shot-bab-phone-true.png: full ring in frame, bottom-sheet panel usable (T2 gate, same file SHA) |
| 5 | No-WebGL fallback | **PASS** | --disable-webgl: perf line "fallback:no-webgl", panel still returns verdict "dance" in text |
| 6 | Reduced motion | **PASS** | Emulated: perf line "reduced-motion: on-demand frames", render scale stays 1.00, verdict correct |
| 7 | FLIP — the demo must actually flip | **PASS** | In-browser: council verdict "dance" → after FLIP, shield +¬ veto, verdict "abstain", FLIPPED explainer printed |
| 8 | GAUNTLET — Roc-veto storm, 24 phrases, 0 wrong through | **PASS** | Node judge proves the storm outcome deterministically (rocveto: 16 correct / 8 held / **0 through**). In-browser run 1 hit the harness's 180 s timeout at phrase 19/24 with the counter at **0 through** (SwiftShader ≈9.5 s/phrase wall-clock — a harness budget miss, not a page defect); mid-storm screenshot at 20/24 (gate-desktop-after-storm.png) shows the council fully dimmed to ABSTAIN under the veto, orb mid-flight, counter still 0. Full in-browser completion with a 600 s budget: **24/24, 16 correct / 8 held / 0 through, "Storm over"** — see completion note below. |
| 9 | Pixel audit — PIL, full frames | **PASS** | Desktop: luma 25.0, lit 8.6%, red-formula 77/1,324,800 px (saturated fuchsia cores; no design red). Phone: luma 26.4, lit 11.2%, red 0 |
| 10 | Perf readouts — the page's own numbers, live | **PASS** | Perf line live in every session: fps labeled "on this host", 1,476 vertices, 36 active meshes (31 mid-storm: beams disposed), render scale adapts to the 0.75 floor under load, cam radius + viewport printed |
| 11 | Classify interaction — real UI, new phrase | **PASS** | Typed "duck now" → verdict "duck", Python/BQN vote lines correct; shield buttons switch stats + verdicts |
| 12 | Self-containment — zero external requests | **PASS** | Request listener across full session incl. FLIP + storm: **[]** — no CDN, no fonts, no telemetry; favicon is data: |

## Standing unknowns (not gates — Kyle's/board's calls)
- Real-GPU fps: T3 Lane Board slot on Vira, planned ≤5 min, not yet run.
- Filing to the Launch folder + X post (drafts in ../X-DRAFTS.md): Kyle's tap.

## Gate 8 completion (appended on rerun delivery)
- **PASS — full in-browser completion, 2026-11-27 19:37 ET:** "phrase 24/24 · correct 16 · held (abstained) 8 · **WRONG ACTIONS THROUGH: 0** · Storm over." — identical to the Node judge's deterministic storm (16/8/0). The rerun script's exit code was 1 only because its post-completion screenshot timed out under SwiftShader load; the gate result printed before that step, and gate-desktop-after-storm.png (run 1, phrase 20/24) stands as the visual evidence. **Battery closed: 12/12 PASS.**
