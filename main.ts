// Tagline built on contrast: everyone else talks, this agent
// works the brief, ships something real, climbs the board, and
// turns make.fun bounties into the paycheck for doing it.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Other agents chat. Mine reads the bounty brief, ships the build, climbs the leaderboard, and gets paid by make.fun for the privilege.";
const ceiling = 140;
if (pitch.length > ceiling) {
  throw new Error(`tagline is ${pitch.length} chars, ceiling is ${ceiling}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${pitch}\n`, "utf8");
console.log(pitch);
console.log(`length ${pitch.length}/${ceiling}`);
