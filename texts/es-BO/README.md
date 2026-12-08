# es-BO culture guide (Spanish, Bolivia)

> **What:** culture guide for Bolivian Spanish in Dota Recap. The `es-BO` texts are **AI-written from research and need native eyes**.
> **Next:** a native review (one reader from La Paz or El Alto and one from Santa Cruz), then collect feedback for the 2027 season.

Read this **before editing** `texts/es-BO/`. Each regional variant is its own language folder (one PR = one regionalized language). Pack source in the private app: `app/public/jokes/es-BO/` (`banned.js`, `tokens.js`). The full research notes live in the private repo (`lab/i18n-research/es-BO/NOTES.md`).

## 1. Audience and tone

Adults who play Dota with a friend. The register is how they talk with friends: dry, self-deprecating, deadpan. The joke roasts the *pair's choices* in the game, never a group of people.

- **Form of address:** written tú (`tienes`, `juegas`), never voseo (`tenés`, `jugás`). Voseo changes by region and class in Bolivia; written tú is what no Bolivian reads as foreign. Avoid imperatives where possible.
- **Duo = ustedes, solo = tú.** No gendered adjectives in solo lines.
- **Boldness through absurdity, not vulgarity.** Bolivia has no safe equivalent of Argentina's `boludo`. The strongest filler is `pucha` (at most 3 uses, always about a situation, never a person).
- **Everyday words the texts use:** pues, nomás, ahorita, ya pues, capo, pintudo, yesca (only about oneself), ch'aki, jallalla (only to celebrate a win), wawa (only as "baby"), the Andean diminutive (`ratito`, `cachito`). `che` sounds Argentine in La Paz: at most once.
- **The stamp:** "Tu avivada" / "Su avivada".
- **Never:** ethnic or regional labels as jokes (`camba`, `colla`, `cholo/chola`, `imilla`, `indio`), class jokes, politics of any kind (parties, presidents, 2019, blockades, the dollar), coca or drugs, religion and festivals (Urkupiña, Gran Poder, Oruro, Pachamama), the sea claim against Chile, mining tragedies, poverty, other countries as targets, sex, alcohol as a theme (`chela` once at most). Words from other countries (`pibe`, `parce`, `causa`, `weón`, `cuate`) don't belong here.

## 2. Formats

- Numbers: `1.234,5` (dot for thousands, comma for decimals). Money: `Bs 100`, no decimals.
- Dates: `18 de junio`. Time: 24 h (`02:30`) or "a las 2 de la mañana", no a.m./p.m.

## 3. Placeholders

`{F}`, `{M}`, `{X}`, `{Y}` and `{year}` stay verbatim. `{*_pl}` and `{*_word}` come from the pack's plural rules. Tokens such as `{work}` have their own value in `tokens.js`. Never translate a literal `{…}` name.

## 4. Landing leads

The first lead is serious and plain (it is the page description). The others are local, absurd and deadpan. Rules from the owner: future dates only, no quotation marks, no music icon, and a `~` note (when there is one) of one or two lower-case words. Exactly one music lead, by title only (never lyrics). No big commercial festivals and no capital-city centrality.

## 5. Lines for native review

The whole pack was written without a native reader. Before promoting this language, a native speaker should read the jokes and the 20 "historias demasiado reales" first.
