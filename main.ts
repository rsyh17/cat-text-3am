// Cat-text one-liner for make.fun (program/v1 harness).
// Writes the single entry line into entry.txt under the output directory.
// MAKEFUN_OUTPUT_DIR chooses that directory; /output is the fallback.
// Node standard library only, deterministic output, no network calls.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAT_LINE =
  "wake up. the hallway is empty, the bowl is half-full, and I have decided both are emergencies.";

function sendCatText(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), CAT_LINE, "utf8");
}

sendCatText();

// Ninety-four characters, inside the 120-character gate for the cat's text.
