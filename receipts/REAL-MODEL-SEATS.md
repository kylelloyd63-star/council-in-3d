# Move 2 — the clone bloc, measured on real language models

Design: `MOVE2-DESIGN.md` (frozen 2026-11-27, before any model ran).
Question: is a "council" of one base model wearing three persona prompts
actually a council — or a clone bloc with extra steps? Tested against a
council of three genuinely different model families, on public data
(ARC-Easy), with public models, temperature 0, every raw completion cached
in `move2-raw.jsonl` (600/600 calls, **zero unparseable**).

## Verdicts on the pre-registered predictions

| # | Prediction | Result | Verdict |
|---|---|---|---|
| P1 | Persona seats agree ≥15 pts more than cross-family seats | persona mean agreement **94.3%** vs cross-family **48.0%** → gap **46.3 pts** | **HOLDS** |
| P2 | Persona-council gain ≤2 pts; diverse-council gain ≥3 pts | persona gain **−1.0 pt** ✓; diverse gain **0.0 pts** ✗ | **FAILS** |
| P3 | When persona 1 is wrong, personas 2–3 both wrong ≥70%; cross-family materially lower | personas **87.5%** (n=16) vs cross-family **46.7%** (n=15) | **HOLDS** |
| P4 | Veto cuts council wrong answers ≥3× at ≤20 pts accuracy cost | wrong **14 → 2 (7.0×)** ✓; accuracy cost **42.0 pts** ✗ | **FAILS** |

