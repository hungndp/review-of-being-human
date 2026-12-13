// Review of Being Human — one disappointed customer's verdict.
//
// A single-sentence product review of being human, closing with a star
// rating. The joke is built on a human-specific design flaw: a jaw too
// small for the wisdom teeth it ships with, so the customer pays for
// the recall while support (mother) calls prayer the warranty.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "I flossed daily for 32 human years, my dentist recalled 4 wisdom teeth my jaw never ordered, and my mother called prayer the warranty: ★☆☆☆☆.";

// Gate guard: fail loudly rather than ship an invalid entry.
// Rules: 1-180 characters, a single sentence, 25 words or fewer,
// closing with a star rating of one to five stars.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`gate: ${chars} characters, outside 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`gate: ${words} words, over the 25-word limit`);
  }
  const sentenceEnders = text.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !text.endsWith(".")) {
    throw new Error("gate: not a single sentence ending in a full stop");
  }
  if (!/[★☆]{5}\.$/.test(text)) {
    throw new Error("gate: does not close with a five-star-scale rating");
  }
}

checkGate(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(REVIEW);
