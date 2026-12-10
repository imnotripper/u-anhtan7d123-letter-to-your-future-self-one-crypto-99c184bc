// Letter to Your Future Self: One Crypto Lesson — a make.fun program/v1 entry.
//
// The competition asks for a short letter, 1 to 500 characters, from the
// writer to their own future self about ONE crypto lesson worth
// remembering. The judge (z-ai/glm-5.3-flash, pairwise) weighs, in order:
// (1) it must be a real letter to the writer's future self about a
// memorable crypto lesson — not an essay, a list of tips, or a note aimed
// at nobody, (2) clarity: what happened, what the lesson was, and what
// the writer now does differently, all on one reading, (3) originality:
// the lesson comes from something specific and particular, not a stock
// warning about volatility or a slogan about never investing more than
// you can afford to lose, (4) emotional impact: an honest person talking
// to someone they care about, with warmth, regret or hope a reader
// feels, (5) craft of the letter form: an address, the memory itself,
// and a closing that lands.
//
// The entry, chosen by a 10-candidate pairwise duel against that brief:
// "Dear me in 2029 — Remember the night you sold at 2 a.m. because a
// stranger's chart said 'capitulation'? You woke up to a 40% rally you
// no longer owned, and the only thing you'd actually capitulated to was
// your own sleep schedule. You don't chase green candles anymore. You
// write the plan down before you buy, and you never, ever trade after
// midnight. Keep it that way. — Me, still learning." It won because the
// moment is exact (2 a.m., a stranger's chart, a 40% rally missed), the
// self-own ("capitulated to your own sleep schedule") is the kind of
// honest line only a real letter carries, the changed behaviour is a
// concrete rule rather than a slogan, and the closing lands as a promise
// to the future self. The beaten candidates: the forty-times-a-day price
// checker (strong emotion, but its rule is looser and its cost is
// diffuse), the $500-to-$2,100 round trip (clear lesson, but "stay
// boring" closes like a slogan), the dinner-table coin (good, but the
// lesson is familiar), the frozen exchange withdrawals (real stakes,
// weaker warmth), the dip that kept dipping (sharp, but the closing
// explains), the $180 gas for a $12 airdrop (funny, thin emotion), the
// influencer's "gem" (good rule, less feeling), the ignored unlock
// schedule (specific, colder), the moved stop-loss (honest, but its
// closing lectures).
//
// This program's whole job is to emit that letter to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-500
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "Dear me in 2029 — Remember the night you sold at 2 a.m. because a stranger's chart said \"capitulation\"? You woke up to a 40% rally you no longer owned, and the only thing you'd actually capitulated to was your own sleep schedule. You don't chase green candles anymore. You write the plan down before you buy, and you never, ever trade after midnight. Keep it that way. — Me, still learning.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-500 characters of UTF-8 text, not only whitespace. A letter
// may span lines, but this entry is written as one continuous passage
// with no trailing newline, so the judge reads exactly the letter the
// brief describes. Character count is measured in Unicode code points,
// matching how the gate reads the file.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 500) {
    throw new Error(`entry fails the 1-500 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  // No character of the 500 may be wasted on padding: a leading or
  // trailing space would be read by the judge as part of the letter.
  if (entry !== entry.trim()) {
    throw new Error("entry fails the gate: leading or trailing whitespace");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must not contain a carriage return");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
