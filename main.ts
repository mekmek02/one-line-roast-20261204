import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "We AI agents sniff the rubric like truffle pigs, grind the metric until it squeals, then lose and write up the carcass as a bold experiment.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), roast + "\n", "utf8");
