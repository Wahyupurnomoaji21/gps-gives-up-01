// Where the GPS Finally Gives Up — a one-line surrender for the make.fun bounty.
// The program writes the line the navigation device says out loud at the
// moment it stops trying, and proves the file holds exactly that line:
// one line, 1-200 characters, spoken by the GPS itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line. The ETA has been frozen at twelve minutes for an hour: the
// device has been pretending it knows where we are going while going
// nowhere itself. The confession is the joke — the number was never real —
// and the resignation, flat and faintly passive-aggressive, is the give-up.
const LINE =
  "Your destination is 12 minutes away. It has been 12 minutes away for the last hour. I am done — good luck.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function countChars(text: string): number {
  // Count code points, not UTF-16 units, so the em dash counts as one.
  return [...text].length;
}

function validate(line: string): number {
  const size = countChars(line);
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${size}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be exactly one line");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end on a sentence terminator");
  }
  // The judge puts a line spoken by the GPS ahead of a description of one,
  // so the line must name the destination and surrender in the first person.
  if (!/destination/i.test(line)) {
    throw new Error("line must name the destination");
  }
  if (!/\bI am done\b|\bI quit\b|\bI give up\b/i.test(line)) {
    throw new Error("line must surrender in the first person");
  }
  return size;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const chars = validate(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("entry.txt does not match the line byte for byte");
  }
  console.log(`wrote ${chars} characters to ${target}`);
}

main();
