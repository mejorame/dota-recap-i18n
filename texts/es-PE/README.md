# es-PE culture guide (Spanish, Peru)

> **What:** culture guide for localizing Dota Recap into Spanish as spoken in Peru. es-PE is the **reference language**: the only one reviewed by a human (the owner is Peruvian).
> **Next:** collect feedback for the 2027 season in [Feedback for next season](#feedback-for-next-season); read [`../../docs/review/PROCESS.md`](../../docs/review/PROCESS.md) for how the owner reviewed (rounds v1-v6).

Read this **before editing** `texts/es-PE/` or writing a regional variant (`es-CL`, `es-AR`, `es-MX`...): a new Spanish region should copy the structure, then replace Peruvianisms with its own. Pack source in the private app: `app/public/jokes/es-PE/` (`banned.js`, `tokens.js`).

## 1. Audience and tone

- Peruvian adults aged **24 to 35** who play Dota with a friend: they talk about work (*chamba*), money (*plata*), sleep, back pain, the family asking when they will get a "real job".
- The humour is dry, self-deprecating and teasing: **laughing at the pair, never at a group**. The best lines quote local comedy people grew up with (the reference model: *"¿3 héroes distintos? Papiiitoo..."*, a catch-phrase from a Peruvian comedy show). One real catch-phrase beats three clever sentences.
- Informal Peruvian Spanish: *causa* (friend), *chamba* (job), *plata*, *jalar* (fail a class), *brevete* (driver's licence), *la AFP* (private pension fund), *combi* (minibus), *Yape* (payment app), *cole* (school), *low / lowcito* (low priority).
- **Register:** duo = **"ustedes"** (informal plural; never "vosotros"), solo = **"tú"** (no voseo). Never mix them in one line. `{F}` is the friend, `{M}` is you.
- Laughter is written `JAJAJA`. Keep exclamation marks rare; none on the landing's serious lead.

## 2. Dota vocabulary as used in Peru

| Say | Why / note |
|---|---|
| **low / lowcito** | what players say for low priority |
| feedear, tiltear(se), carrear, mid, support, BKB, Roshan, buyback | natural; Dota slang is welcome |
| partida | a game |
| respawn / "esperando reaparecer" / "muerto" | what a dead player is doing |
| ranked, normal, Turbo | mode names; `Turbo`, `MMR`, `BKB` are protected ([`GLOSSARY.md`](../../GLOSSARY.md)) |

**Banned in this pack** (`banned.js`; a test checks every visible string, ignoring case, accents and hyphens; an entry may be `word: true`, whole word only, or list `allow` phrases that stay fine). Each ban is an owner complaint of the form "players don't say this":

| Banned | Use instead | Why |
|---|---|---|
| `low priority`, `low prio`, `lowprio` | *Low / Lowcito* | players use their own word |
| `dota jail`, `cárcel de dota`, `cárcel del dota` | *Low / Lowcito* | the English image does not work in Spanish |
| `pantalla gris` | *muerto / esperando reaparecer* | owner, round 2: "en Dota no existe pantalla gris"; it stays banned |
| `lobbies` | *tu media* (rank slides) | owner, round 1 |
| `promedio del lobby` | *la media de tus partidas* | same |
| `cola`, `colas`, `queue` (whole word: "escolar" and "Coca-Cola" are fine) | *buscar partida*, *darle a buscar*, *la búsqueda*, *meterse a otra* | owner, round 11: nobody says "cola" for the matchmaking queue |
| `dúo` (whole word), `dúos` | *ustedes dos*, *los dos*, *la yunta*, *causas* | owner, round 11: nobody says "dúo" alone. Exception by design: `dúo dinámico` is allowed (`allow`), sparingly |

Round 11 also removed the stamp variant *"GG. A LLORAR"* from the reel (owner's call); the remaining two `longestLost` stamp variants stay.

## 3. Local reference tokens

The packs share a set of tokens that each region fills with its own thing (`tokens.js`). es-PE values:

| Token | es-PE | Notes |
|---|---|---|
| `{work}` | **chamba** | "Mañana hay chamba", "de la chamba directo al Dota"; lower case |
| `{pension}` | **la AFP** | "Ya tienes edad para preocuparte por la AFP, pero sigues tilteándote por un support"; the retirement-fund joke is a Peruvian adult-pain classic |
| `{license}` | **brevete** | "Con eso sacabas el brevete... dos veces" |
| `{local_flight}` | **Cusco** | flights are counted at 90 kg CO2 each (a Lima-Cusco hop); a replacement must be a similar short hop |
| `{charity}` | **la Teletón** | "Qué buen corazón, ni la Teletón" |
| `{friend_slang}` | **causa** | friend term, used as literal text in the jokes |

Other recurring local anchors: *Yape* ("Antes de Yape, antes de todo": account-age marker), *cole*, the school's "cartulina para mañana", *combi*, family pressure ("cuándo vas a trabajar de verdad"), Peru-Chile football (avoid: it is a rivalry joke, see below).

## 4. Things to avoid

- Slurs, discriminatory or gendered insults, politics, governments, religion, national stereotypes and **rivalries (no Peru vs Chile)**.
- No real people or real companies as the butt of a punchline. Brands appear only as incidental nouns.
- No profanity, even if lobbies use it. Edgy words (*cachudo*, *payaso*, *mimido*) only with native approval.
- Do not state something untrue for some recaps in the slot's range (round lesson: *"ni una normal"* when the condition allows 80-89 % ranked).
- Do not explain a joke inside the text; if it needs a second read it fails the two-second test.

## 5. Numbers, dates and units

- Thousands with a space or comma as the app formats them; decimals with a comma in prose where the engine formats (`1,67 %`). `{hours_fmt}`, `{total_hours}` etc. are formatted by the engine: do not format them by hand.
- 12-hour clock with the Peruvian style `3 a. m.` / `9 p. m.`.
- Dates: `18 de septiembre`. Percent with a space before `%` where the pack does so.
- Plural helper tokens end in `_pl` (`{unique_heroes_pl}`): they include the noun, so write `¿{unique_heroes_pl}?`, not `{n} {noun}`.
- Length is the reference: other languages are measured against es-PE (kickers x1.2, jokes x1.35 as the app's check warns).

## 6. Examples: originals and their re-creation elsewhere

| es-PE (original) | Why it is local | en-US re-creation | ru-RU re-creation |
|---|---|---|---|
| `¿{unique_heroes_pl}? Papiiitoo...` | a local comedy catch-phrase | `{unique_heroes_pl}? Bruh.` | «Это не пул, это моногамия.» |
| `Qué buen corazón, ni {charity}.` (la Teletón) | national telethon | "Not even a GoFundMe gives this much." | «Даже Дед Мороз так не раздаёт.» |
| `Ni {pension} te quita tanto.` (la AFP) | private pension funds | "Even your 401(k) lost less this year." | «Даже ипотека столько не отнимает.» |
| `Con eso sacabas el {license}... dos veces.` (brevete) | Peruvian licence queue | "Enough to get a driver's license... twice. DMV line included." | «Хватило бы на права. Даже если сдавать с третьего раза.» |
| `Antes de Yape, antes de todo.` | payment app as era marker | "Before TikTok. Before everything." | «До СБП, до всего.» |
| `Mañana hay {work}, pero eso es problema del yo de mañana.` | works anywhere (kept as is by translators) | "There's work tomorrow, but that's tomorrow's problem." | «Завтра работа, но это проблема завтрашнего тебя.» |

When you localize **into** es-PE from another language, do the opposite: keep the idea, rebuild setup and punchline from Peruvian references.

## 7. Landing lead ideas (free space)

The first lead stays serious (*"Tu Dota 2026, partida por partida."*). Every other lead is free; the owner reviews them all. See [`../../README.md`](../../README.md#landing-leads-your-free-space) for the rules. Current es-PE leads (`landing.json`) to imitate in spirit:

- `Qué caloooooor.` / `Anoche no cené.` / `Todavía no he jugado GTA VI.`
- `Es lo que hubiese querido Manuel Scorza.`
- `Un chico está probando todas las papas peruanas.`
- `Te odio, chico de los sorteos. Sí, tú sabes quién eres.` + `~es bromita`
- `♪ Los Lagartos – «Algas» (2016)`

Ideas for new ones (deadpan, local, harmless): the micro traffic of a Lima avenue, the *combi* conductor's shouts, "news nobody cares about" with a date, something the weather did, a half-remembered lyric, a fake government-sounding announcement about nothing, a price of *menú* that went up one sol. Max 2 lines + 1 `~` note, about 70 characters per line.

For a **new Spanish region** (`es-CL`, `es-AR`, `es-MX`, `es-419`): replace every token above, the slang (*causa*, *chamba*, *jalar*, *combi*...), the pension/driver's-licence/charity references and the leads; keep "ustedes" / "tú" unless the region's voseo is the norm (es-AR: vos), and write your own culture guide.

## Feedback for next season

Collected from reviewers; the owner reads it before the 2027 season. Add your entry as a PR that touches only this language.

```md
### <date> - <GitHub user or "anonymous">
- **Didn't land:** <text id or quote> - why
- **References that aged / that few people get:** <quote> - why
- **Ideas (new angles, leads, vocabulary):** ...
```

*(no entries yet)*
