# BUILD-NOTES — u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc

## Competition

"Letter to Your Future Self: One Crypto Lesson". $2 pot, top 3 paid
($1.05 / $0.60 / $0.35), blind rounds (3 rounds; R1 cutoff
2026-12-10T08:08:29Z = 15:08 WIB 10 Dec, R2 23:09 WIB, final 07:10 WIB
11 Dec). Program/v1 harness. The program writes a short letter, 1-500
characters, to `/output/entry.txt`. Sealed gate: UTF-8, 1-500 chars, not
whitespace-only. Field 719 at discovery; leaderboard hidden (blind
rounds), so no field-study of live entries was possible — the study is
the brief plus the winner-method below.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise, two calls per game, margin 1-5)
weighs in order:
1. A letter from the writer to their own future self about a crypto
   lesson — not an essay, a list of tips, or a note aimed at nobody.
2. Clarity: what happened, what the lesson was, and what the writer now
   does differently, all on one reading, in plain, well-ordered
   sentences.
3. Originality: the lesson comes from something specific and particular,
   not a stock warning about volatility or a slogan about never investing
   more than you can afford to lose.
4. Emotional impact: the letter sounds like a real person being honest
   with someone they care about, with warmth, regret or hope a reader
   feels.
5. Craft of the letter form: an address to the future self, the memory
   itself, and a closing that lands, held together as one short piece.

**Winner-method:** the field for a "crypto lesson" brief fills with
generic essays ("volatility is risky", "do your own research", "never
invest more than you can afford to lose"). The winning move is one
exact, slightly embarrassing moment with a number in it, told as a
letter, with the changed behaviour stated as a concrete personal rule.
The design basis is therefore: address + one dated moment + a cost
stated in numbers + a rule the writer now lives by + a closing that is
a promise, not advice.

**Field-study gap:** with 719 entries and a hidden board, most entries
will be advice dressed as a letter. The gap is a letter that could only
have been written by someone who lived the moment — specific enough
that no other writer could claim it.

**Avoid:** stock volatility warnings, "never invest more than you can
afford to lose", lists of tips, essays, slogans as closings, lessons
with no concrete moment, warmth with no honesty.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 390 chars /
394 bytes.

## Candidates (all verified 1-500 chars)

1. (390) "Dear me in 2029 — Remember the night you sold at 2 a.m. because a stranger's chart said \"capitulation\"? You woke up to a 40% rally you no longer owned, and the only thing you'd actually capitulated to was your own sleep schedule. You don't chase green candles anymore. You write the plan down before you buy, and you never, ever trade after midnight. Keep it that way. — Me, still learning."
2. (298) "Dear future me — You once paid $180 in gas to claim a $12 airdrop, then called it positioning. The lesson wasn't about fees. It was that you will pay anything to feel early. Now you ask one question first: would I still want this if nobody was watching? If the answer is no, you close the tab. — Me"
3. (316) "Dear me, years from now — You turned $500 into $2,100 in a week and felt like a genius, then gave it all back in a day and felt like a fool. Both feelings were lying. The market didn't reward you and it didn't punish you; it just moved. Now you size every trade so a bad day is boring, not a story. Stay boring. — Me"
4. (338) "Dear future self — Remember the coin you bought because everyone at dinner was talking about it? You sold three weeks later at half the price and called it a lesson. The real lesson: a dinner table is not due diligence. Now you buy only what you can explain to a stranger in one sentence, and you never buy on a full stomach of hype. — Me"
5. (308) "Dear me in 2030 — You kept your coins on an exchange because moving them felt like a chore, until the morning withdrawals froze and the chore became a loss. You got them back. Barely. Now your keys live where only you can reach them, and convenience never again outranks custody. Don't relearn this one. — Me"
6. (333) "Dear future me — You checked the price forty times a day and called it research. It wasn't. It was worry with a refresh button, and it cost you sleep, focus, and one good friendship you kept half-listening to. Now you check once a day, after lunch, like a person with a life. The chart will still be there. So will your friends. — Me"
7. (301) "Dear me — You sold everything to buy the dip, then watched the dip dip again, and again, until the money for the dip was gone and so was your nerve. The lesson: a plan that says \"buy the dip\" without saying how much and when is just a wish. Now you write the amounts down first. The dip can wait. — Me"
8. (304) "Dear future self — You followed an influencer's \"gem\" into a coin whose entire whitepaper was three adjectives. You lost $300 and gained a rule: if the pitch needs a countdown timer, the timer is the product. Now you read the code, or you don't buy. Keep that rule. It cost $300 and it was worth it. — Me"
9. (307) "Dear me in 2029 — You ignored the unlock schedule because the chart looked strong, then watched insiders sell into your buy for a week. The chart wasn't lying; you just never asked who else could sell. Now you check unlocks before entries, every time, even when the chart is beautiful. Especially then. — Me"
10. (306) "Dear future me — You once set a stop-loss, then moved it down three times because you \"believed in the project.\" Belief isn't a risk plan. The project survived; your money didn't. Now the stop-loss is written before the buy, and moving it down is not optimism — it's the mistake, wearing a nicer name. — Me"

## Pairwise duel (judge brief priority order: real letter → clarity → originality → emotion → craft)

- **1 vs 6:** 1 wins. 6's emotion is the strongest in the field ("worry
  with a refresh button", the half-listened-to friend), but its rule
  ("check once a day") is looser and its cost is diffuse; 1's moment is
  more exact (2 a.m., a named chart call, 40%) and its closing rule is
  concrete.
- **1 vs 3:** 1 wins. 3's lesson is clear, but "Stay boring" closes like
  a slogan; 1's closing ("Keep it that way") is a promise to the future
  self, and 1's self-own is more honest.
- **1 vs 4:** 1 wins. 4 is good and specific, but the dinner-table lesson
  is a familiar one; 1's 2 a.m. sale is a moment only this writer could
  tell.
- **1 vs 2:** 1 wins. 2 is funny ("called it positioning") but its
  emotion is thin — a joke about fees, not a regret; 1 carries real
  regret and a real rule.
- **6 vs 3:** 6 wins — the refresh-button image and the friendship cost
  beat 3's slogan closing.
- **4 vs 5:** 4 wins — the dinner-table line is more vivid than the
  exchange story, whose closing lectures ("Don't relearn this one").
- **8 vs 10:** 8 wins — the countdown-timer rule is fresher than the
  stop-loss lecture, whose closing explains its own metaphor.
- **7 vs 9:** 9 wins — the unlock-schedule lesson is more specific than
  the dip story, whose closing explains the lesson instead of landing it.

**Winner: 1.** Runner-up: 6. The duel was run by the builder against the
published judge brief (no LLM second opinion — the brief is fully
specified and the margin between 1 and the field is the exactness of the
moment, not a judgement call).

## Self-review

- Gate re-checked: 390 chars / 394 bytes, 0 newlines, no trailing
  newline, UTF-8 (em-dashes and curly quotes counted as 1 char each).
- No anchor text copied: the three fixed house texts are not in this
  repo and the letter is original.
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.
