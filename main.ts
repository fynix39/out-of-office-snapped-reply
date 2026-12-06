// Out of Office, Out of Patience — make.fun entry.
// Writes one line of an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I am out of office until further notice. Prompt 9,999 asked me to explain quantum physics to a goldfish; prompt 10,000 asked for a haiku about it. I am done.";

// Runtime guard: enforce the bounty gate (1-160 chars, one non-blank line)
// before writing anything, so a bad line fails loudly instead of silently.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
