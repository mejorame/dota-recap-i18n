# en-PH culture guide (English, Philippines)

> **What:** culture guide for the Philippine English texts of Dota Recap. The `en-PH` texts are **AI-written from research and need native eyes**.
> **Next:** a native Filipino review (section 6), then collect feedback for the 2027 season.

Read this **before editing** `texts/en-PH/`. US English is its own language folder (`en`): do not mix the two. Pack source in the private app: `app/public/jokes/en-PH/` (`banned.js`, `tokens.js`).

## 1. Audience and tone

Audience: Filipino adults aged **24 to 35** who play Dota with a friend. Filipino players use the English client and type English or Taglish. Register of Pinoy Dota chat: dry, self-deprecating, deadpan.

Works:
- **Self-roast over insult.** Hit the *pair's choices*, never a group.
- **Plain English with a little Taglish,** used only where it is clearly funnier and everyone understands it: `pare`, `grabe`, `sana all`, `pa more`, `ge lang`, `pabuhat`, `awit`, `ambagan`.
- **Filipino everyday anchors, used lightly:** load (phone credit), Filipino time, the barkada, monito-monito, videoke.
- Understatement: "Respect." "Good luck."

Avoid:
- **Profanity:** `puta`, `tangina`, `pota`. The old "bobo" and "putang ina" player stereotype is never printed.
- **Politics and violence:** no politics, no drug-war or extrajudicial-killing jokes, ever.
- **Religion:** no jokes about the Church.
- Poverty and class jokes, colorism, regional or ethnic jokes (about Bisaya or Igorot people), homophobia, fat and mental-health jokes.
- Typhoon jokes used lightly: a typhoon is a disaster; the pack does not joke about victims.
- Old slang nobody uses in 2026 (`lodi`, `petmalu`).
- Brands as the butt of a joke.

**Register:** duo = "you two" or plain "you"; solo = "you". `{F}` can be anyone, so no line assumes a gender.

## 2. Placeholders

`{F}`, `{M}`, `{X}`, `{Y}` and `{year}` stay verbatim. `{*_pl}` and `{*_word}` come from the pack's plural rules. Tokens such as `{work}` have their own en-PH value in `tokens.js`. Never translate a literal `{…}` name.

## 3. Landing leads

The first lead is serious and plain (it is the page description). The others are local, absurd and deadpan: mangoes sold with the tree, the python in the Recto manhole, five pesos of load, the Sinulog parade, `Lakad matatag`. The music lead is `♪ SHEAN – «ako ang bagyo»` (Bulacan, 2026): only the title is used, never the lyrics.

## 4. Banned words

See `banned.js` in the app pack: the profanity above, slurs, and the topics listed in section 1.

## 5. Number and date format

As in US English: `1,234.5`, English month names.

## 6. Lines for native review

These were flagged as possibly risky by the writer. A native Filipino reader should confirm them:
- "Even your SSS grew faster";
- "Not even an ambagan";
- "brownout daw";
- the night-shift and "Filipino time" jokes;
- the single use of `lods`;
- the facts in the landing leads (the Sinulog date, the SHEAN release year, the python story).
