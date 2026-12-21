# Council in 3D

[Open the demo](https://kylelloyd63-star.github.io/council-in-3d/) and try **“don't dance”**.
The seven-way vote returns `dance`. The symbol veto changes that answer to
`abstain`. Switch rules to see which actions each one prevents and which
valid requests it misses.

The page runs JavaScript implementations of the voting rules, including
approximations of classifiers originally written in several languages.
It runs locally in a browser without a model download or a hosted inference
service. Open [council-babylon.html](council-babylon.html) directly for
offline use. If WebGL is unavailable the votes still appear as text.

## Reproduce the comparison

From a checkout, use Node.js 24.2 or later. No npm packages are needed.

```sh
node judge.mjs
node --test judge.test.mjs
```

The [judge](judge.mjs) runs the classifier code embedded in the page.
It checks the [fixture](test300.tsv), compares all four rules and verifies
the percentages displayed in the demo. It also checks the example above
and a separate 24-row demonstration. To verify the release files on Linux,
run `sha256sum -c SHA256SUMS.txt`.

| Decision rule | Correct out of 300 | Wrong actions | Missed actions |
|---|---:|---:|---:|
| Council of 7 | 185 (61.7%) | 49 | 66 |
| Symbol veto | 206 (68.7%) | 27 | 67 |
| Roc veto | 167 (55.7%) | 11 | 122 |
| Hybrid2 | 219 (73.0%) | 30 | 51 |

A **wrong action** is an incorrect prediction other than `abstain`.
A **missed action** is an abstention when the label calls for an action.
Correct abstentions count as correct. There are 100 rows labeled `abstain`.
Moving from the council to the Roc veto prevented 38 wrong actions in
aggregate but missed 56 more requested actions. The preferred trade-off
depends on what each kind of mistake costs.

## What changes if each phrase counts once?

The original 300 rows contain **252 distinct text strings**. Repeated strings
have consistent labels. The judge also counts each exact string once, in
first-occurrence order, without editing or normalizing its text.

| Decision rule | Correct out of 252 | Wrong actions | Missed actions |
|---|---:|---:|---:|
| Council of 7 | 155 | 33 | 64 |
| Symbol veto | 169 | 18 | 65 |
| Roc veto | 134 | 5 | 113 |
| Hybrid2 | 183 | 20 | 49 |

Both comparisons use the same author-created examples. Repetitions and
related paraphrases limit conclusions about unfamiliar commands. Several
rules share behavior. A majority vote is no guarantee of independent evidence.
These counts describe this fixture and cannot establish safety in deployment.

## What the other reports cover

- [Rule selection](receipts/SIM-FAR.md), [implementation checks](receipts/GATES-12.md)
  and [rendering observations](receipts/T3-GPU-RECORD.md) describe earlier
  experiments. Reported agreement with native implementations includes
  271/300 for Uiua and 300/300 for six other classifiers. The native
  programs and original build inputs are outside this checkout.
- The [CLINC150 experiment](receipts/REPLICATION-CLINC.md) used constructed
  negations. The [four-corpus follow-up](receipts/NEGATION-IN-THE-WILD.md)
  found only one qualifying natural example under its selection rule.
  That is insufficient to establish effectiveness on everyday speech.
- The [ARC-Easy](receipts/REAL-MODEL-SEAL.md) and
  [OpenBookQA](receipts/SECOND-BENCHMARK.md) reports compare persona prompts
  with different model families. The authors reported greater within-model
  agreement. The reported majority-vote improvement missed the stated
  three-point target on ARC-Easy. The [competence check](receipts/COMPETENCE-FLOOR.md)
  also missed it. These results depend on the tested models and tasks.

The [historical reports](receipts/) preserve the original claims, filenames
and hashes. Some refer to external evaluation scripts, model weights, data,
pre-registration material and per-item outputs that are unavailable here.
The browser judge verifies only the included JavaScript comparison.
The original page hash belongs to the [archived revision](https://github.com/kylelloyd63-star/council-in-3d/blob/5b57f2a6e804345d168c8b130ce50300dcb83661/council-babylon.html).
[Current checksums](SHA256SUMS.txt) cover the updated page.

## Rights and attribution

© Dripstatic Studios LLC. All rights reserved. Public access grants no
general open-source license to the project's original material.
Babylon.js 9.38.0 is distributed under Apache-2.0. See
[third-party notices and research sources](THIRD_PARTY_NOTICES.md)
for its terms and attribution. External datasets and models have their own terms.
