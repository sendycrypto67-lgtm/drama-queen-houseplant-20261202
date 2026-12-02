// Drama Queen Houseplant — entry program.
//
// Writes the single line a neglected houseplant says after three weeks
// without water, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. This program checks that
// before writing, so a bad line can never reach the judge. The output
// is a fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)
// Test locally with a scratch dir:
//   MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
// The program writes no trailing newline, so the file is exactly the
// line itself — 88 bytes, one line, no extra whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 88 characters, 16 words, one line.
// The plant is a drama queen in the theatrical sense: it does not beg
// for water, it accuses. Its owner tells guests it "thrives on
// neglect" — a lie the plant has heard too many times — and answers
// with the most dramatic confession it can stage: it has spent three
// weeks method-acting a corpse. The betrayal is the owner's public
// lie; the doom is the corpse; the laugh is the deadpan precision of
// "method-acting" applied to a dying plant.
const LINE =
  "You tell guests I thrive on neglect. I have been method-acting a corpse for three weeks.";

const MAX_CHARS = 140;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 140 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
