// Run the exact JavaScript classifiers embedded in the local page.
// Like any source file, review the page before running code from an unfamiliar fork.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = name => readFileSync(new URL(name, import.meta.url), "utf8");
const labels = new Set(["dance", "wave", "duck", "bow", "stop", "abstain"]);
const expected = {
  // Correct, wrong actions, missed actions. Separate rows, distinct phrases and demo cases.
  council: [[185, 49, 66], [155, 33, 64], [14, 6, 4]],
  symveto: [[206, 27, 67], [169, 18, 65], [15, 5, 4]],
  rocveto: [[167, 11, 122], [134, 5, 113], [16, 0, 8]],
  hybrid2: [[219, 30, 51], [183, 20, 49], [14, 7, 3]]
};

export function loadFixture(tsv) {
  const normalized = tsv.replaceAll("\r\n", "\n");
  const rows = normalized.replace(/\n$/, "").split("\n").map(line => line.split("\t"));
  assert.equal(rows.length, 300, "Expected 300 benchmark rows");
  const unique = new Map();
  for (const row of rows) {
    const [text, label, group] = row;
    assert.ok(row.length === 3 && text.trim() && labels.has(label) && group.trim(), "Invalid benchmark row");
    if (unique.has(text)) assert.equal(unique.get(text), label, "Conflicting labels");
    unique.set(text, label);
  }
  assert.equal(unique.size, 252, "Distinct phrase count changed");
  assert.equal(createHash("sha256").update(normalized).digest("hex"),
    "eca56d85f16bdce1e08bb08599bec88f3f05b035d7038ddf8e7ea85fe6832a9b", "Fixture content changed");
  return [rows, [...unique]];
}

function pageCore() {
  const blocks = read("council-babylon.html").split(/\/\/ ==CORE-(?:START|END)==/);
  assert.equal(blocks.length, 3, "Expected one page classifier block");
  return new Function(blocks[1] + "\nreturn { classifyAll, STORM, SHIELDS };")();
}

function score(cases, mode) {
  let correct = 0, wrong = 0, missed = 0;
  for (const [output, label] of cases) {
    const vote = output[mode];
    assert.ok(labels.has(vote) && labels.has(label), "Unknown prediction or label");
    if (vote === label) correct++;
    else if (vote === "abstain") missed++;
    else wrong++;
  }
  return [correct, wrong, missed];
}

if (typeof import.meta.main !== "boolean") throw new Error("Use Node.js 24.2 or later");
if (import.meta.main) {
  const [rows, distinct] = loadFixture(read("test300.tsv"));
  const { classifyAll, STORM, SHIELDS } = pageCore();
  assert.equal(STORM.length, 24);
  assert.deepEqual(Object.keys(SHIELDS).sort(), Object.keys(expected).sort());
  for (const [i, group] of [rows, distinct, STORM].entries()) {
    const outputs = group.map(([text, label]) => [classifyAll(text), label]);
    console.log(["Benchmark rows", "Distinct phrases", "Demo cases"][i], outputs.length);
    for (const [mode, results] of Object.entries(expected)) {
      const counts = score(outputs, mode);
      assert.deepEqual(counts, results[i], mode);
      if (i === 0) {
        const percent = n => (100 * n / rows.length).toFixed(1) + "%";
        assert.equal(SHIELDS[mode].acc, percent(counts[0]), "Page accuracy differs");
        assert.equal(SHIELDS[mode].wrong, percent(counts[1]), "Page wrong-action rate differs");
      }
      const [correct, wrong, missed] = counts;
      console.log(`PASS ${mode}: ${correct} correct, ${wrong} wrong actions, ${missed} missed actions`);
    }
  }
  const flip = classifyAll("don't dance");
  assert.equal(flip.council, "dance");
  assert.equal(flip.symveto, "abstain");
  assert.equal(flip.hybrid2, "abstain");
  console.log("PASS flip phrase");
}
