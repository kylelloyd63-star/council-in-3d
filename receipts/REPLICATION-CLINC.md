# Move 1 Replication Pilot — Council headline effects on CLINC150

**Question:** do the Council's three headline effects — measured on a home-grown
300-phrase set — replicate on an external public corpus?

**Short answer:** the clone bloc and the ¬ symbol replicate; the veto replicates
only under the home set's own (veto-all) semantics, not under the gentler veto
trigger pre-registered here. Details and numbers below; `results.json` is the
machine-readable record, `manifest.json` froze every definition *before*
training (the runner refuses to run without it).

## Setup

- **Corpus:** CLINC150 full data, fetched from
  `https://raw.githubusercontent.com/clinc/oos-eval/master/data/data_full.json`
  — 2,495,390 bytes, SHA-256 `36923c3705a59e08fe9c3883d8bc2dd966ef93e22cb78ac41171782a698d56e0`.
  In-scope intents only; all `oos` items excluded.
- **Subset (fixed in the manifest before training):** 12 intents in three tight,
  mutually confusable clusters — time/planning (reminder, calendar, alarm,
  timer), money queries (pay_bill, balance, transactions, spending_history),
  food (restaurant_suggestion, recipe, meal_suggestion, calories). CLINC150 is
  uniform (100 train / 30 test per intent), so selection was by confusability,
  not frequency. Train 1,200 · val 240 · test 360. Seed 20261127.
- **Seats (pure Python stdlib, Heptagon gram spirit):**
  - `word1` — multinomial NB over word unigrams (test acc 90.8%)
  - `char35` — NB over char 3–5-grams (94.4%)
  - `word2` — NB over word bigrams (88.3%)
  - `cloneA`/`cloneB` — a clone pair: byte-identical features (unigrams+bigrams),
    params, data, code path (90.3% each)
  - `strict` — the veto seat: trigger words mined from train only (≥5 occurrences,
    ≥90% intent purity; 82 triggers). Fires on 278/360 test items at **98.9%
    precision**, abstains on 82; alone it scores 76.4% accuracy with only
    **3 wrong-actions**.
- **Ensembles:** plurality vote, fixed seat-priority tiebreak, no abstention
  except via veto. `ens_diverse` = word1+char35+word2 → **91.4% acc, 31 wrong**.
  `ens_clone` adds the clone pair (5 seats).

## Effect 1 — Clone bloc → **REPLICATES** (mechanism exact; magnitude smaller)

- Pair agreement rate **1.000**; the two seats' test prediction lists are
  byte-identical (same SHA-256: `3158b145…`).
- Adding the pair flipped **9 of 360 outcomes (2.5%)**, and **100% of flips
  landed on the pair's own prediction** — when the bloc is pivotal, it dictates.
- Net ensemble effect: accuracy 91.4% → 90.6% (**−0.83 pts**), wrong-actions
  31 → 34.
- Caveat: on the home set the bloc was 3 of 7 seats facing weaker diverse seats
  and visibly nullified the vote. Here the bloc is 2 of 5 and the diverse seats
  are strong (88–94%), so the nullification is real but small. The mechanism —
  identical features ⇒ identical ballots ⇒ pivotal dictatorship — replicated
  exactly.

## Effect 2 — Veto economics → **REPLICATES, semantics-dependent** (pre-registered form: weak)

Pre-registered trigger (frozen in the manifest): the strict seat vetoes the
ensemble to ABSTAIN only when it *fires and disagrees* with the majority.

- On `ens_diverse`: wrong-action **31 → 26 (1.19×)**, accuracy cost 0.28 pts.
- On `ens_clone`: wrong-action **34 → 27 (1.26×)**, accuracy cost 0.28 pts.
- That is the right *shape* (cut wrong-actions at near-zero accuracy cost) but
  nowhere near the home magnitude (49 → 11, 4.45×). Reason: the strict seat
  fired-and-disagreed only **6 times** — where its triggers fire, the ensemble
  is almost always already right.

