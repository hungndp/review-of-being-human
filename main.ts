// One disappointed customer reviews the human product.
//
// The maintenance was done faithfully (daily flossing for 32 years),
// yet the jaw shipped too small for its own wisdom teeth, so the
// dentist had to recall four of them — and support, in the form of
// mother, insists prayer is the warranty. One star out of five.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "I flossed daily for 32 human years, my dentist recalled 4 wisdom teeth my jaw never ordered, and my mother called prayer the warranty";
const PUNCH = ": ★☆☆☆☆.";
const REVIEW = `${SETUP}${PUNCH}`;

// Gate guard, extracted so the checks read as one named rule set:
// 1-180 characters, at most 25 words, exactly one sentence, and a
// five-glyph star rating closing the line. Fail loudly, ship nothing
// invalid.
function assertWithinGate(candidate: string): void {
  const totalChars = [...candidate].length;
  if (totalChars < 1 || totalChars > 180) {
    throw new Error(`gate: ${totalChars} chars, allowed range is 1-180`);
  }
  if (candidate.trim().length === 0) {
    throw new Error("gate: candidate is blank");
  }
  const totalWords = candidate.trim().split(/\s+/).length;
  if (totalWords > 25) {
    throw new Error(`gate: ${totalWords} words exceeds the 25-word cap`);
  }
  const terminators = candidate.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !candidate.endsWith(".")) {
    throw new Error("gate: expected one sentence with a final period");
  }
  if (!/[★☆]{5}\.$/.test(candidate)) {
    throw new Error("gate: missing closing star rating");
  }
}

assertWithinGate(REVIEW);

// Emit the entry file into the harness output directory and echo the
// review so the run log shows exactly what was shipped.
function writeAndVerify(text: string): string {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  const targetPath = join(targetDir, "entry.txt");
  writeFileSync(targetPath, text, "utf8");
  const readBack = readFileSync(targetPath, "utf8");
  if (readBack !== text) {
    throw new Error("verify: entry.txt on disk differs from the review");
  }
  if ([...readBack].length !== [...text].length) {
    throw new Error("verify: entry.txt length changed during write");
  }
  return targetPath;
}

writeAndVerify(REVIEW);
console.log(REVIEW);
