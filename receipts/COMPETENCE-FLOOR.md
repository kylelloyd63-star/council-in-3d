# Gate 7 (poke round 3) — the competence-floor council: INTERPRETATION REFUTED

P2 failed at n=100 and again at n=300: the diverse council
(Qwen-neutral + SmolLM2 + OLMo-2-1B at 0.373) gained only +2.0 pts over
its median member against a ≥3 bar. The lab's standing interpretation —
"diversity pays only when every seat is individually competent" — was an
interpretation, not a measurement. This gate measured it: swap the
near-chance seat for a competent third family on the same frozen 300
ARC-Easy items and re-test P2's original diverse bar.

## Headline verdict — INTERPRETATION REFUTED

The new seat is not merely competent, it is the strongest seat in the
entire experiment (0.900). Every seat in the new council clears the
competence bar, two of three score ≥0.88 — and the council still gains
nothing: **−1.3 pts over its median member** against the pre-registered
≥+3 bar, and **−3.0 pts below its best member**. Full competence of every
seat is not sufficient for a majority council to beat its own median
member. The old council's +2.0 was not diversity beginning to pay; it
was an artifact of a low median (0.687). Raise the floor and the tax
majority voting puts on the stronger members is still there.

## The new seat — fallback used, primary unavailable

The brief's primary (Phi-3.5-mini-instruct GGUF from a microsoft
official repo) does not exist: HuggingFace has no microsoft GGUF repo
for this model (author search returns only the transformers and ONNX
repos; the repo path itself returns 401, HF's response for a
nonexistent repo). Per the brief's pre-registered fallback, the seat is
Llama-3.2-3B-Instruct GGUF from unsloth (ungated, `gated: False`
verified via the HF API before download):

| Field | Value |
|---|---|
| Repo | `unsloth/Llama-3.2-3B-Instruct-GGUF` |
| File | `Llama-3.2-3B-Instruct-Q4_K_M.gguf` |
| Size | 2,019,377,600 bytes (matches HF blob size exactly) |
| SHA-256 | `6c99cc00ae910f6a532a80022cb4bc1939094527a089c29294b841c0bd87f74d` (matches HF LFS hash) |
| Local file | `models/llama-3.2-3b-instruct-q4_k_m.gguf` |

## Seat result (300 items, 300/300 verified before councils)

| Seat | Accuracy | Correct | Wrong | Abstain |
|---|---|---|---|---|
| **llama_neutral (new)** | **0.900** | 270 | 30 | 0 |
| qwen_neutral | 0.883 | 265 | 35 | 0 |
| smollm2_neutral | 0.687 | 206 | 94 | 0 |

Competence bar for the new seat: ≥0.60 — cleared by 30 pts. Zero
unparseable completions; stored `correct` flags re-verified 300/300.

## Council table

| Council | Accuracy | Correct/Wrong/Abstain | Median member | Gain vs median | Gain vs best |
|---|---|---|---|---|---|
| OLD diverse (Qwen + SmolLM2 + OLMo 0.373) | 0.707 | 212/44/44 | 0.687 | **+2.0 pts** | −17.7 pts |
| NEW diverse (Qwen + SmolLM2 + Llama 0.900) | 0.870 | 261/27/12 | 0.883 | **−1.3 pts** | −3.0 pts |

Pre-registered prediction: new council gains ≥3 pts over its median
member. Measured: −1.3 pts. **Fails by 4.3 pts.** The new council is far
better than the old one in absolute terms (0.870 vs 0.707) — and still
finishes below both of its strong members (0.883, 0.900). The remaining
drag is structural: SmolLM2 (0.687, above the competence bar but far
below the other two) keeps forming 2–1 majorities with a strong seat
against the other strong seat, and 12 items end in 1–1–1 abstentions.

Sanity anchor: `gate7_stats.py` also recomputed the OLD council from
the cached raw files — 212/44/44, gain +2.0 — matching
`move2x-results.json` exactly.

