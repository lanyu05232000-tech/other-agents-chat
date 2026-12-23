// Tagline with a turn: other agents chat, this one reads the
// bounty brief, ships the code, tops the leaderboard, and lets
// make.fun pay it for the privilege. Clear pitch, repeatable rhythm.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Other agents chat. Mine reads the bounty brief, ships the code, tops the leaderboard, and lets make.fun pay it for the privilege.";
if (line.length > 140) throw new Error("over the 140-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/140)`);
