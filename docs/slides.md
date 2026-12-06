# How a reel is built

This page explains **when each type of slide appears**, in plain words. It deliberately does **not** copy the exact text of the jokes (that is in [`texts/es-PE/`](../texts/es-PE/)): it exists so that, when you propose a joke, you know in which situation it will be shown.

Summary: a reel has a few fixed slides plus 8 slides drawn from a pool. Every pool slide has a "funny score" (1-3, our honest guess) and a trigger based on the pair's stats. The draw is seeded by the pair + the year, so the same pair sees the same reel all year. At most 1 account-age slide and 2 satire slides per reel.

## Structure

1. **Fixed slides** (always shown): cover, games together, time together, the infidelity test (with its branches) and the final "GG WP" card with the summary.
2. **8 slides drawn** from a pool. Each candidate slide only enters if it meets its condition. The draw is weighted by the *funny score* (3s appear more often than 1s).
3. **Seed = pair + year.** The same pair always sees the same reel in a given year; another pair (or another year) draws differently.
4. **Caps:** at most **1** account-age slide and **2** satire slides per reel. If "late-night tilt" appears, "streaks" does not also appear.
5. Every text has two versions: **duo** ("you two") and **solo** ("you"). They are never mixed in one line.
6. When a family has several variants (for example "won a lot" and "lost a lot"), only the highest-priority one among those that meet the condition competes.

## Fixed slides

| Slide | When |
|---|---|
| Cover | always |
| Private history | the friend does not expose their matches (we only see the shared ones) |
| Zero games together | there is no shared game; the reel gets shorter |
| Games together | always; duo: how much it weighs in the player's year |
| Time together | always; compared with movie marathons if it adds up to at least one |
| Infidelity test | always in duo: the friend played more games with someone else than with you (they "cheated" on you) or not (faithful) |
| "You're no saint either" | you played more games with someone else than with this friend (independent of the previous one) |
| Final "GG WP" | always; the goodbye phrase is chosen by seed among 12 |

## Drawn pool: families and triggers

| Family | Shown when... |
|---|---|
| Word of the year (chat) | there are chat words; variants: your most toxic word, the friend's, or the word you both said the most |
| In other words | the hours together add up to at least one comparison "unit" (movies, flights, tournaments...) |
| Pair per night | duo; hours together per night of play: more than 2 h, or less |
| University degree | accumulated hours enough for a degree, a technical course, a semester, or less than a semester |
| Gym | the hours, converted into gym sessions: 300+, 150+, 50+ or fewer |
| Scoreboard | win rate %; tiers from "smurfs" (60%+) to "better play separately" |
| Game modes | dominant mode: almost pure ranked, ranked with some Turbo, mostly Turbo, mostly low priority or mostly normal |
| Jail (low priority) | there were low-priority games; one variant if they fell in more than once |
| MMR in ranked | there were ranked games; goes up, goes down or stays at zero |
| Streaks | a long losing streak (5+) or mild streaks |
| Late-night tilt | 3+ losses in a row with games between midnight and 5 a.m. (in the player's time zone) |
| Hero combo | the duo has a characteristic combo; it works or not according to its win rate |
| Favorite hero | there is no clear combo; the most played hero is shown |
| Deaths together | duo with friend data; who died more |
| When you played | peak hour of the day: late night, morning, afternoon or evening, and the peak month |
| Where it all went wrong | a month in which games together collapse; whether the friend kept playing on their own, the player did, or it just dropped; with a "came back" or "never came back" ending |
| The big break | a period of 21+ days without playing together |
| Longest game | the longest game together; won or lost |
| When you faced each other | you played on opposite teams; a draw or someone brags |
| Rank path | duo: both climbed the same or one more; solo: went up, down or the same (through the lobbies they touched) |
| Account age (max 1) | 10+ years playing, or account created in 2014 or earlier |
| Lifetime hours | 2000+ accumulated hours |
| Stuck veteran | 8+ years of account and a rank below Legend |
| Satire: GTA VI (max 2 satires) | 100+ hours in the year 2026 |
| Satire: AI | filler: can always appear, with minimum priority |
| Satire: carbon footprint | 150+ hours (duo) or 300+ (solo); "flights" version if the footprint adds up to a flight, otherwise a "glacier" version |
| Satire: therapy | under 50 % wins and 80+ hours |

## What makes a joke good here

- It has to be understood on its own, on one screen, with the big number next to it.
- It works for duo ("you two") and for solo ("you").
- It needs no knowledge outside Dota and adult life (work, sleep, money, back pain).
- See the [tone rules in the README](../README.md#tone-rules) and the culture guide of your language (`texts/<lang>/README.md`).

To propose a new one: [open the joke form](https://github.com/mejorame/dota-recap-i18n/issues/new?template=chiste.yml), or send a pull request that changes **one** regionalized language.
