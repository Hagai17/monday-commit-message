// The Monday Morning Commit Message
// Writes a single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (or $OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final text, picked after two rounds of local duels against five rival
// archetypes under the published judge brief (see ../notes.md):
// the apology-email retry loop is itself the outage — the reversal lands
// in the last four words, and 6:04am keeps the panic specific.
const ENTRY =
  "fix: disable the retry loop that has emailed 40,000 users 'sorry for the outage' every 90 seconds since 6:04am — it was the outage";

function main(): void {
  // Gate self-check: 1-200 chars, non-blank, a single sentence.
  if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry fails the length gate (${ENTRY.length} chars)`);
  }
  const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
