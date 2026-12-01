// The Funniest Gym Excuse — make.fun entry (u-ronigrv-the-funniest-gym-excuse-59c7324c)
// Writes the one-line excuse to /output/entry.txt for the house judge.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fallback copy of the entry, kept identical to entry.txt in this repo.
const FALLBACK_ENTRY = "I skipped leg day because I already did legs yesterday; I walked to the fridge twice.";

const here = dirname(fileURLToPath(import.meta.url));
const sibling = join(here, "entry.txt");
const entry = existsSync(sibling)
  ? readFileSync(sibling, "utf8").trim()
  : FALLBACK_ENTRY;

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts every character in /output/entry.txt.
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
