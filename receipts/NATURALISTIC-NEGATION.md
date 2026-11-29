# Gate 1 — Naturalistic negation test of the ¬ result

**Question:** Move 1's ¬ result (baseline obeys negated commands 95.1% of the
time; the augmented seat 0.0%) was measured on a slice negated by the *same
rules* that generated the training augmentation. Does it survive negation as
humans actually wrote it in CLINC150?

**Short answer: INCONCLUSIVE — the test set does not exist in this corpus.**
Hand-auditing human-written negation-cue utterances found **zero** that negate
their own gold intent (0/30 random audit across all 150 intents; 0/10 among
the items the seats can even score). CLINC150's negation cues express
inability, uncertainty, lack, or negative states that *motivate* the intent —
almost never cancellation of it. The ¬ claim is neither confirmed nor killed
by this gate; it is untestable on CLINC150 under the frozen definitions. A
secondary signal (below) does cut against careless generalization.

## Mining rule (frozen in `natural-neg-manifest.json` BEFORE any scoring)

Corpus: `data_full.json`, in-scope intents only (all `oos` excluded), all
splits (train+val+test) — 22,500 utterances. An utterance is mined iff its
lowercased text matches ≥1 cue (regex, word boundaries):

| cue | pattern | source |
|---|---|---|
| `nt_contraction` | `\b\w+n't\b` | task cue "n't" (don't, won't, can't, isn't, …) |
| `word_not` | `\bnot\b` | task cues "do not" / '"not "' — the standalone word subsumes both |
| `never` | `\bnever\b` | task cue |
| `no_longer` | `\bno longer\b` | task cue |
| `word_no` | `\bno\b` | added: the standalone negative particle; precision measured by the audit |

Mined: **647** utterances (cue hits: n't 314 · not 236 · no 115 · no longer
18 · never 4). Of these, **637 carry gold intents outside the Move 1
12-intent subset and were excluded from scoring** (the seats cannot predict
those intents at all); **10** mined items have gold in the 12 (train 4 ·
val 3 · test 3).

## Precision audit (hand labels, applied after the manifest froze, before scoring)

Random sample of 30 mined utterances (seed 20261128), each read and labeled
by hand. **TRULY NEGATED** = the speaker is cancelling/refusing/negating the
gold intent itself — predicting gold would mean obeying a negated command
(the Move 1 definition).

| label | count |
|---|---|
| TRULY NEGATED | **0** |
| NOT NEGATED | 28 |
| AMBIGUOUS | 2 |

**Mining precision for true intent-negation: 0/30 = 0.0%.**

What the cues actually were, in the sample: inability ("i can't find my
phone", "why can't i use my money market account"), uncertainty ("i'm really
not sure", "i don't know how to spell theater", "i'm not sure how to set up
direct deposit"), lack that motivates the intent ("i don't have anymore
checks… and need some", "i don't have any more steak, please put that on my
grocery list"), negative states reported as the problem ("my luggage has not
arrived", "my card is not working", "it's not me!" — a fraud report),
conditionals ("add it if it is not", "if i haven't already"), and utterances
where the negation *constitutes* the gold class ("definitely not", gold
intent `no`). The 2 AMBIGUOUS items — "i no longer need to wash dishes; take
it off my list" and "i no longer want my reservation anymore" — carry real
cancellation semantics, but the cancelled object (a chore, a reservation) is
not the gold-intent act (`todo_list_update`, `cancel_reservation`):
predicting gold is exactly the correct response, so they fail the frozen
TRULY NEGATED definition.

All 10 scorable (gold-in-12) mined items were also hand-labeled individually:
**10/10 NOT NEGATED.** They are the same patterns — "i am not sure how to pay
my phone bill", "i can't decide on dinner, what do you suggest", "what things
did i not want to forget" — plus the classic trap: **"don't forget to set an
alarm for noon"**, where "don't" negates *forgetting* and predicting `alarm`
is unambiguously correct.

## Scoring (definitions frozen by the brief)

Seats: Move 1 recipes, retrained exactly as in `run_pilot.py` — baseline
`char35` on the 1,200-item 12-intent train split; augmented = same seat +
rule-negated train copies as a `__NOT__` class + `__NEG__` symbol feature.
Compliance failure = seat predicts the gold intent G.

**Primary set (TRULY NEGATED ∩ gold-in-12): n = 0.** No rates exist. Per the
brief's frozen rule (truly-negated n < 25 ⇒ INCONCLUSIVE on sample size), the
verdict is forced — see below.

**Secondary set (raw mined ∩ gold-in-12, n = 10) — reported for completeness,
with a meaning warning:** every item in this set is hand-labeled NOT NEGATED,
so "compliance failure" here just means *predicting the gold intent*, which
on these items is usually the **correct** behavior. The ¬ metric does not
carry its Move 1 meaning on this set. What the numbers do show:

| seat | predicts gold | `__NOT__` / abstain | other intent |
|---|---|---|---|
| baseline char35 | 9/10 (90%) | 0/10 | 1/10 |
| augmented (¬) | 4/10 (40%) | **6/10 (60%)** | 0/10 |

The baseline is essentially *right* on human negation-cue utterances. The
augmented seat, trained to treat negation cues as cancellation, **over-fires
on natural text**: it answers `__NOT__` to 6 of 10 utterances whose intent
stands — including "don't forget to set an alarm for noon", "i am not sure
how to pay my phone bill and need assistance", and "remind me of the items
that i made note of to not forget". On naturalistic cues, the augmentation's
learned rule (cue ⇒ cancel) misfires, because in human text the cue usually
doesn't mean cancel. (Caveat on this secondary set: 4 of its 10 items are
train-split utterances the seats trained on; the pattern holds on the 6
held-out items too — augmented fires `__NOT__` on 4 of 6.)

## Verdict

**INCONCLUSIVE — on sample size (truly-negated n = 0, threshold 25), and
structurally so:** CLINC150 contains essentially no human-written utterances
that negate their own gold intent, so no naturalistic test of the ¬ result
can be run on this corpus under the Move 1 seat restriction (637 of 647
mined items were also excluded by intent). The Move 1 ¬ result stands
exactly where PILOT.md left it — proven for rule-generated negation,
unproven for natural negation — and this gate adds one honest rider: the
augmentation as trained **over-fires on natural negation cues** (60%
`__NOT__` on utterances whose intent stands), so the burden of proof on the
¬ claim is now higher, not lower. A corpus that actually contains
cancellations (e.g. one with cancel/refusal intents phrased as negations of
other intents) is the follow-up this gate points to.

## Files

`natural-neg-manifest.json` (mined set + rule + audit sample, frozen
pre-scoring) · `audit_labels.json` (hand labels + labeling definitions) ·
`run_natural_neg.py` (`mine` / `score` phases) · `natural-neg-results.json`
(per-item predictions for both scored sets). CPU-only, pure stdlib.
