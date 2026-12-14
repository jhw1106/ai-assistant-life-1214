// Couples Therapy, It Takes the Notes — life with AI assistants.
// Specific, relatable, one line; at most 140 characters,
// written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My AI assistant drafts my apologies to my AI assistant for ignoring its reminders — we're in couples therapy now, and it takes the notes.";

// Refuse to write anything the gate would reject: 1-140 non-blank chars.
if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
