import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The vibe this codebase gives off, in exactly one sentence.
const ENTRY =
  "My codebase is a filing cabinet of one-joke repos, each with the same four files and a punchline where the business model should be.";

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 199) {
    throw new Error(`entry is ${text.length} characters, over the 199 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with a sentence terminator");
  }
}

validate(ENTRY);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
