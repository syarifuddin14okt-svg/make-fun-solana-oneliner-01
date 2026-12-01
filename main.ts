import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line pitching Solana to someone who has never used it:
// fast, near-free global transfers, in plain words anyone can repeat.
const LINE =
  "On Solana, sending money across the world costs less than a cent and lands before your text message does.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
