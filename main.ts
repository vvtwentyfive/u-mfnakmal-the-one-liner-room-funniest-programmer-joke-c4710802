// One-liner entry: writes the joke to entry.txt deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "My code passed review because nobody wanted to admit they didn't understand it either.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line, "utf8");
