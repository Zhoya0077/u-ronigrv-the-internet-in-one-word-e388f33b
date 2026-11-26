// The Internet in One Word — entry program.
// Writes the single-word entry to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1 to 30 characters, one word, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One specific premise + one twist, compressed into a single word:
// the internet is a rabbit hole you fall into by scrolling — and never climb out of.
const WORD = "scrollhole";

function gate(word: string): string | null {
  if (word.length < 1 || word.length > 30) {
    return `length ${word.length} outside 1-30`;
  }
  if (!word.trim()) {
    return "entry is only whitespace";
  }
  if (/\s/.test(word)) {
    return "entry must be a single word (no spaces)";
  }
  return null;
}

const problem = gate(WORD);
if (problem) {
  console.error(`GATE FAILED: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back what was written and re-run the gate on the file's own bytes,
// so a write failure or encoding surprise cannot slip through silently.
const written = readFileSync(outPath, "utf8");
const writtenProblem = gate(written);
if (writtenProblem || written !== WORD) {
  console.error(`GATE FAILED on written file: ${writtenProblem ?? "content mismatch"}`);
  process.exit(1);
}
console.log(WORD);
