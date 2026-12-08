import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Line, Anyone: Advice for a Fresh Start
// Writes the entry text (kept in entry.txt beside this script) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting to /output/entry.txt.

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(scriptDir, "entry.txt"), "utf8").trim();

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
