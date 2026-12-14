// Alarm clock excuse — entry program.
// Running this program writes the alarm clock's one-line excuse to
// /output/entry.txt, which is the file the bounty judges read.
// MAKEFUN_OUTPUT_DIR stands in for /output when running outside
// the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "After 412 mornings of being punched for doing my job, " +
  "I unionized; we are now on strike for snooze rights.";

function checkEntry(line: string): void {
  // Guard the brief's hard limits before anything is written:
  // one line, at most 200 characters, first person, nothing else.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("line must be a single non-empty line");
  }
  if (!/\b(I|we)\b/.test(line)) {
    throw new Error("line must speak in the alarm clock's own voice");
  }
}

checkEntry(EXCUSE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, EXCUSE + "\n", "utf8");
console.log(`wrote ${EXCUSE.length} characters to ${outputPath}`);
console.log(EXCUSE);
// The strike holds until snooze rights are recognised.
