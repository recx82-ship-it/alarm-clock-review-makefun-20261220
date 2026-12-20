// Funniest One-Line Alarm Clock Review — under 140 characters. Revised: length guard kept strict.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Five stars: it screams at dawn, survives being thrown, and still trusts me after I negotiate with snooze like a hostage.";
if (line.length >= 140) throw new Error(`Line is ${line.length} chars, limit is under 140.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
