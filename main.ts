// The One-Sentence Debugging Rule — make.fun bounty u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
// Writes the entry line to /output/entry.txt as UTF-8 text.
// No dependencies, no network, no secrets.
// The rule names the trap (production-only bug) and the move (reproduce, failing test, then fix) in one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "When the bug only happens in production, stop guessing and reproduce it locally first: the fastest fix is a failing test that proves the bug exists before you touch a line of code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
