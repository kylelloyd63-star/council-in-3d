# Move 2 — Gate 2: statistical hardening

No new inference. Everything below derives from the 600 cached completions
in `move2-raw.jsonl`. Bootstrap: nonparametric percentile bootstrap over the
100 items (resample with replacement, 10,000 resamples, seed 20261128);
95% CI = 2.5th–97.5th percentiles. Scripts: `move2_hardening.py` (CIs +
sensitivity), `move2_stats_check.py` (independent recomputation).
Machine-readable results: `move2-hardening.json`, `move2-check-diff.json`.

## Bottom line per prediction

| # | Prediction | Bottom line |
|---|---|---|
| P1 | Persona seats agree ≥15 pts more than cross-family seats | **SOLID** |
| P2 | Persona-council gain ≤2 pts AND diverse-council gain ≥3 pts | **DEAD** |
| P3 | Persona error overlap ≥70%, cross-family materially lower | **SHAKY** — point estimates hold, the statistical seal does not |
| P4 | Veto cuts wrong ≥3× at ≤20 pts accuracy cost | **DEAD** |

## 1. Bootstrap confidence intervals

| Statistic | Point estimate | 95% CI | Pre-registered bar | CI excludes bar? |
|---|---|---|---|---|
| (a) P1 agreement gap (pts) | **46.33** | **[38.67, 54.00]** | 15 | **Yes** — lower bound is 2.6× the bar |
| (b) P3 persona both-wrong rate | **87.5%** (14/16) | **[68.75%, 100%]** | 70% | **No** — lower bound sits 1.25 pts below the bar |
| (c) P3 cross-family both-wrong rate | **46.7%** (7/15) | **[20.0%, 72.7%]** | — (comparison arm) | — |
| (d) Persona-council accuracy − bare Qwen (pts) | **−2.0** | **[−7.0, +3.0]** | 0 | **No** — CI includes 0 |

Reading them plainly:

- **(a) P1 is not a small-sample accident.** Even the pessimistic end of the
  interval (38.7 pts) clears the 15-pt bar by more than 23 points.
- **(b) P3's persona arm clears its bar on the point estimate (87.5% ≥ 70%)
  but not at 95% confidence.** With only 16 analyst-wrong items, the interval
  reaches down to 68.75%. The honest statement is "measured at 87.5%,
  consistent with anything from ~69% to 100%" — the ≥70% claim is probably
  right and not proven to the standard this gate set.
- **(c)** The cross-family arm is likewise imprecise (n=15): 46.7% with an
  interval from 20% to 72.7%. The persona-vs-cross separation is 40.8 pts in
  point estimates, but the two intervals marginally overlap (68.75–72.7%
  region), so the *gap* is also not sealed at 95% by this test alone.
- **(d) The persona council shows no measurable benefit over the bare
  model.** Point estimate is −2.0 pts (the council is *worse* than Qwen with
  a neutral prompt), and while the CI includes 0, it also rules out any
  council gain larger than +3 pts. "Photocopier" survives hardening: at
  best the council ties the single model, at worst it costs 7 points.

## 2. Sensitivity — does P1 hinge on the weak seat?

**Without OLMo entirely** (cross-family agreement from Qwen–SmolLM2 pairs
only), the gap shrinks but survives comfortably:

| Construction | Cross-family mean | P1 gap | Clears 15-pt bar? |
|---|---|---|---|
| Pre-registered (all 3 family pairs) | 48.0% | 46.33 pts | Yes |
| Diverse-seat pair only (qwen_neutral–smollm2) | 68.0% | **26.33 pts** | Yes |
| All Qwen seats × SmolLM2 (4 pairs: 0.70/0.67/0.68/0.68) | 68.25% | **26.08 pts** | Yes |

**Leave-one-persona-out** (persona mean recomputed from the remaining pair,
gap vs the full cross-family mean):

| Dropped persona | Remaining pair agreement | P1 gap |
|---|---|---|
| qwen_analyst | 95.0% (intuitive–skeptic) | 47.0 pts |
| qwen_intuitive | 95.0% (analyst–skeptic) | 47.0 pts |
| qwen_skeptic | 93.0% (analyst–intuitive) | 45.0 pts |

No single persona carries the effect, and the weakest-seat explanation is
dead: P1 holds at ~26 pts against the strongest cross-family pairing.

## 3. Independent recomputation

`move2_stats_check.py` is a second implementation, written from scratch for
this gate: it does not import `move2_stats.py`, re-derives every parsed
letter from the raw completion text with its own scanner (first standalone
A–D letter), and rebuilds all statistics from `move2-raw.jsonl` alone.

- **122 stats fields compared** against `move2-results.json` (per-seat
  numbers, the full 15-pair agreement matrix, both councils, the veto
  overlay, all P1–P4 inputs and verdicts; the provenance block appended
  after the stats — runtime/models/dataset hash — and the manifest-sourced
  veto rule prose were excluded by construction).
- **Result: MATCH — 0 discrepancies.** Every field reproduces exactly
  (float tolerance 1e-9).
- Bonus integrity checks: the re-derived parser reproduces **600/600**
  stored `parsed_letter` values (including OLMo's 10 non-bare-letter
  completions such as "Answer: A. Inclined plane"), and the stored
  `correct` flags are consistent on **600/600** records. Gold letters are
  identical across all six seats for every item (100 items, 0 conflicts).

## What hardening changed — and what it didn't

- **P1 upgraded from "holds" to SOLID**: CI excludes the bar by a wide
  margin, and the effect survives removing the weak seat and dropping any
  persona. This is the claim the package can lead with.
- **P3 downgraded from "holds" to SHAKY**: the pre-registered verdict stands
  on point estimates, but n=16/15 conditional bases cannot seal it. Sealing
  P3 needs more items (more analyst-wrong cases), not more argument.
- **P2 and P4 stay DEAD**, now with confirmation that their inputs are
  arithmetically exact — they failed on substance, not on a stats bug.
  (d) adds a nail for P2's spirit: the persona council's accuracy edge over
  the bare model is −2 pts, CI [−7, +3].
- Nothing here rescues the two failed predictions, and nothing here was
  tuned after the fact: bars, pairs, and conditionals are exactly the
  pre-registered ones from `MOVE2-DESIGN.md`.

## Files

- `move2-hardening.json` — all CIs, sensitivity tables, recomputation outcome
- `move2_stats_check.py` — the independent second implementation
- `move2-check-diff.json` — its field-by-field diff receipt (122 compared, 0 mismatches)
- `move2_hardening.py` — bootstrap + sensitivity driver (asserts point
  estimates equal `move2-results.json` before resampling)
