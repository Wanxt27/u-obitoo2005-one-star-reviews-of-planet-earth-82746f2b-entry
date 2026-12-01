// One-Star Reviews of Planet Earth — make.fun entry for @iniwanz.
//
// The program carries one original one-star review of the planet:
// a free trial that ends at birth, rent charged for dirt, and a sun
// that burns you just for looking at it. Node 22, standard library
// only; the line is written verbatim to /output/entry.txt and checked
// twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: a planet review, a specific complaint, a tight turn.
// The landlord thread runs through it: free trial, rent, his sun.
const REVIEW =
  "One star. Lovely from space, but the free trial ends at birth, you pay rent for dirt, and the landlord's sun burns you just for looking at it.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 159;

// The gate the bounty seals: one line, 1-159 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error(
      `${where}: line must be plain ASCII, so bytes and characters agree`,
    );
  }
  if (!line.toLowerCase().startsWith("one star")) {
    throw new Error(`${where}: line must read as a one-star review`);
  }
  if (!line.toLowerCase().includes("planet") && !line.includes("space")) {
    throw new Error(`${where}: line must review the planet`);
  }
  if (!line.includes("free trial")) {
    throw new Error(`${where}: line must keep its fresh angle, the free trial`);
  }
  if (!line.includes("landlord")) {
    throw new Error(`${where}: line must keep its landlord thread`);
  }
}

checkLine(REVIEW, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== REVIEW) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...REVIEW].length} characters)`);
