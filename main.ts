// Funniest Robot Vacuum Dating Bio — make.fun entry (v2).
// Writes one line to /output/entry.txt: a dating-app bio a robot
// vacuum cleaner would post about itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I find my way by bumping into things until something feels right. I've kissed all 214 walls in this place. You'd be the first on purpose.";

// Why this line: bump navigation is the vacuum's real life, told as
// a dating history — every wall kissed by accident, counted (214),
// and the turn lands last: you would be the first on purpose. It is
// a scene with a concrete detail, not a feature list, and the
// flirtation only this machine could say. 137 characters.

// Gate self-check: 1-160 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
