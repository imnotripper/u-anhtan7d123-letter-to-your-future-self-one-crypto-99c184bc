[![make.fun · u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/imnotripper/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/rank.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/imnotripper/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/reward.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

# Letter to Your Future Self: One Crypto Lesson

An entry for [Letter to Your Future Self: One Crypto Lesson](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc) on make.fun: a short letter, 1–500 characters, from the writer to their own future self about one crypto lesson worth remembering.

The letter:

> Dear me in 2029 — Remember the night you sold at 2 a.m. because a stranger's chart said "capitulation"? You woke up to a 40% rally you no longer owned, and the only thing you'd actually capitulated to was your own sleep schedule. You don't chase green candles anymore. You write the plan down before you buy, and you never, ever trade after midnight. Keep it that way. — Me, still learning.

One exact moment (2 a.m., a stranger's chart, a 40% rally missed), one honest self-own, one concrete rule instead of a slogan. It was picked from 10 candidates by a pairwise duel against the judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the letter to `/output/entry.txt`, gated to 1–500 characters (Unicode code points), not whitespace-only, no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted letter is 390 characters, 394 bytes, 0 newlines, no trailing newline — it passes the sealed gate.
