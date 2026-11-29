# The Council in 3D — seven language engines, one veto, measured

A single self-contained HTML file. Double-click it: seven real language engines
(BQN, C#, C++, Idris, Uiua, Python, Java) plus a ¬ symbol seat vote on what a
phrase means, in 3D, with a Roc rules seat holding veto power. **Every number on
the page was measured on the same 300-phrase judge set — nothing is a guess,
and the page's own code reproduces the measurements exactly (see the judge).**

## The measured result (300 phrases, `test300.tsv`)

| Shield | Accuracy | Wrong-action |
|---|---|---|
| Council of 7 (raw majority) | 185/300 (61.7%) | 49 |
| Council + ¬ veto | 206/300 (68.7%) | 27 |
| Council + Roc veto | 167/300 (55.7%) | **11 — the safest shield** |
| Hybrid2 (rulebook + symbol heart) | **219/300 (73.0%)** | 30 |

The finding: ensemble space converges. Voting alone is capped by a clone bloc
(Python = BQN = C++ mirrors nullify the majority); restraint beats accuracy —
the Roc veto trades raw score for a 4.5× cut in wrong actions. The page demos
the flip live: on *"don't dance"* the council votes DANCE and the ¬ veto
correctly holds it to ABSTAIN.

## Verify it yourself

```
node judge.mjs
```
Extracts the page's own core block and runs all 300 phrases through all four
shields. Pass = exact reproduction (185/49 · 206/27 · 167/11 · 219/30 + the
flip phrase). No dependencies beyond Node.

## Does it replicate off our own data? Yes — and on real models

The 300 phrases above are ours, so we re-ran the claims where we couldn't
grade our own homework. Full receipts: `receipts/REPLICATION-CLINC.md`,
`receipts/REAL-MODEL-SEATS.md`.

**On CLINC150** (real human utterances, gold labels, published 2019;
12 intents, 1,200 train / 360 test, definitions frozen before training):
the clone bloc replicates (identical seats agree 100%, and 100% of the
outcomes they flipped landed on their answer); veto economics replicate
(wrong-action 31→2 under veto-all semantics, at a real accuracy cost);
the negation result replicates strongest on rule-negated items — the
baseline classifier obeyed negated commands 95.1% of the time, the
negation-augmented seat 0.0%. Honest limit, tested hard
(`receipts/NATURALISTIC-NEGATION.md`, `receipts/NEGATION-IN-THE-WILD.md`):
across four public corpora (CLINC150, SLURP, MASSIVE, Banking77 —
68,625 utterances, 890 hand labels) there is exactly **one** human
utterance that negates its own labeled intent, and it sits in a training
split. Command corpora structurally absorb negation into other labels
(remove / mute / dislike), so the wild test cannot currently be run on
public data — and in the small natural sample that exists, the augmented
seat over-fires its NOT class on utterances whose intent stands (6/10).
The ¬ claim is proven for the transformation, unproven for the wild, and
the receipts show why the wild proof is a data problem, not an excuse.

**On real language models** (ARC-Easy, 300 items, temperature 0;
`receipts/REAL-MODEL-SEATS.md` + `receipts/REAL-MODEL-SEAL.md`): three
persona prompts on one base model (Qwen2.5-1.5B) agree with each other
**96.8%** of the time vs **49.8%** across model families — a 47.0-pt gap,
bootstrap 95% CI [42.7, 51.4] against a pre-registered 15-pt bar. When
one persona is wrong, the others are wrong on the same item **89.2%** of
the time (CI [78.3%, 97.5%], clearing the 70% bar); across families the
same figure is 51.4% (CI [34.5%, 68.0%]) — the intervals are disjoint.
That leg is sealed. And it is not an ARC-Easy artifact: on OpenBookQA
(200 items, same seats, `receipts/SECOND-BENCHMARK.md`) the agreement gap
is 50.3 pts (CI [44.8, 55.5]) and persona both-wrong is 86.8%
(CI [77.1%, 95.3%]) vs 54.2% cross-family — disjoint intervals again, in a
harder accuracy regime. Their majority council still scores *below* the
same model with no persona (0.880 vs 0.883). Two of our four pre-registered
predictions failed, at n=100 and again at n=300, and the reports say so:
a diverse council gained only +2.0 pts over its median member against a
≥3 bar, and the veto's accuracy cost is regime-dependent — it cut wrong
answers 44→7 (6.3×) at a 41-pt cost here, cheap when disagreement is
rare, ruinous when it isn't. We then tested our own excuse for the
council result — "diversity pays once every seat is competent" — by
swapping the near-chance seat (0.373) for the strongest seat in the
experiment (Llama-3.2-3B, 0.900): the all-competent council scored 0.870,
**−1.33 pts against its median member** (`receipts/COMPETENCE-FLOOR.md`).
The excuse is refuted; the +2.0 was an artifact of a low median. In both
competence regimes, the 3-seat majority council never beat its own median
member by the pre-registered margin — what gains existed came from member
quality, not from voting. Personas are a photocopier; a veto is an
economic decision, not a free shield.

## Disclosed, not hidden

- The in-page classifiers are JS mirrors of the real engines. Six were verified
  300/300 against the native engines; the Uiua mirror scores 271/300 and says
  so on the page. The Roc seat is a JS mirror of the Roc rulebook with 300/300
  parity against the Roc binary.
- Rendering: Babylon.js 9 (tree-shaken, vendored into the file — plays fully
  offline). Verified on real GPU (RTX 5080, ANGLE/D3D11 — where it caught and
  fixed a texture-upload defect software rendering never showed), on
  SwiftShader, at true phone size (390×844), with no WebGL, and with
  reduced-motion. Full receipts in `receipts/`.

## Files

- `council-babylon.html` — the whole thing (SHA-256 023eac069027adb4ad10e6957512d4a6eeeb2e6d534327f443559258b7accb9e)
- `judge.mjs` + `test300.tsv` — the reproducibility kit
- `receipts/` — SIM-FAR (the ensemble search), GATES-12 (the 12-gate battery),
  T2 (the Babylon rebuild), T3 (the real-GPU test), REPLICATION-CLINC
  (external-corpus replication), REAL-MODEL-SEATS (the persona clone-bloc
  measurement, including the two predictions that failed),
  REAL-MODEL-HARDENING (bootstrap CIs + independent recomputation),
  REAL-MODEL-SEAL (the n=300 extension — P3 sealed, P2/P4 re-failed),
  COMPETENCE-FLOOR (the all-competent council — our own excuse, refuted),
  SECOND-BENCHMARK (OpenBookQA — P1/P3 portable),
  NATURALISTIC-NEGATION (the ¬ claim's inconclusive day in the wild),
  NEGATION-IN-THE-WILD (four corpora, 890 hand labels, one true negation)

© Dripstatic Studios LLC. All rights reserved. Babylon.js is MIT-licensed
(© Microsoft and contributors) and is vendored in minified form inside the HTML.