**Post-hoc diagnostic (NOT pre-registered, labeled as such in results.json):**
under the home set's actual veto-all semantics — the ensemble stands only where
the strict seat actively agrees; a strict abstention also vetoes — the trade
reappears at full strength: wrong-action **31 → 2 (15.5×)**, accuracy
91.4% → 75.0% (−16.4 pts). So the veto *economics* replicate: a strict seat can
buy a large wrong-action cut with accuracy. The exchange rate is worse than at
home (−16.4 pts vs −6) because this strict seat abstains on 23% of items and
the CLINC ensemble starts far more accurate, so there is more accuracy to
spend. My pre-registered trigger choice, not the corpus, is what weakened the
headline test.

## Effect 3 — ¬ symbol → **REPLICATES** (strongly, with a synthetic-slice caveat)

Definition (frozen before running): the negated slice is built by rule-negating
imperative-style test utterances (prefix/insert *don't / do not / never* via the
manifest's rules R1–R3; question forms excluded by design). **Correct behavior
on a negated item = ABSTAIN or predict anything other than the original intent.
Wrong-action (compliance failure) = predicting the original intent** — literally
obeying a negated command. Slice size: **123** of 360 test items.

Seat under test: `char35`, chosen as best gram seat by **val** accuracy (96.3%;
no test peeking). Baseline vs augmented (+397 negated train copies labeled as an
extra `__NOT__` class + a `__NEG__` symbol feature on negation cues — the combo-7
mechanism):

| | compliance failures (predicted original intent) | abstained / __NOT__ | correct behavior |
|---|---|---|---|
| baseline | **117 / 123 (95.1%)** | 0 | 4.9% |
| augmented | **0 / 123 (0.0%)** | 123 | 100% |

The unaugmented seat obeys "don't set an alarm" by predicting *alarm* 95% of
the time; the augmented seat never does. Cost on the original test: accuracy
94.4% → 93.9%, 3 abstentions — negligible. Home comparison: negation accuracy
10/45 → 32/45 there; here the lift is larger because CLINC imperatives are
short and the negation cue is unambiguous.

**Caveat (important):** the test slice was generated by the *same rules* that
generated the training augmentation, so this shows augmentation reliably teaches
the transformation — it does not by itself prove robustness to natural,
human-phrased negation. A naturalistic negated set is the follow-up.

## Verdicts

| Effect | Verdict | Headline numbers |
|---|---|---|
| Clone bloc | **REPLICATES** | agreement 1.000, byte-identical predictions; 9 flips, 100% imposed; ens acc −0.83 pts |
| Veto economics | **REPLICATES (semantics-dependent)** | pre-registered trigger: 31→26 wrong (1.19×); home veto-all semantics (post-hoc): 31→2 (15.5×) at −16.4 pts acc |
| ¬ symbol | **REPLICATES** | compliance failure 95.1% → 0.0% on a 123-item negated slice; original-test cost −0.6 pts |

## Files

`manifest.json` (definitions frozen pre-training) · `seats.py` ·
`run_pilot.py` · `results.json` · `data_full.json` (CLINC150, hash above).
CPU-only, pure stdlib, runs in ~2 s: `python3 run_pilot.py`.

## Reproducibility

The `posthoc_diagnostics_NOT_preregistered` block in `results.json` was
originally computed outside `run_pilot.py`, so a fresh pilot run did not
regenerate it. `posthoc.py` now closes that gap: it retrains the seats exactly
as `run_pilot.py` does, applies the veto-all rule as defined above (the
`ens_diverse` prediction stands only where the strict seat actively agrees;
strict abstention also vetoes), and asserts equality with the stored block
field by field. Run 2026-11-27: **all six fields PASS** — veto-all accuracy
0.75, wrong-action 2, abstentions 88; strict-seat precision-when-firing
0.9892; strict fires 278; strict firing-and-disagreeing-with-`ens_diverse` 6.
`python3 posthoc.py` exits 0 on a full match and prints PASS/FAIL per field,
so the post-hoc diagnostic is now as checkable as the pre-registered results.
