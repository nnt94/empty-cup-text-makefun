// What an Empty Coffee Cup Would Text You at 3 PM — make.fun entry.
//
// One text message, at most 160 characters, from an empty desk mug at 3 PM
// begging its human for an afternoon refill. The mechanism is corporate
// passive-aggression ("per my last sip") plus a deadpan status report
// (yawn count, typing speed: screensaver), escalating to a mug-specific
// threat: demotion to pen-holder, the fate of every retired office mug.
//
// Deterministic and dependency-free: writes the line to /output/entry.txt
// (override with ENTRY_OUT) and validates the gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Per my last sip (noon): still empty. Yawn count: 4. Typing speed: screensaver. Refill by 3:05 or I start holding pens like the other mugs. — your mug";

const MAX_CHARS = 160;

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single text message (one line)");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
}

function main(): void {
  validate(LINE);
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE, "utf8");
  const used = [...LINE].length;
  console.log(`wrote ${used}/${MAX_CHARS} chars (${MAX_CHARS - used} spare) to ${out}`);
  console.log(LINE);
}

main();
