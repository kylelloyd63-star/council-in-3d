# Move 2 extension (Gate 4) — P3: SEALED at n=300

Gate 4 of the Council road-to-10 (poke round 2). Purpose: enlarge Move 2
from n=100 to n=300 to seal P3, whose persona conditional both-wrong rate
at n=100 was 87.5% (14/16) with bootstrap CI [68.75%, 100%] — the point
estimate cleared the pre-registered 70% bar, the interval did not
(Gate 2 hardening verdict: SHAKY). This gate enlarges the sample; it does
not re-argue, re-bar, or re-define anything.

## Headline verdict — P3: SEALED

| P3 arm | n=100 | n=300 |
|---|---|---|
| Persona both-wrong (analyst wrong → both other personas wrong) | 87.5% (14/16), CI [68.75%, 100%] | **89.2% (33/37), CI [78.3%, 97.5%]** |
| Cross-family both-wrong (Qwen-neutral wrong → both other families wrong) | 46.7% (7/15), CI [20.0%, 72.7%] | **51.4% (18/35), CI [34.5%, 68.0%]** |

Seal criterion (stated in `move2x_stats.py` before the combined stats were
run): persona CI95 lower bound > 70% AND cross-family materially lower
(point gap ≥ 10 pts AND cross CI95 upper bound < persona CI95 lower
bound). At n=300: persona lower bound **78.3%** clears the bar by 8.3 pts;
cross upper bound **68.0%** sits below it — the two intervals are disjoint;
the point gap is **37.8 pts**. **P3 is SEALED.** The conditional base grew
16 → 37 (persona) and 15 → 35 (cross-family), and both point estimates
moved *toward* their n=100 values' story, not away from it: persona
overlap rose slightly (87.5 → 89.2%), cross-family overlap rose too
(46.7 → 51.4%) — the separation survives honest enlargement.

## All four predictions at n=300 (original pre-registered bars)

| # | Prediction | Result at n=300 | Verdict |
|---|---|---|---|
| P1 | Persona agreement exceeds cross-family by ≥15 pts | 96.8% vs 49.8% → gap **47.0 pts**, CI **[42.7, 51.4]** | **HOLDS** |
| P2 | Persona-council gain ≤2 pts AND diverse-council gain ≥3 pts | persona gain **+0.3 pts** ✓; diverse gain **+2.0 pts** ✗ | **FAILS** |
| P3 | Persona error overlap ≥70%, cross-family materially lower | 89.2% vs 51.4%, CIs disjoint | **HOLDS — SEALED** |
| P4 | Veto cuts wrong ≥3× at ≤20 pts accuracy cost | wrong **44 → 7 (6.3×)** ✓; accuracy cost **41.0 pts** ✗ | **FAILS** |

Score at n=300: **2 of 4 hold — the same two as at n=100.** Enlargement
changed no verdict's direction; it hardened the two that held and
confirmed the two that failed. Notes on the failures, unchanged in
character from n=100:

- **P2** failed by 1.0 pt on its diverse half (gain +2.0 vs ≥3 bar; at
  n=100 it was 0.0). The diverse council (0.707) still sits far below its
  best member (Qwen-neutral, 0.883) because the near-chance seat
  (OLMo-2-1B, 0.373) keeps forming majorities and forcing 1–1–1
  abstentions (44 of 300). The persona half behaved exactly as predicted:
  the persona council (0.880) adds +0.3 pts over its best persona and
  still trails the same model with no persona at all (0.883).
- **P4** failed on cost again, at nearly the identical exchange rate
  (41.0 pts at n=300 vs 42.0 at n=100): with a weak third seat, 2–1
  splits are the norm (160 of 300 diverse votes), so vetoing them vetoes
  the council. The veto economics are regime-dependent — that is now a
  twice-measured result, not a small-sample wobble.

## Seats at n=300 (300 items each, 1,800 calls, zero unparseable)

| Seat | Accuracy | Wrong | Abstain |
|---|---|---|---|
| qwen_analyst | 0.877 | 37 | 0 |
| qwen_intuitive | 0.877 | 37 | 0 |
| qwen_skeptic | 0.870 | 39 | 0 |
| qwen_neutral | 0.883 | 35 | 0 |
| smollm2_neutral | 0.687 | 94 | 0 |
| olmo_neutral | 0.373 | 188 | 0 |

Councils: PERSONA 0.880 (264 correct / 35 wrong / 1 abstain);
DIVERSE 0.707 (212 / 44 / 44). Veto overlay on diverse: 160 vetoed
(123 correct + 37 wrong), wrong 44 → 7, accuracy 0.707 → 0.297.

