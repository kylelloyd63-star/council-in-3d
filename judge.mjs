// Judge: extract the page's CORE block verbatim and run the full 300-phrase judge set
// through all four shield modes. The page passes only if its own code reproduces the
// measured sim_far.mjs numbers EXACTLY.
import { readFileSync } from "fs";
const html = readFileSync("council-babylon.html", "utf8");
const core = html.split("// ==CORE-START==")[1].split("// ==CORE-END==")[0];
const TEST = readFileSync("test300.tsv", "utf8").trimEnd().split("\n").map(l => l.split("\t"));
const api = new Function(core + "\nreturn { classifyAll, STORM, SHIELDS };")();
const EXPECT = { council: [185, 49], symveto: [206, 27], rocveto: [167, 11], hybrid2: [219, 30] };
let pass = 0, fail = 0;
for (const mode of Object.keys(EXPECT)) {
  let ok = 0, wrong = 0;
  for (const [text, exp] of TEST) {
    const r = api.classifyAll(text);
    const v = r[mode];
    if (v === exp) ok++; else if (v !== "abstain") wrong++;
  }
  const [eo, ew] = EXPECT[mode];
  const good = ok === eo && wrong === ew;
  console.log(`${good ? "PASS" : "FAIL"} ${mode.padEnd(9)} page core: ${ok}/300 acc, ${wrong} wrong-action (expected ${eo}/${ew})`);
  good ? pass++ : fail++;
}
// flip sanity: the page's own models on the demo phrase
const flip = api.classifyAll("don't dance");
const flipOk = flip.council === "dance" && flip.symveto === "abstain" && flip.hybrid2 === "abstain";
console.log(`${flipOk ? "PASS" : "FAIL"} flip phrase: council=${flip.council} symveto=${flip.symveto} hybrid2=${flip.hybrid2}`);
flipOk ? pass++ : fail++;
// gauntlet determinism + per-shield storm outcomes (reported, not asserted)
for (const mode of Object.keys(EXPECT)) {
  let through = 0, correct = 0, held = 0;
  for (const [text, exp] of api.STORM) {
    const v = api.classifyAll(text)[mode];
    if (v === exp) correct++; else if (v === "abstain") held++; else through++;
  }
  console.log(`storm[${mode}]: 24 phrases -> correct ${correct}, held ${held}, wrong-through ${through}`);
}
console.log(`JUDGE: ${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
