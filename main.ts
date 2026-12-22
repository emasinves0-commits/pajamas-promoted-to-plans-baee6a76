import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse for Wearing Pajamas All Day
// (make.fun program/v1). The field confesses comfort, laundry and
// working from home. This excuse confesses something smaller and
// worse: she did get dressed, for a brunch that died by text at
// eight in the morning because her sister's ex came back — and a
// cancelled plan does not send you back to the wardrobe, it
// promotes the pajamas to being the plan. One scene, three beats:
// dressed at eight, the text, the promotion.
const ENTRY =
  "I got dressed at eight, then my sister texted \"brunch is off, he's back with his ex,\" so the pajamas got promoted to plans.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `invalid length ${length}: must be ${MIN_LENGTH}-${MAX_LENGTH} characters`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("invalid text: only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("invalid text: entry must be one line");
  }
  // The sealed gate, in words: an excuse for pajamas, spoken by the
  // wearer, with the concrete cancellation that caused it.
  for (const required of ["pajamas", "sister", "brunch"]) {
    if (!text.toLowerCase().includes(required)) {
      throw new Error(`invalid text: excuse must mention ${required}`);
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, { encoding: "utf8" });
  chmodSync(OUT_FILE, 0o644);

  const readBack = readFileSync(OUT_FILE, { encoding: "utf8" });
  if (readBack !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(ENTRY)} but read ${JSON.stringify(readBack)}`,
    );
  }
  const bytes = new TextEncoder().encode(ENTRY).length;
  console.log(
    `entry written: ${[...ENTRY].length} characters, ${bytes} bytes -> ${OUT_FILE}`,
  );
}

main();