## Amendment record (frozen before any extension inference)

`move2x-manifest.json` (SHA-256 `0d4e548e…`), built by
`move2x_build_manifest.py`: the extension is shuffle positions **101–300
of the same seed-20261127 shuffle** of the same 2,365 clean ARC-Easy
items, reconstructed with the original builder's own `normalize` code.
Before the manifest was written, the reconstruction was verified:
**positions 1–100 reproduce `move2-manifest.json` item-for-item, every
field** (2,376 records / 2,365 clean, matching the original counts). The
original 600 calls in `move2-raw.jsonl` were reused untouched; extension
calls went only to `move2x-raw.jsonl` (SHA-256 `afa61aa5…`). No bars,
seats, personas, prompts, generation settings, or the veto rule changed —
all were copied verbatim from the original manifest.

## Execution notes (disclosed, not hidden)

- **Same everything per call:** llama.cpp b12823 `llama-server`, CPU only
  on this VM, `-t 4 -c 2048 --jinja -ngl 0`, each GGUF's embedded chat
  template, temperature 0, max 8 tokens, identical system/user prompts.
  Models are the same three files as Move 2 (hashes in MOVE2.md).
- **Scheduling changed, conditions didn't.** The serial seat-major runner
  measured ~35.6 s/call under daytime host contention (vs 7.7 s/call in
  the overnight original run) — a ~10-hour projection in which no
  extension item would have all 6 seats until the final stretch. The run
  was restarted under `move2x_run2.py`: all three servers up at once, one
  worker each, item-major queues, so items complete across seats steadily
  and any stop yields a usable prefix. Each server still saw a strictly
  serial request stream, exactly as in the original run. The 29
  qwen_analyst rows cached by the first runner were reused.
- **Two server crashes, recovered by resume.** Under the concurrent
  runner, the SmolLM2 server died after 34 of its 200 items (166 calls
  failed fast with connection-refused and were left undone, as designed)
  and the OLMo server died after 177 of 200 (23 calls). Qwen — 800 of the
  1,200 extension calls — completed cleanly. Both gaps were then filled
  by solo serial top-up runs (`move2x_run.py <model>`, one server at a
  time, the original Move 2 configuration): SmolLM2 166/166 at
  4.20 s/call, OLMo 23/23 at 1.77 s/call. Crash cause not established
  (server stderr was not captured; memory was tight on this shared VM —
  5,450 MB used of 7,934 MB during the concurrent phase). Final state:
  **1,200/1,200 extension rows, every seat at 200/200**, verified by
  count before stats ran.
- Wall clock for the extension: ~3.7 h elapsed across the concurrent
  phase (~2.2 h) and the two top-ups (~15 min), spread over an afternoon
  of host contention.

## Independent recomputation

`move2x_stats_check.py` — a second implementation, sharing no code with
`move2x_stats.py` — re-derived every parsed letter from the raw completion
text of all **1,800** records with its own scanner and rebuilt all
statistics from the two raw files alone: **152 fields compared** (stats at
1e-9, bootstrap block at 1e-6), **0 discrepancies**; parse re-derivation
**1800/1800**; stored `correct` flags consistent **1800/1800**; gold
letters conflict-free across all seats and both files. Receipt:
`move2x-check-diff.json`.

## What this gate does to the road-to-10 bar

TEN-PATH bar (2) — "clone-bloc measured on real LLM seats" — is now backed
by n=300 with both of its load-bearing statistics sealed at 95%
confidence: the agreement gap (P1, CI [42.7, 51.4] vs a 15-pt bar) and the
correlated-error overlap (P3, CI lower bound 78.3% vs a 70% bar, disjoint
from the cross-family interval). P2 and P4 remain failed predictions,
reported as such at both sample sizes; nothing in this gate rescues them,
and the package copy should keep saying so.

## Files

- `move2x-manifest.json` — frozen 300 items + amendment record
- `move2x-raw.jsonl` — all 1,200 extension completions
- `move2x-results.json` — combined stats, verdicts, bootstrap CIs
  (SHA-256 `a0cd42c9…`)
- `move2x_build_manifest.py`, `move2x_run.py`, `move2x_run2.py`,
  `move2x_stats.py`, `move2x_stats_check.py` — the extension pipeline
- `move2x-check-diff.json` — independent-recomputation receipt
- `move2x-run.log`, `move2x-run2.log`, `move2x-topup-smollm2.log`,
  `move2x-topup-olmo.log` — run logs, including the failure records
