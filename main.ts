// One Line: The Worst Advice You Ever Actually Followed
// A single confessional line, at most 140 characters: the advice,
// who gave it, and the damage it did — in that order, so the
// punchline (the plumber's Christmas cards) lands last.

import { mkdirSync, writeFileSync } from "node:fs";

// The confession, built from its three beats so each stays sharp:
// 1. the advice, quoted, because bad advice always sounds wise;
// 2. the cost, counted in weekends and one flooded kitchen;
// 3. the aftermath, which is the part that still stings.
const adviser = "My dad";
const advice = "Never pay a plumber; YouTube is free.";
const cost = "Three weekends and one flooded kitchen later";
const aftermath = "the plumber sends me Christmas cards.";

const line = `${adviser} said, '${advice}' ${cost}, ${aftermath}`;

// Gate guard: the sealed scorer wants 1..140 UTF-8 characters,
// one line, not only whitespace. Fail loudly here rather than
// ship an invalid entry.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, outside 1..140`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

// Write to the absolute output path the grader mounts. Clear
// nothing else: /output is the grader's, we only add our file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
