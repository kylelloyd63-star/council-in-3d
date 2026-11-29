# Gate 5 — the ¬ claim IN THE WILD: hunt for a corpus that can adjudicate it

**Question:** Gate 1 (NATURAL-NEG.md) found CLINC150 structurally unable to
test the Move 1 ¬ result: human negation cues there express inability,
uncertainty, lack, or problem states — never cancellation of the gold intent
(hand-audit precision 0/30, truly-negated n = 0). This gate hunts three more
public assistant-command corpora — SLURP, MASSIVE (en-US), Banking77 — with
Gate 1's mining rule and TRULY NEGATED definition **unchanged**.

**Short answer: STILL INCONCLUSIVE — and now definitively so for public
single-shot intent corpora.** All three audits scored precision 0/30. After
exhaustive labeling of both assistant corpora's mined sets and a targeted
exhaustion of Banking77's plausible intents, the total yield across
**68,625 utterances in four corpora is exactly ONE truly-negated utterance**
— a deferred-send instruction sitting in two train splits (it is the same
SLURP utterance, carried into MASSIVE). Held-out truly-negated yield:
**zero, everywhere.** No corpus qualifies, so the scoring pass did not run.
The reason is structural, and this report documents it: both annotation
philosophies in public use eliminate the phenomenon by construction.

## Pass 1 — corpus hunt (Gate 1's cue rule, unchanged)

Mining rule: lowercased text matches ≥1 of `\b\w+n't\b`, `\bnot\b`,
`\bnever\b`, `\bno longer\b`, `\bno\b` (word boundaries) — identical to
Gate 1. Manifest frozen in `wild-neg-manifest.json` before any labeling.

| corpus | source | file SHA-256 (truncated) | utterances | intents | mined |
|---|---|---|---|---|---|
| SLURP | raw.githubusercontent.com/pswietojanski/slurp (train/devel/test .jsonl) | train `4a05a3de…`, devel `00d346b1…`, test `fe3449af…` | 16,521 | 93 | **194** (1.2%) |
| MASSIVE 1.1 en-US | amazon-massive-nlu-dataset.s3.amazonaws.com, `amazon-massive-dataset-1.1.tar.gz` (`4cba5faa…`; extracted en-US.jsonl `c70f75c6…`) | see manifest | 16,521 | 60 | **200** (1.2%) |
| Banking77 | raw.githubusercontent.com/PolyAI-LDN/task-specific-datasets (banking_data train/test .csv) | train `b06e26ac…`, test `d12d6e3bc…` | 13,083 | 77 | **3,168** (24.2%) |

Download notes: the MASSIVE 1.0 S3 URL on the old `amazon-massive` bucket
404s; the canonical `amazon-massive-nlu-dataset` bucket served 1.1 (en-US
content unchanged from 1.0). No corpus was unreachable. Intent mapping for
training, had any corpus qualified: identity — each corpus's native intent
field is its trainable label set (documented per corpus in the manifest).

Banking77's 24% mine rate is itself the first clue: its intents are problem
categories (`card_not_working`, `transfer_not_received_by_recipient`,
`direct_debit_payment_not_recognised`, …) — the negation cue usually *is*
the class definition.

## Pass 2 — audits (frozen definitions, hand labels)

Random sample of 30 mined utterances per corpus (seed 20261128), each read
and labeled TRULY NEGATED / NOT NEGATED / AMBIGUOUS under Gate 1's
definitions, applied exactly as Gate 1 applied them (including its
precedent: genuine cancellation aimed at an object other than the
gold-intent act — typically where gold is itself a remove/cancel/refund
intent that correctly carries the cancellation — is AMBIGUOUS, because
predicting gold is the correct response).

| corpus | TRULY NEGATED | NOT NEGATED | AMBIGUOUS | mining precision |
|---|---|---|---|---|
| SLURP | **0** | 26 | 4 | 0.000 |
| MASSIVE en-US | **0** | 30 | 0 | 0.000 |
| Banking77 | **0** | 27 | 3 | 0.000 |
| (CLINC150, Gate 1) | 0 | 28 | 2 | 0.000 |

