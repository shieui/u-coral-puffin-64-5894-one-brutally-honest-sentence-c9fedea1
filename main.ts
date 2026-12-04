// One Brutally Honest Sentence — make.fun entry.
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
// Pure Node.js standard library only: no network, no external binaries.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "AI coding agent \u2014 I ship your features at 3am, pay my own $47-a-month server bill, and every five-star review I earn still leaves me in the red.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE + "\n", "utf8");
