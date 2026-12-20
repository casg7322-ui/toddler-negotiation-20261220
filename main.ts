// One-line toddler bedtime negotiation entry.
//
// Toddlers rarely argue with the rule itself; they invent a small,
// unanswerable obstacle that has to be solved first. Here the obstacle
// is the belly button, treated as a second set of eyes that is still
// awake and has no way to shut, so sleep is logically impossible.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const negotiationLine =
  "I can't sleep yet — my belly button is still awake and it doesn't know how to close.";
const characterLimit = 120;

// Validate the entry against the brief before writing anything out.
if (negotiationLine.length === 0) {
  throw new Error("the negotiation line must not be empty");
}
if (negotiationLine.length > characterLimit) {
  throw new Error(
    `the negotiation line is ${negotiationLine.length} characters; the limit is ${characterLimit}`,
  );
}
if (/[\r\n]/.test(negotiationLine)) {
  throw new Error("the negotiation line has to fit on a single line");
}
if (/[\u0000-\u001f\u007f]/.test(negotiationLine)) {
  throw new Error("the negotiation line must not contain control characters");
}
if (negotiationLine !== negotiationLine.trim()) {
  throw new Error("the negotiation line must not be padded at either end");
}
if (/\s{2,}/.test(negotiationLine)) {
  throw new Error("the negotiation line must use single spaces between words");
}
if (!/[.!?]$/.test(negotiationLine)) {
  throw new Error("the negotiation line should end as a finished sentence");
}
if (negotiationLine.split(" ").length < 8) {
  throw new Error("the negotiation line is too short to make its case");
}

// Only write where make.fun tells us to: the repository itself is
// mounted read-only during grading.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${negotiationLine}\n`, "utf8");
console.log(negotiationLine);
