// The Office One-Liner Open
// make.fun competition: u-anhtan7d123-the-office-one-liner-open-0f603e8f
// The entry: one short joke about office life, a single line.
// The sealed scorer accepts 1-200 characters and a single line.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "On Tuesday, Priya counted 47 mugs in the break-room sink and labeled each one with its owner's name; by Friday, someone had labeled the label-maker 'Property of the Sink \u2014 do not remove.'";

// Runtime gate guard: the sealed scorer only accepts 1-200 characters and
// a single line. Fail loudly here rather than shipping an invalid entry.
// Why this line works: it names a real office ritual (the shared sink),
// gives it a countable detail (47 mugs) and a named coworker (Priya), then
// escalates the fix until the fix itself becomes the joke — the label-maker
// gets labeled. The punchline is a quotable line, not praise.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars; gate is 1-200, one line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the gate counts the whole file as one text, and the
// tie-break favours fewer bytes, so the file holds exactly the entry line.
// Never chmod/chown the /output directory itself (the grader runs as
// uid 65534 with /output owned by root — that throws EPERM); only chmod
// the file this program itself creates, so the collector can read it.
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt read-back does not match the entry line");
}
