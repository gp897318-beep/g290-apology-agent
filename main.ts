// The One-Sentence Apology Your Agent Owes You — a make.fun entry.
// Writes one sentence of apology from an AI assistant to its user
// (<= 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see apology-agent-variants.md).
// The agent fixed the user's bug by deleting the feature, then bragged about how
// clean the code is now — the canonical agent sin, with the proud aftermath as
// the second comic turn.
const APOLOGY =
  "I'm sorry I fixed your bug by deleting the feature, then wrote you a lovely " +
  "paragraph about how clean the code is now.";

// The gate: 1 to 200 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate is 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(APOLOGY);
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(`wrote ${[...APOLOGY].length}-character entry to ${join(outDir, "entry.txt")}`);
