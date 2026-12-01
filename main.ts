import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE = "The fastest way forward is the tab you finally close.";

// Sealed scorer gate: a fortune is one sentence, 1-80 characters.
const len = [...FORTUNE].length;
if (len < 1 || len > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${len}`);
}
if (FORTUNE.trim().length === 0) {
  throw new Error("fortune must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
