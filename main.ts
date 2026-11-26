import { mkdirSync, writeFileSync } from "node:fs";

// One status update in the voice of a lost sock.
// 3 beats: Day 47 setup under the car seat -> the partner stayed in
// the dryer -> the closer recontextualises everything: this sock was
// never lost, it left. 97 chars, hard cap 120.
// Specificity kit: a name (Dave), two numbers (47, 47p), a prop
// (a spanner). The dryer trope is twisted: the sock escaped it.
const LINE =
  "Day 47: I'm under Dave's car seat with a spanner and 47p. My partner stayed in the dryer. I left.";

// The gate is absolute: over 120 characters the entry scores zero,
// so refuse to write anything that long rather than ship it.
// Count code points, the way the gate counts characters.
if ([...LINE].length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry is ${[...LINE].length} chars; must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
