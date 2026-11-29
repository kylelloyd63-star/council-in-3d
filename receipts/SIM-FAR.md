# SIM-FAR — Heptagon combination round 2 (2026-11-24)

Kyle's order: "simulate farther in many directions, you can use Vira if it has
the headroom, consider other combinations of this and three.js and the other
languages that i had you test in any other chat and if it wins change to
flames and cash."

## Vira headroom — checked, NOT used
Read-only via the direct SSH route: RTX 5080 **13,966 / 16,303 MiB used**
(Glimmer + Kimi resident, 28% util), RAM 34.7 / 63.3 GB free. ~2.3 GB of GPU
is not headroom for anything honest; the claw stays untouched. All sims ran
on the VM; the winner is browser-side. (Same reading three other lanes got
today — the fleet agrees with itself.)

## Part 1 — ensemble directions, MEASURED (sim_far.mjs, full 300 judge set)
Round 1 had already tried: symbol seat / double seat (null), symbol veto
(68.7/9.0), C# duo (71.3/9.7), HYBRID2 (73.0/10.0). New directions, all run
today against real artifacts (council mirrors 6× 300/300 + Uiua 271/300
disclosed; Rust predictions generated live from the real Rust binary;
Roc predictions = the Roc lane's own roc-out.txt, summary-verified):

| direction | acc | wrong-action | verdict |
|---|---|---|---|
| N1 council + Roc veto (all) | 55.7% | **3.7%** | safest shield in the lab; accuracy pays |
| N2 council + Roc veto (cues) | 68.7% | 9.0% | = symbol veto, convergent |
| N3 hybrid2 + Roc veto (all) | 58.3% | 4.3% | safety appliance, not a brain |
| N4 hybrid2 + Roc veto (cues) | 73.0% | 10.0% | null — hybrid2 already does it |
| N5 dissent protocol (cue→C#) | 68.7% | 9.0% | = veto results again |
| N6 diversity vote (clones = 1) | 61.0% | 18.7% | WORSE — amplifies Uiua's wildness |
| N7 council retrained on aug-336 | 63.0% | 14.7% | better council, still not the ceiling |
| N8 N7 + symbol veto | 68.0% | 9.3% | converges to the same wall |
| N9 council + Rust hybrid seat | 61.0% | 17.3% | another clone — ceremony, measured |
| N10 hybrid2 + Rust-disagree veto | 73.0% | 10.0% | null |
| N11 two-key (hybrid2 + cue gates) | 73.0% | 10.0% | null |
| BOUND oracle {H2, ¬, C#, Roc} | 78.7% | 4.3% | headroom exists ONLY via a per-phrase router — training one on this set would be leakage; not a deliverable |

**Finding: the ensemble space is exhausted.** Every road converges to
68.7/9.0 (veto family) or 73.0/10.0 (hybrid2). The honest council ceiling
is hybrid2; the honest safety extreme is the Roc veto at 3.7% wrong-action.
The far value was never another vote — it is putting the measured shields
in someone's hands, in 3D.

## Part 2 — combination matrix, scored /40 on receipted evidence
(Evidence / Playable / Novelty / Build-honesty)

| # | combination | score |
|---|---|---|
| 1 | **Heptagon × Three.js × ¬ × Roc — THE COUNCIL IN 3D + GAUNTLET** | **37** |
| 2 | Chamber 3D plain (no shields, no gauntlet) | 34 |
| 3 | Rust GLASSBRAIN Signal Sculpture × Council votes | 32 |
| 4 | Mojo incremental re-judge × Three.js constellation pattern | 31 |
| 5 | Uiua rank-3 stack × council-as-pressure | 29 |
| 6 | Proof Caravan 3D (Idris law × fuzz) | 28 |
| 7 | Duel 3D (census race, real timings) | 28 |
| 8 | Roc-veto safety appliance (corporate) | 27 |
| 9 | Relay 3D (Life through 7 hands) | 27 |
| 10 | Koka resuming-handler × Chamber | 26 |
| 11 | Rust hybrid seat (measured null, N9) | 22 |
| 12 | Diversity vote (measured worse, N6) | 21 |

Excluded per Kyle's standing rulings: Flix (dropped), Carbon (watch-list).
Gleam/V not scored — no classifier evidence in this domain.

## Winner — THE COUNCIL IN 3D + GAUNTLET, 37/40 🔥💸
Tops this lane's field and its round-1 best manifestation (DON'T test,
9/10). Honest context: ties GlassBrain S1 (37), sits one under the day's
38s (Idris ACTION 7, Uiua rank-3 stack). It wins THIS lane's round.

**Built:** `council-3d.html` (45,370 B, SHA-256 b74dfafe…) — eight seats in
a ring (7 engines + ¬ Symbol), the Roc rules as a veto stone at the gate,
a verdict crystal, four shields (Council 61.7/16.3 · +¬ veto 68.7/9.0 ·
+Roc veto 55.7/3.7 · Hybrid2 73.0/10.0), the FLIP demo ("don't dance":
council DANCE → ¬ veto ABSTAIN), and the GAUNTLET: a 24-phrase storm of
real judge phrases where wrong actions visibly hit the crystal.

**Verified (P3):**
- Node judge on the page's own extracted core: **5/5 PASS** — all four
  shield modes reproduce the measured full-300 numbers EXACTLY
  (185/49 · 206/27 · 167/11 · 219/30); flip phrase exact.
- Storm outcomes (page core, deterministic): council 6 wrong-through ·
  ¬ veto 5 · **Roc veto 0** · hybrid2 7 (typo-heavy slice — the page cites
  full-300 stats on its HUD, the storm is live play, both labeled).
- Mac Chrome render gate: pass 1 framing defects (camera/labels) fixed;
  shot3.png clean — all seats + vote labels + verdict legible, HUD receipts
  in frame. Known nit: Java/C# seats sit partly behind the HUD panel at
  the default angle; the panel lists every vote in text, nothing is hidden.
- Sanities inside sim_far.mjs: Roc file reproduces its own summary
  (177/11), Rust predictions reproduce the binary's eval (214/29),
  hybrid2 control reproduces 219/30.

**Debts:** Three.js r160 via CDN (shared lab debt). The Roc seat is a JS
mirror — parity 300/300 vs the Roc binary, proven by the Roc lane, and
the page says so. NOTHING POSTED/SENT.
