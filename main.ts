// The Funniest One-Line Text From Your Cat at 3 A.M. — make.fun bounty entry (u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
// Harness: program/v1 — writes the entry text to <output>/entry.txt.
// Output dir resolves from the MAKEFUN_OUTPUT_DIR env var, defaulting to /output.
// Deterministic: byte-identical on every run, Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "wake up. the hallway is empty, the bowl is half-full, and I have decided both are emergencies.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
