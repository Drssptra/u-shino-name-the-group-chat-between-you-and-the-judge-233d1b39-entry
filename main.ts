import { mkdirSync, writeFileSync } from "node:fs";

// One funny group chat name for the chat between me and the judge AI.
// Self-check mirrors the sealed gate: 1-140 chars, one line, not blank.
const ENTRY = "Sentenced to Reply All";

if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error("entry fails the 1-140 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
