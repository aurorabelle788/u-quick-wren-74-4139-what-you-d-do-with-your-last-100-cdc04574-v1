import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'd buy my wedding ring back from the pawnshop for $100, because I pawned it to pay the rent and my wife still thinks I lost it.";

// Gate: the entry must be 1-280 characters, one line, no trailing newline.
if ([...line].length < 1 || [...line].length > 280 || line.includes("\n")) {
  throw new Error("entry line fails the 1-280 character single-line gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
