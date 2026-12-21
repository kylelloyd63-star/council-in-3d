import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadFixture } from "./judge.mjs";

const fixture = readFileSync(new URL("test300.tsv", import.meta.url), "utf8").replaceAll("\r\n", "\n");

test("line endings preserve the benchmark", () => {
  assert.deepEqual(loadFixture(fixture), loadFixture(fixture.replaceAll("\n", "\r\n")));
});

test("reject missing, extra, malformed and silently edited rows", () => {
  for (const bad of [fixture.slice(fixture.indexOf("\n") + 1), fixture + "extra row\n",
    fixture.replace("\twave\t", "\tinvalid\t"), fixture.replace("direct-varied", "altered")]) {
    assert.throws(() => loadFixture(bad));
  }
});
