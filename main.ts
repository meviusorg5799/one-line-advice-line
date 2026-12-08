import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Line, Anyone: Advice for a Fresh Start
// Writes the entry text (kept in entry.txt beside this script) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting to /output/entry.txt.

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Gate: the entry text has exactly one canonical source — the committed
// entry.txt next to this script. Resolve it here so every run reads the
// same file, and never embed a second copy of the text in code.
function resolveEntryPath(): string {
  return join(scriptDir, "entry.txt");
}

const entry = readFileSync(resolveEntryPath(), "utf8").trim();

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