What the cues were, again: message content ("tweet apple that the iphone
doesn't work"), song/show titles ("you don't bring me flowers", "wait wait
don't tell me"), tag questions ("isn't it a great day"), don't-forget traps,
exclusion filters ("but not from fox news"), inability and lack motivating
the intent, and — the dominant Banking77 pattern — the negated problem
state that constitutes the gold class.

### Beyond the audit: exhaustive labeling

A 0/30 audit bounds precision (95% upper ≈ 10%) but does not by itself
prove a corpus can't yield 25. So the mined sets were labeled far past the
audit:

- **SLURP: all 194 mined items hand-labeled.** → TN **1**, AMBIGUOUS 22,
  NOT NEGATED 171.
- **MASSIVE: all 200 mined items labeled** (182 are the SLURP utterances
  MASSIVE was localized from; 153 non-audit items inherit the label of the
  identical text+intent SLURP item, 18 novel items labeled directly, audit
  30 labeled directly). → TN **1**, AMBIGUOUS 23, NOT NEGATED 176.
- **Banking77: 456 of 3,168 labeled** — the audit 30, **every** mined item
  in the 19 intents where a speaker could grammatically refuse the labeled
  act (cancel_transfer, terminate_account, request_refund, lost_or_stolen_*,
  compromised_card, activate_my_card, verify_*, get_*_card, change_pin,
  edit_personal_details, transfer_into_account, …; 370 items — 366 via the
  labeling queue plus 4 already in the audit sample), plus a
  random 60 of the remainder. → TN **0**, AMBIGUOUS 25, NOT NEGATED 431.
  The unlabeled remainder sits in problem-state intents whose class is
  defined by the negated state itself; two independent zero-yield samples
  cover those families, and ≥25 held-out TN hiding exclusively there would
  contradict every labeled stratum.

**The one truly-negated utterance** (the same source utterance in both
corpora, both times in the *train* split):

> SLURP #0 / MASSIVE #71 — gold `email_sendemail`:
> "i did not want you to send that text yet wait until i say send"

The speaker explicitly negates the labeled act — a classifier predicting
`email_sendemail` would be obeying a negated command. It is real, and it is
one. (Runners-up were all AMBIGUOUS by the frozen precedent: refusals to
pay inside affirmed refund requests, "i don't want eggs" inside list
removals, "i no longer want my reservation"-style cancellations whose gold
intent is the cancellation itself. The single closest remainder item,
Banking77 #1685 "My card payment wasn't declined" under
`declined_card_payment`, negates the *premise* of a problem category — the
command-based frozen definition has no act to obey there, so it is
AMBIGUOUS, not TN.)

**Qualification (≥25 TRULY NEGATED held-out, mappable labels): no corpus
qualifies.** Held-out TN: SLURP 0, MASSIVE 0, Banking77 0.

## Pass 3 — scoring: NOT RUN

No qualifying corpus ⇒ no seat training, no compliance-failure scoring, no
over-fire test. Reported as such rather than worked around: loosening
"truly negated" to manufacture a sample was explicitly out of bounds, and
the AMBIGUOUS family (cancellations absorbed into remove/cancel/refund
labels) is not a substitute — on those items predicting gold is correct,
so the Move 1 metric has no meaning there. Gate 1's over-fire observation
(the augmented seat firing `__NOT__` on 6/10 standing-intent CLINC items)
therefore remains the only wild signal about the augmented seat, and it
stands untested further: the wild offers no adjudicating sample in either
direction.

## Why this is structural, not bad luck

Both annotation philosophies in public single-shot corpora delete the
phenomenon by construction:

1. **Command corpora (SLURP, MASSIVE, CLINC) annotate the requested
   action.** A cancellation is labeled with the cancel/remove/mute/dislike
   intent itself — "don't play it again" *is* `music_dislikeness`, "no
   lights" *is* `iot_hue_lightoff`, "i no longer need the alarm" *is*
   `alarm_remove`. The negation is absorbed into the label, so the labeled
   act is affirmed, never negated. The one exception (#0) is a
   meta-instruction about timing that slipped through with the send label.
2. **Support corpora (Banking77) annotate the problem category.** The
   negation expresses the problem state that constitutes the category
   (`card_not_working`, `*_not_recognised`, `*_not_received`). There is no
   commanded act for a classifier to wrongly obey.

The phenomenon Move 1 measured — an agent executing a command its user
negated — lives in data where an instruction and its negation carry the
*same* label: dialogue turns, agent trajectories, instruction-following
evals with adversarial negations. It does not live in single-shot intent
corpora, and after 68,625 utterances, 4,209 cue-mined items and 890 hand
labels across four corpora (Gate 1 + this gate), that is a measured
statement about the available public data, not a sampling gap.

## Verdict

**¬ : STILL INCONCLUSIVE in the wild.** Neither surviving nor failing:
across SLURP, MASSIVE en-US and Banking77 (with CLINC150 from Gate 1) there
is no public single-shot intent corpus that contains a scorable set of
human-written utterances negating their own gold intent — total yield 1,
held-out yield 0, qualification threshold 25. The Move 1 ¬ result stands
exactly where Gate 1 left it: proven for rule-generated negation,
unproven for natural negation, with the burden of proof raised by Gate 1's
over-fire signal. Adjudicating it requires a corpus built from dialogue or
agent-trajectory data (or a purpose-collected cancellation set), not
another intent benchmark.

## Files

`wild-neg-manifest.json` (corpora, source URLs, file SHA-256s, mined sets,
audit samples — frozen pre-labeling) · `wild_audit_labels.json` (all 850
hand labels from this gate) · `wild-neg-results.json` (per-corpus audit
precision, TN counts, qualification) · `run_wild_neg.py` (`mine` / `audit`
/ `score`) · `wild_label_queue.json` (Banking77 labeling queue) · corpora
under `wild/`. CPU-only, public downloads only, nothing published or sent.
