# Gate 8 — second-benchmark replication: P1 and P3 are NOT ARC-Easy artifacts

Gate 8 of the Council road-to-10 (poke round 3). Question: do the two
load-bearing clone-bloc effects — P1 (persona agreement gap) and P3
(correlated persona errors) — survive a change of benchmark? Same six
seats, same personas, same prompt template, same generation settings,
same parse rules as Move 2. Only the dataset changes: **OpenBookQA**
test (Main split), seed 20261128, first 200 clean items. Bars were
frozen in `gate8-manifest.json` (SHA-256 `aa1f056c…`) before any
inference. P2/P4 computed and reported, no verdicts, per the brief.

## Headline verdicts

| Prediction | OpenBookQA (n=200) | ARC-Easy (n=300, sealed) | Verdict |
|---|---|---|---|
| **P1** agreement gap | **50.3 pts**, CI [44.8, 55.5] (bar ≥15) | 47.0 pts, CI [42.7, 51.4] | **PORTABLE** |
| **P3** persona both-wrong | **86.8%** (46/53), CI [77.1%, 95.3%] (bar ≥70%) | 89.2% (33/37), CI [78.3%, 97.5%] | **PORTABLE** |
| **P3** cross-family both-wrong | 54.2% (32/59), CI [41.4%, 67.2%] | 51.4% (18/35), CI [34.5%, 68.0%] | (separation: 32.6 pts; CIs disjoint) |

- **P1 — PORTABLE, by a landslide on a second benchmark.** Persona seats
  agree 90.3% pairwise vs 40.0% across families. The 95% CI lower bound
  (44.8) is ~3× the 15-pt bar, and the interval overlaps the ARC
  interval almost completely — this is the same effect at the same
  size, not a benchmark-specific wobble. It does not hinge on the weak
  seat either: Qwen-persona × SmolLM2 pairs agree 47.5–49.5%, still
  ~41–43 pts below the persona mean.
- **P3 — PORTABLE, and it would pass the Gate 4 seal test here too.**
  When the analyst persona is wrong, both other personas are wrong on
  the same item 86.8% of the time; the persona CI lower bound (77.1%)
  clears the 70% bar, the cross-family CI upper bound (67.2%) sits
  below it — disjoint intervals, 32.6-pt point gap. The conditional
  bases are healthier than at ARC n=300 (53 and 59, vs 37 and 35),
  because OpenBookQA is harder for every seat and produces more errors
  to condition on. Not INCONCLUSIVE-AT-THIS-N by a wide margin.

## Seats at n=200 (200 items each, 1,200 calls, zero unparseable)

| Seat | Accuracy (OBQA) | Accuracy (ARC n=300) |
|---|---|---|
| qwen_analyst | 0.735 | 0.877 |
| qwen_intuitive | 0.715 | 0.877 |
| qwen_skeptic | 0.690 | 0.870 |
| qwen_neutral | 0.705 | 0.883 |
| smollm2_neutral | 0.475 | 0.687 |
| olmo_neutral | 0.285 | 0.373 |

OpenBookQA is much harder for these small models (OLMo at 0.285 is
barely above the 0.25 chance floor; SmolLM2 drops 21 pts vs ARC). The
clone-bloc effects replicate in a *different accuracy regime* — lower
absolute agreement everywhere (more errors = more room to disagree),
yet the persona/cross-family gap grew slightly (50.3 vs 47.0 pts).
One more texture: the personas agree with the bare neutral Qwen
(88.5–93.5%) just as much as with each other (90.0–90.5%) — the bloc
is the base model itself, personas included or not.

## P2 / P4 — computed, no verdicts (per brief)

Same qualitative pattern as ARC, reported for the record:

- **P2 components:** persona council 0.705 vs best persona 0.735 →
  gain **−3.0 pts** (the persona council again adds nothing; it exactly
  ties the bare neutral Qwen, 0.705). Diverse council 0.475 vs median
  family seat 0.475 → gain **0.0 pts**, 23 pts below its best member
  (qwen_neutral 0.705), with 46 of 200 items lost to 1–1–1 abstentions.
- **P4 components:** veto overlay on the diverse council: 111 vetoed
  (65 correct + 46 wrong), wrong answers 59 → 13 (**4.54×** reduction),
  accuracy 0.475 → 0.150, a **32.5-pt** cost. The wrong-answer cut
  replicates; the cost is again far outside the ARC-era ≤20-pt band —
  with a near-chance seat, 2–1 splits are the norm (111 of 200), so
  vetoing them vetoes the council. Regime-dependence of veto economics
  is now measured on two benchmarks.

## Execution notes (disclosed, not hidden)

- **Data:** official AI2 archive `OpenBookQA-V1-Sep2018.zip`
  (1,446,098 B, SHA-256 `82368cf0…`), Main test split: 500 records,
  **all 500 clean 4-choice** (0 excluded — OBQA Main is uniformly
  4-choice with A–D labels). Manifest frozen before inference;
  generation block, system prompts (3 personas verbatim), user
  template, seats and veto rule verified programmatically identical
  to `move2-manifest.json`.
- **Runtime:** llama.cpp b12823 `llama-server`, CPU only on this VM,
  one server at a time on port 18108 (Move 2 used 18099), `-t 4
  -c 2048 --jinja -ngl 0`, temperature 0, max 8 tokens, serial
  requests. Model files hash-identical to Move 2's provenance
  (Qwen `6a1a2eb6…`, SmolLM2 `decd2598…`, OLMo `abd81879…`).
- **Concurrency:** another gate ran inference on this VM throughout
  (its Llama-3.2-3B server shared the 4 CPUs; it never touched my
  port, processes, or files, and vice versa — the extra GGUF now in
  `models/` is theirs). Per-call latency swung 2.2 s (uncontended)
  → ~22 s (peak contention); conditions per call never changed.
- **One kill, recovered by resume.** At 532/1,200 rows the runner and
  its server died with a runtime/cell restart (the same event class
  that reaped a monitoring shell; cause not established beyond that).
  The resumable cache lost nothing: relaunch skipped all 532 cached
  (seat, item) pairs and completed the remaining 668. Final state
  verified before stats: **1,200/1,200 rows, exactly 200 per seat,
  0 duplicate pairs, 0 unparseable completions, no gold-letter
  conflicts** — the same zero-abstention profile as both ARC runs.
- Wall clock: ~2.6 h elapsed including the dead interval and the
  contention troughs (17:13–19:52 UTC window, per run logs).

## What this gate does to the road-to-10 bar

TEN-PATH bar (2) — "clone-bloc measured on real LLM seats" — is no
longer a single-benchmark result. P1 and P3 now hold at 95% confidence
on two independent public benchmarks with different difficulty
regimes, with pre-registered bars frozen before inference on both.
The two failed predictions (P2, P4) also replicate qualitatively —
persona councils add nothing, diverse councils are hostage to their
weakest seat, and veto economics are regime-dependent — so the
package's honest claim set survives the benchmark change intact:
*personas are a photocopier; diversity pays only with competent seats;
a veto is an economic decision, not a free shield.*

## Files

- `gate8-manifest.json` — frozen 200 items, bars, provenance (SHA-256 `aa1f056c…`)
- `gate8-raw.jsonl` — all 1,200 completions (SHA-256 `48010620…`)
- `gate8-results.json` — stats, verdicts, bootstrap CIs, ARC side-by-side (SHA-256 `5fc34378…`)
- `gate8_build_manifest.py`, `gate8_run.py`, `gate8_stats.py` — the pipeline
- `gate8-run.log`, `gate8-run2.log` — run logs (first run + post-kill resume)
