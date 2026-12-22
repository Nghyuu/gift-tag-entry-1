import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "To: Ben. From: the neighbor's cat. I've slept on your warm car hood since August. This lint roller is rent.";

// Bounty limit: one gift tag, 120 characters or fewer, on a single line.
if (line.length > 120 || line.includes("\n")) {
  throw new Error(`gift tag must be one line of <=120 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader owns the output directory; ignore chmod failures there.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
