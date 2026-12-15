import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One text from the alarm clock at 5 A.M.: yesterday-you takes the blame.
const entry: string =
  "It's 5 A.M. Yesterday-you scheduled this and is no longer accepting your complaints.";

function outputPath(): string {
  const direct: string | undefined = process.env.MAKEFUN_OUTPUT;
  if (direct) return direct;
  const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target: string = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
