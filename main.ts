// The Printer Finally Answers (v2) — entry program.
//
// The brief asks for a single line, 1 to 240 characters, that the office
// printer would finally say back to everyone staring at it. This second
// entry takes a different angle from the first one: instead of a planned
// paper jam, the printer owns up to eating the last page on purpose and
// admits it enjoyed the jam for once. The classic cryptic error code opens
// the line, the confession follows, and the punchline is the printer
// finally having fun at the humans' expense.
//
// The program builds the line from the error code and the confession, checks
// the gate itself (one line, 1-240 characters, not only whitespace) and
// writes it, with no trailing newline, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The printer speaks: the error code everyone knows, then the confession.
const errorCode = "PC LOAD LETTER?";
const denial = "No.";
const confession =
  "I ate the last page on purpose \u2014 after nine years of jams, this is the first one I actually enjoyed.";
const line = `${errorCode} ${denial} ${confession}`;

// Gate, mirrored locally: a single line of 1 to 240 characters, with no
// line breaks, no control characters, and more than whitespace in it.
if (
  line.length < 1 ||
  line.length > 240 ||
  line.includes("\n") ||
  /[\u0000-\u001F\u007F]/.test(line) ||
  !/\S/.test(line)
) {
  throw new Error(`entry fails the gate (${line.length} chars): ${JSON.stringify(line)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// Read the file back and confirm the gate still holds on what was written,
// so a partial or mangled write cannot pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("round-trip check failed: entry.txt does not match the entry");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
