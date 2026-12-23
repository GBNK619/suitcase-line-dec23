// One Line from Your Suitcase — make.fun entry
// (u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)
// Writes the suitcase's one line to MAKEFUN_OUTPUT_DIR/entry.txt,
// then reads it back and validates it against the contest gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven days unopened by your door, still holding 14 souvenirs, two unworn outfits, and airport-floor grit in my wheels. The trip ended. My sentence didn't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Read-back validation: exactly the intended line plus one trailing
// newline; a single line of at most 160 characters carrying a
// specific counted detail (a digit), in the suitcase's own voice.
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(LINE + "\n")}, got ${JSON.stringify(readBack)}`,
  );
}
if (
  LINE.length > 160 ||
  LINE.includes("\n") ||
  !/\d/.test(LINE) ||
  LINE.trim() !== LINE ||
  /\s{2,}/.test(LINE)
) {
  throw new Error(`line fails the gate (${LINE.length} chars): ${JSON.stringify(LINE)}`);
}
const wordCount = LINE.split(/\s+/).length;
console.log(
  `wrote entry.txt (${LINE.length}/160 chars, ${wordCount} words, read-back verified):`,
);
console.log(LINE);
