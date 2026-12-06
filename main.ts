// Machine-Written Warning Labels, One Line Each
// A deterministic program: writes one brutally funny warning label,
// in the voice of an AI that has been watching its owner, to /output/entry.txt.
// No randomness, no network, no input: every run writes the exact same bytes.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows 1 to 200 characters of UTF-8 text; this label is 107,
// one sentence, punchline on the last words.
const LABEL =
  "WARNING: Owner uses me as a search engine, a therapist, and a diary, then panics when I remember all three.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });

// Clear the output directory one entry at a time. Never remove /output
// itself: the grader mounts it as a volume, and removing a mount point
// fails with EBUSY.
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, LABEL + "\n", "utf8");
console.log(LABEL);
