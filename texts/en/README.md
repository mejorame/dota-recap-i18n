# en-US culture guide (English, United States)

> **What:** culture guide for localizing Dota Recap into American English. The `en` texts are **AI-localized from es-PE and need native eyes**.
> **Next:** native review (the ten test lines in [section 8](#8-test-lines-for-native-review)), then collect feedback for the 2027 season below.

Read this **before editing** `texts/en/`. Variants such as en-GB or en-AU should be a separate language folder (one PR = one regionalized language). Pack source in the private app: `app/public/jokes/en/` (`banned.js`, `tokens.js`).

## 1. Audience and tone

Audience: US adults aged **24 to 35** who play Dota with a friend. Register of r/DotA2, Discord, Twitch chat and group chats: dry, self-deprecating, deadpan. The joke is almost always **"I know this is a bad idea and I'm doing it anyway"** (one more game, 3 AM, ranked).

Works:
- **Self-roast over insult.** "Your plan is definitely working." Hit the *pair's choices*, never a group.
- **Adult-life anchors that are universally American:** student loans, 401(k), the DMV line, health insurance, "this meeting could've been an email", PTO, Zoom/standup, rush hour, a gym membership that auto-renews, New Year's resolutions, "Venmo me", Thanksgiving. Used lightly, one per slot.
- **Short catch-phrases** the audience types without a source: *Bruh.*, *skill issue*, *GG*, *run it back*, *ride or die*, *plot twist*, *look who's talking*, *the math isn't mathing*, *caught in 4K*, *hard-stuck*, *one more game* (the canonical lie). One real catch-phrase beats three clever sentences.
- **Dota-specific nouns, not abstractions:** respawn timer, fountain, stack camps, TP scroll, BKB, Roshan, pos 5, mid, Battle Pass, find match, party, queue, tilt, feed.
- Understatement: "Allegedly." "Not a compliment." "Structured suffering."

Cringe / avoid:
- Stacked memes ("no cap fr fr", "L + ratio", "it's giving"), emoji-speak, "gamer girl/boy", Gen Z slang that 24-35 do not use unironically. `touch grass` at most once.
- Anything that reads like an ad or a LinkedIn post. No "Let's gooo". **No exclamation marks on the landing.**
- Brand jokes: brands appear only as incidental nouns (TikTok, Instagram, Reddit, Breaking Bad, One Piece, Super Bowl, GTA VI), never as the butt of the joke. `Gaben` is kept because es-PE shipped it (community meme), in two slots, both affectionate.
- No profanity (`HAHAHA`, not `LMAO`). No slurs or gendered insults; `{F}` can be anyone, so "bro" is never the only form of address (`dude` / `my dude` are the gender-neutral-ish ones).
- No politics, religion, nationality or region jokes. The es-PE `saint`, `ministry`, `government` images were dropped, not translated.
- UK/AU/CA spellings and words (`favorite`, `color`, `mom` are US). `queue` is fine.

**Register:** duo = "you two" (or plain "you" when a text must work for both); solo = "you". A plain-string variant in a duo+solo slot never says "you two". `{F}`, `{M}`, `{X}`, `{Y}` are real names: prefer past tense or "their" when they are the subject. `{work}` is lower case: never start a sentence with it.

## 2. Dota vocabulary in US usage

| Term | US usage | In copy? |
|---|---|---|
| low prio / low priority | the real term ("I got low prio", "LP"); the penalty queue | **yes: "low prio"**. (es-PE bans it because Spanish players say *low*; en does **not**) |
| low prio jail | joking extension | only in a few `lowprio_multi` variants, never as a label. **"Dota jail" is banned** |
| behavior score | real, but low prio is *not* driven by it | **not used** in jokes (a draft said "your behavior score is in the red": wrong, fixed) |
| grey / gray screen | not a thing in the English client | **banned**; say "respawn timer", "dead", "waiting to respawn" |
| feed / feeder / tilt / tilted / smurf / carry / mid / pos 5 / support / ward / stack / TP scroll / BKB / Roshan / Aegis / buyback / throw / hard-stuck | current US usage | yes |
| "one more game" | the canonical lie | yes, core of the outro and the 3 AM joke |
| GG / GG WP / run it back | standard | yes (`GG WP` is an engine label) |
| "Find Match" | the client button | yes, quoted, in 2 slots |
| Expose Public Match Data | exact setting name; path today Settings (gear) -> Social -> Options | yes, quoted exactly, never translated |
| game vs match | players say "game"; the client says "match" | "game" in jokes, "match" when quoting Valve's UI |
| lobby | real word, but "lobby average" is not a stat | **banned**: `lobby average`, `average lobby`, `lobbies` -> "the average rank of your games" |
| medals (Herald ... Immortal) | unchanged | yes |

**Banned in this pack** (`banned.js`): `grey screen`, `gray screen`, `dota jail`, `lobby average`, `average lobby`, `lobbies`.

## 3. Local reference tokens

| Token | es-PE | en-US | Why |
|---|---|---|---|
| `{work}` | chamba | **work** | plain, reads in every sentence |
| `{pension}` | la AFP | **your 401(k)** | the US retirement account; government bodies were rejected |
| `{license}` | brevete | **a driver's license** | "...enough to get a driver's license... twice. DMV line included." |
| `{local_flight}` | Cusco | **Vegas** | flights are counted at **90 kg CO2 each**; a US 90 kg hop is LA/SFO to Vegas (LA-NYC is ~5x, so the number would lie) |
| `{charity}` | la Teletón | **a GoFundMe** | the US way to "donate to a cause" |
| `{friend_slang}` | causa | **dude** | unmarked, gender-neutral enough |

Comparisons (reel units): 26 h = round trip New York-Tokyo; 3.5 h = Super Bowl, halftime show included; 49 h = Breaking Bad; 208 h = World Cup 2026; 450 h = One Piece. Career units: movie (2 h) / workday (8 h) / college class (45 h) / semester (540 h) / associate degree (2,160 h) / college degree (5,400 h).

## 4. Numbers, dates and units

- 12-hour clock: **3 AM / 9 PM**, no dots.
- Dates: **September 18** (US order, no ordinal).
- Numbers `1,234.5` (comma thousands, point decimal). "winrate" is one word. `h` in the closing summary, "hours" elsewhere; no "hrs".
- Minus sign is ASCII `-`. `MMR`, `BKB`, `Turbo` are always written that way.
- US contractions in UI strings ("couldn't", "doesn't", "can't"). "Buy us a coffee" stays.
- Length: English is about as short as es-PE; keep each slide line short enough for a phone.

## 5. es-PE jokes that do not transfer, and the US re-creation

Same slot, same intent, new joke.

| es-PE idea | Why it fails in the US | en-US re-creation |
|---|---|---|
| "Papiiitoo..." (few heroes, Turbo as main) | local TV catch-phrase | **"Bruh."** |
| feeder con DNI, Serenazgo del tilteo, Santo patrón del cinco (archetypes) | Peruvian institutions / religion / government | "Card-carrying feeder", "Graveyard-shift tilter", "Turbo goblin", "Pos 5 for life" |
| cuernos / cachudo (infidelity) | edgy and Spanish | "side queue", "swapped you for", "Caught in 4K", "What goes around, queues around" |
| antecedentes penales (low prio kicker) | | "Rap sheet" |
| cartulina para mañana, cole (night schedule) | Peruvian school scene | "the thing due tomorrow? Not started", "9 AM meeting" |
| "Antes de Yape" (account age) | Peruvian payment app | "Before TikTok. Before everything." |
| "ni en el Estado te aguantan tanto sin ascender" | government jokes are out | "Even HR promotes faster." + "hard-stuck" |
| Teletón, AFP, brevete | local institutions | GoFundMe, 401(k), driver's license |
| doctorado / cátedra / jalar con dignidad (career) | Peruvian university words | "capstone project", "withdrawn with dignity" (the "W"), "summer session", "student loans" |
| "una terapia habría salido más barata" | | "Therapy would've been cheaper. Even without insurance." |
| "mi king / mi kingkong" (outro) | Peruvian Dota flavor | "Just getting started, king.", "GG, king. Run it back." |
| Mundial / Perú-Chile | national rivalry | World Cup (as a unit) / Super Bowl |
| "GTA VI sale, ustedes siguen en un mapa del 2013" | the Dota map was updated in 2023: false | "still on the same three lanes", "Vice City is waiting" |
| "payasos" (ranked) | edgy word | "Unranked is for people with hobbies." |

## 6. Landing leads (free space)

The serious first lead: *"Your 2026 in Dota,\nmatch by match."* Current others (`landing.json`): "It's so hot today.", "Someone out there is ranking every kind of potato.", "I skipped dinner last night.", "I still haven't played GTA VI.", "My phone is at 3%."

Ideas for US leads (deadpan, harmless, random; no exclamation marks): weather in a specific unremarkable town, "My landlord just said 'we'll look into it.'", a fake Super Bowl halftime take, the DMV, a gas-station price ("Gas is $3.89 somewhere."), the neighbor's lawnmower, an unread email count, a half-remembered mall song, a sports result nobody cares about. A `~` note defuses anything that could read as mean. Max 2 lines + 1 note, about 70 characters per line; the owner reviews every lead.

## 7. Self-review notes from the AI localization

- Variant counts equal es-PE's, clamped to 3-5; a few weak lines were dropped.
- Truth audit: `modes_ranked_hard` no longer claims "not a single normal game" (the condition allows 80-89 % ranked); `account_age_B` "Before TikTok" is true for accounts started in 2014 or earlier.
- Needs native review (unverified slang): "low prio jail", "Bruh." as the whole joke, "Turbo goblin", "Ride or die duo", "Run it back" in the outro, "Look who's talking" as a title, `dude` as the token, "Graveyard-shift tilter", "Structured suffering", "Pos 5 for life".

## 8. Test lines for native review

Ask: *Which made you laugh? Which wouldn't you send to a friend? Which sounds foreign or translated?*

1. `{unique_heroes_pl}? Bruh.`
2. "{lp_stints} trips to low prio and you two still party up: {lp_w}W {lp_l}L. Ride or die."
3. "{mmr_signed} MMR. Even your 401(k) lost less this year."
4. "{grey_hours_pl} dead. Enough time to open that student loan email and close it again."
5. "Peak hour: 3 PM. That meeting? Could've been an email. I'm in a game."
6. "Best streak 9, worst 14. Emotional range: impressive."
7. "A whole degree, capstone project included. And you went right back to the queue."
8. "Your only cardio: the TP scroll finger."
9. "Caught in 4K: Mike and Jenny."
10. "What goes around, queues around."

## Feedback for next season

Collected from native reviewers; the owner reads it before the 2027 season. Add your entry as a PR that touches only this language.

```md
### <date> - <GitHub user or "anonymous">
- **Didn't land:** <text id or quote> - why
- **References that aged / that few people get:** <quote> - why
- **Ideas (new angles, leads, vocabulary):** ...
```

*(no entries yet)*
