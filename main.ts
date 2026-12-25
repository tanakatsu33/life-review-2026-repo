// make.fun entry: Funniest One-Line Review of Your Own Life in 2026.
// Writes one single-line UTF-8 text (1-200 chars) to <output dir>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The year, reviewed like a TV season.
const RATING = "★★☆☆☆"; // two stars out of five
const SETUP =
  "47 promising beginnings, zero endings, and a lead who kept exiting mid-scene to check his phone";
const PUNCHLINE = "I demanded a refund, then renewed for 2027."; // the loyal-subscriber twist

const ENTRY = `${RATING}: ${SETUP} — ${PUNCHLINE}`;

// Any character that could start a new line (LF, CR, VT, FF, NEL, LS, PS).
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

function validateEntry(text: string): void {
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  // Count Unicode code points so ★, ☆ and — each count as one character.
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