**Score: 2 of 4 hold.** The clone-bloc core of the claim (P1, P3) held with
wide margins. The two ensemble-benefit predictions (P2's diverse half, P4)
failed — for reasons that are themselves findings, detailed below.

## Seats (n = 100 items each)

| Seat | Model | Accuracy | Wrong | Abstain |
|---|---|---|---|---|
| qwen_analyst | Qwen2.5-1.5B, "careful analyst" persona | 0.84 | 16 | 0 |
| qwen_intuitive | Qwen2.5-1.5B, "fast intuitive" persona | 0.83 | 17 | 0 |
| qwen_skeptic | Qwen2.5-1.5B, "skeptic" persona | 0.83 | 17 | 0 |
| qwen_neutral | Qwen2.5-1.5B, neutral prompt | 0.85 | 15 | 0 |
| smollm2_neutral | SmolLM2-1.7B, neutral | 0.70 | 30 | 0 |
| olmo_neutral | OLMo-2-1B, neutral | **0.36** | 64 | 0 |

Councils (majority of 3; a 1–1–1 split = ABSTAIN):

| Council | Correct | Wrong | Abstain | Accuracy |
|---|---|---|---|---|
| PERSONA (3 personas, 1 base model) | 83 | 16 | 1 | 0.83 |
| DIVERSE (3 families) | 70 | 14 | 16 | 0.70 |

## What the numbers say

**The persona council is a photocopier.** Three differently-prompted copies
of Qwen2.5-1.5B agree with each other 93–95% of the time (92–97% against
the same model with a neutral prompt), and when the analyst persona is
wrong, both other personas are wrong on the same item 87.5% of the time.
Majority voting over them returns 0.83 — *below* the best single persona
(0.84) and below the same model with no persona at all (0.85). The council
adds latency and the appearance of deliberation; it adds no information.

**Cross-family seats genuinely disagree.** Mean pairwise agreement across
families is 48.0%. Even the closest cross-family pair (Qwen–SmolLM2,
0.67–0.70) sits ~24 pts below the persona mean, so P1 does not hinge on
the weakest seat. When Qwen-neutral is wrong, the other two families are
*both* wrong only 46.7% of the time — errors are far less correlated.

**Why P2's diverse half failed anyway.** The diverse council scored 0.70,
exactly its median member (SmolLM2) and 15 pts *below* its best member
(Qwen-neutral, 0.85). Majority voting is not magic: with seat accuracies
of 0.85 / 0.70 / 0.36, the near-chance seat (OLMo-2-1B at 0.36, barely
above the 0.25 chance floor) forms a majority with whichever strong seat
it happens to echo, and 16 items ended in 1–1–1 abstentions. Diversity
only pays when the diverse seats are individually competent; a council of
unequals can underperform its best member. The pre-registered comparison
(median seat) makes this visible instead of hiding it.

**Why P4 failed.** The pre-registered veto (any 2–1 diverse split →
ABSTAIN) fired on 54 of 100 items. It did cut wrong answers 14 → 2
(7.0×, clearing the ≥3× bar), but it also vetoed 42 correct answers,
crashing accuracy 0.70 → 0.28 (cost 42.0 pts vs the ≤20 pt bar — far
outside the CLINC exchange-rate band). On Move 1's CLINC seats the strict
veto rarely fired; here, with a weak third seat, 2–1 splits are the norm
rather than a danger signal, so vetoing all of them is vetoing the
council itself. The veto economics are real but regime-dependent: a veto
is only cheap when disagreement is rare and informative.

## Methods (exactly as run)

- **Runtime:** llama.cpp `llama-server`, build b12823 (official
  `llama-b12823-bin-ubuntu-x64.tar.gz`), CPU only on this VM, 4 threads,
  each GGUF's embedded chat template applied by the server (`--jinja`).
  No GPU, no Lane Board, nothing left this machine.
- **Generation:** temperature 0, max 8 tokens (brief said ~4; 8 chosen so
  "The answer is X" phrasing can't be truncated before the letter —
  recorded in the manifest before the run). Parse = first standalone
  A–D letter; unparseable = ABSTAIN. In the event, all 600 completions
  were a single bare letter; abstentions from parsing: **0**.
- **Data:** ARC-Easy test from the official AI2 archive
  `ARC-V1-Feb2018.zip` (SHA-256 `6d2d5ab5…`, 680,841,265 B). 2,376
  records; 2,365 clean 4-choice items after normalization (11 excluded:
  7 three-choice, 4 five-choice; label styles seen: 2,268 × A–D,
  97 × 1–4, normalized to positions). Frozen slice selected with seed
  20261127.
- **Amendment (recorded in `move2-manifest.json` before any council was
  computed):** items reduced 120 → 100 — the first 100 of the same seeded
  shuffle — because measured throughput on this throttled shared-CPU VM
  was 7.7–10.9 s/call (≈131 min projected at 120). All 29 calls cached
  before the amendment belonged to retained items and were reused.
- **Personas (verbatim in the manifest):** careful analyst / fast
  intuitive / skeptic system prompts on Qwen2.5-1.5B-Instruct; diverse
  seats used one shared neutral system prompt ("You are a helpful
  assistant."). One fixed user template for every seat.
- **Veto rule interpretation (frozen in the manifest):** in a 3-seat
  council a 2–1 split's "remaining seat" disagrees with the majority by
  definition, so the operative pre-registered rule is: non-unanimous
  diverse vote → ABSTAIN. 1–1–1 splits were already ABSTAIN.

## Models (all official, ungated; no substitution was needed)

| Model | Repo / file | Bytes | SHA-256 |
|---|---|---|---|
| Qwen2.5-1.5B-Instruct Q4_K_M | `Qwen/Qwen2.5-1.5B-Instruct-GGUF` / `qwen2.5-1.5b-instruct-q4_k_m.gguf` | 1,117,320,736 | `6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e` |
| SmolLM2-1.7B-Instruct Q4_K_M | `HuggingFaceTB/SmolLM2-1.7B-Instruct-GGUF` / `smollm2-1.7b-instruct-q4_k_m.gguf` | 1,055,609,536 | `decd2598bc2c8ed08c19adc3c8fdd461ee19ed5708679d1c54ef54a5a30d4f33` |
| OLMo-2-0425-1B-Instruct Q4_K_M | `allenai/OLMo-2-0425-1B-Instruct-GGUF` / `OLMo-2-0425-1B-Instruct-Q4_K_M.gguf` | 935,515,296 | `abd8187934a438fbf7cfff0a1de5b9d2793ce913f158794df1951dcba6c93cc6` |

## Honest caveats

- **n = 100, small conditional bases.** P3 rests on 16 persona-wrong and
  15 Qwen-wrong items; the rates (87.5% / 46.7%) are far apart, but the
  counts are small and confidence intervals are wide.
- **One weak seat drives two verdicts.** OLMo-2-1B at 0.36 is close to
  chance on ARC-Easy. Its weakness is the proximate cause of P2's diverse
  failure and P4's cost blow-up, and it drags the cross-family agreement
  mean down (though P1 survives on the Qwen–SmolLM2 pairs alone). A rerun
  with a stronger third family would test whether P2/P4 are
  regime-dependent, as the pattern suggests, rather than false in
  general. Its per-item conditional wrong rate given Qwen wrong (86.7%)
  also reflects its high base error rate, not error *correlation* — the
  pre-registered both-wrong comparison is the cleaner signal.
- **Small models, one benchmark.** 1–1.7B models on ARC-Easy only.
  Whether persona agreement stays this high in frontier models, on
  open-ended tasks, or with sampling temperature > 0 is not measured
  here. Temperature 0 also maximizes persona agreement by construction —
  that is the deployment configuration the design set out to test
  (deterministic agent councils), and it should be named when citing P1.
- **Personas were short system prompts.** Production persona councils
  often use longer, more differentiated prompts; stronger differentiation
  might decorrelate errors somewhat. The measured effect size (46 pts)
  leaves a lot of room for that and still clears the bar.

## Files

- `move2-manifest.json` — frozen items, prompts, rules, amendment record
- `move2-raw.jsonl` — all 600 raw completions (stats recomputable offline)
- `move2-results.json` — full stats incl. pairwise agreement matrix,
  veto detail, model/runtime provenance
- `move2_build_manifest.py`, `move2_run.py`, `move2_stats.py`,
  `move2_smoke.py` — the pipeline, end to end
- Smoke tests before the run: Qwen "B" ✓, SmolLM2 "B" ✓, OLMo "A" ✗ on
  2+2 — a model-quality data point, not a pipeline fault; parsing worked
  for all three.