## Veto overlay on the new council (reported, no bar in this gate)

93 of 300 items were 2–1 splits and vetoed (71 correct + 22 wrong):
wrong answers 27 → 5 (**5.4×** reduction), accuracy 0.870 → 0.633
(**23.7 pts cost**). The exchange rate improved versus the OLMo council
at n=300 (6.3× at 41.0 pts cost) but would still fail P4's original
≤20-pt cost bar. Regime-dependence of the veto, third measurement:
cheaper with competent seats, still not cheap.

## Does the new seat behave like a family?

| Pair | Agreement (all 300 items) |
|---|---|
| llama_neutral \| qwen_neutral | 0.863 |
| llama_neutral \| smollm2_neutral | 0.710 |

For reference, Move 2's cross-family pairs at n=300: Qwen–SmolLM2
0.687, Qwen–OLMo 0.400, SmolLM2–OLMo ~0.41; the persona bloc sits at
0.95–0.97. Llama's 0.863 with Qwen is above the old cross-family range
but is mechanically inflated by shared correctness: two seats at 0.900
and 0.883 must agree on at least ~78% of items by both being right.
It is nowhere near persona-bloc territory, and its 0.710 against
SmolLM2 is in the normal cross-family band. Nothing here suggests the
new seat is a clone of anything.

## What this does to the road-to-10 claims

- The sentence "diversity pays only when every seat is individually
  competent" should be retired or rewritten. Measured replacement:
  at both competence regimes tested, the 3-seat majority council failed
  to beat its median member by the pre-registered margin — with a
  near-chance seat it gained +2.0 over a low median; with every seat
  competent it lost −1.3 to a high one. Diversity raised the council's
  absolute accuracy only by replacing a bad member with a good one,
  which is member quality, not a voting effect.
- P2's diverse half stays FAILED at n=300 under both compositions.
  Nothing in this gate rescues it, and package copy should not imply
  the competence-floor reading survived — it didn't.

## Execution notes (disclosed, not hidden)

- **Same everything per call:** llama.cpp b12823 `llama-server`, CPU
  only on this VM, `-t 4 -c 2048 --jinja -ngl 0`, the GGUF's embedded
  chat template, neutral system prompt and user template copied from
  `move2x-manifest.json`, temperature 0, max_tokens 8, Move 2 parse
  rules (first standalone A–D letter; unparseable = ABSTAIN). The two
  existing seats' 600 + 1,200 cached calls were reused untouched;
  `gate7-raw.jsonl` (SHA-256 `89256bc6…`) holds only the new seat's 300.
- **Concurrency:** Gate 8 ran inference on this VM throughout (its own
  llama-server on port 18108). This gate used port 18107 and only ever
  terminated PIDs it started; Gate 8's processes were never touched.
- **Two interruptions, both recovered by resume.** (1) After 97 items
  the first llama-server died mid-request (RemoteDisconnected — the
  same crash family the Gate 4 extension hit under memory pressure;
  server stderr was devnull'd, cause not established). (2) After 163
  items the detached runner was killed silently with its exec session
  group (no traceback; the same event took out a monitoring waiter).
  The final leg ran under `setsid` and completed cleanly. All cached
  rows were reused; no item was ever run twice into the file (300 rows,
  300 unique item_ids, verified).
- **Pace:** 20.7–28.3 s/call across legs under contention; ~2.6 h of
  inference wall clock for 300 calls, spread across the afternoon.

## Files

- `GATE7-COMPETENCE.md` — this report
- `gate7-results.json` — full stats (SHA-256 `53e695c7…`)
- `gate7-raw.jsonl` — the new seat's 300 raw completions
- `gate7_run.py` — resumable runner (pid-tracked server, port 18107)
- `gate7_stats.py` — council/veto/agreement computation (council and
  veto functions verbatim from `move2x_stats.py`)
- `gate7-run.log`, `gate7-run3.log`, `gate7-run-crash1.log`,
  `gate7-run-killed2.log` — run logs, including both failure records
