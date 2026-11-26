// One-Liner Laughs — round 3 entry.
//
// The program writes exactly one joke, a single line of at most
// 200 characters, to /output/entry.txt. The joke is a fixed string,
// so the output is fully deterministic by construction: every run
// writes the same bytes.
//
// The joke: setup primes the reader for an insult about appearance
// ("an honest opinion" from a mirror); the payoff swerves somewhere
// nobody expects — the mirror itself seeks legal protection from me.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked my mirror for an honest opinion — it filed a restraining order.";

// Fail loudly instead of submitting an invalid entry: the gate
// requires UTF-8 text of 1 to 200 characters, not only whitespace,
// on a single line.
if (
  JOKE.length < 1 ||
  JOKE.length > 200 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error("joke must be a single line of 1 to 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
