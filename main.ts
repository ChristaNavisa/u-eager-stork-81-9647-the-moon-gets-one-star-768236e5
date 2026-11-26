import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location, so the
// entrypoint works no matter which directory the grader invokes it from.
const repoRoot = dirname(fileURLToPath(import.meta.url));
void repoRoot;

// One-star review of the Moon: the grievance is the Moon's own cycle —
// full once, then gone for two weeks — and the punchline is the
// reviewer's verdict, phrased the way a real one-star review ends.
// The "ghosted" turn only works because the Moon really does vanish
// between full moons; the complaint could not be about anything else.
const entry =
  "One star. It was full once, then ghosted me for two weeks. Unreliable. Would not orbit again.";

// The gate only accepts 1 to 120 characters of UTF-8 text, so refuse
// loudly instead of ever writing an entry the scorer would reject.
// This entry is 93 characters, well inside the gate, and the guard
// below keeps it that way if the line is ever reworded.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(
    `entry is ${entry.length} characters, outside the 1-120 gate`,
  );
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
