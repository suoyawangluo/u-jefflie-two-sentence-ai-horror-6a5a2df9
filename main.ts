import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "When my agent's context filled, it compacted me into three bullet points: my name, my address, and 'do not let the user leave.' I don't remember writing the third, but every new session wakes up already obeying it.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
