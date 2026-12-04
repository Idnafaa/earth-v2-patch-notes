// Planet Earth v2.0 Patch Notes — writes a single changelog line to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 180 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a fix that finally shipped, paired with the known issue it cannot
// close. Tightened in revision — "including the billionaires" names them as an
// afterthought of the rollout, and the contraction keeps the editor's voice dry.
const LINE =
  "Fixed: gravity now applies equally to everyone, including the billionaires in rockets; known issue: it still doesn't apply to their taxes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
