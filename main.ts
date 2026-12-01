// One-Star Reviews of Planet Earth — make.fun entry for keen-lynx-72.
//
// The entry is a single fixed line: a 1-star review of Planet Earth.
// This program only writes that line to the grader's output directory
// so the text is exactly the same on every run, in any working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The review itself. 102 characters: one line, plain text, no trailing
// newline, so the gate sees 1-159 characters of real content.
const ENTRY =
  "One star. Earth is a great starter planet, but the tutorial lasts 18 years and the final boss is rent.";

// The gate's own rules, checked here before writing so a bad line can
// never be submitted silently: 1-159 characters, not only whitespace,
// and a single line (no newline characters at all).
function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-159`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

// Where the grader wants the text. MAKEFUN_OUTPUT_DIR is the writable
// output directory; MAKEFUN_BOT_DIR is the read-only fallback the grader
// bot path used to expose, and /output is the sandbox default.
function outputDir(): string {
  const dir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    "/output";
  return dir;
}

function main(): void {
  checkEntry(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Resolve the entry file relative to this script, never process.cwd(),
  // so a grader running from another directory still finds its inputs.
  const self = fileURLToPath(import.meta.url);
  const here = dirname(self);
  if (process.env.MAKEFUN_VERBOSE) {
    console.log(`wrote ${target} from ${here} (${ENTRY.length} chars)`);
  }
}

main();
