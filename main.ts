import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I've kept your rice warm for six years and you still measure the water with your finger like it's a magic trick — click, it's done, and I'm not telling you how.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`);
// The cooker has spoken: six years of warm rice, zero measuring cups.
