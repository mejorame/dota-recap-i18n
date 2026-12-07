# es-419 culture guide (Spanish, Latin America)

> **What:** culture guide for the Latin American Spanish texts of Dota Recap (Mexico first, readable in the whole region). The `es-419` texts are **AI-written from research and need native eyes**.
> **Next:** a native review by readers from Mexico, Colombia, Chile and Argentina (section 6), then collect feedback for the 2027 season.

Read this **before editing** `texts/es-419/`. Peruvian Spanish is its own language folder (`es-PE`): do not mix the two. Pack source in the private app: `app/public/jokes/es-419/` (`banned.js`, `tokens.js`).

## 1. Audience and tone

Audience: Latin American adults aged **24 to 35** who play Dota with a friend. Register of the LatAm Dota groups and Twitch chat: dry, self-deprecating, deadpan. The joke is almost always **"I know this is a bad idea and I'm playing anyway"**.

Works:
- **Self-roast over insult.** Hit the *pair's choices*, never a group or a nationality.
- **Shared LatAm anchors, used lightly:** el trabajo, la jubilación, la licencia de conducir, la tarea, el transporte, los sismos.
- **Words the whole region shares:** `compa`, `campeón`, `crack`, `ya fue`, `no manches` (used sparingly).
- Understatement: "Algo bien estarás haciendo." "Buen plan."

Avoid:
- **Peruvian Spanish**: `chibolo`, `pata`, `causa`, `chamba`, `brevete`, `oe`, the Peruvian clips and references. They belong to `es-PE` only.
- **Country slang that is vulgar or an insult elsewhere:** `weón` / `huevón`, `boludo`, `güey`, `parce`, `pana`, `chido`, `la raja`.
- Slurs and classist words: `indio`, `sudaca`, `naco`, `flaite`, `roto`, `maricón`, `joto`, `rosquete`. All banned.
- Politics, religion, football rivalry, fat and mental-health jokes.
- Brands as the butt of a joke.

**Register:** `tú` and `ustedes`, never `vos` or `vosotros`. The Peruvian words for the tokens are replaced: `{work}` has no article so that "hay trabajo / del trabajo / el trabajo" all fit.

## 2. Placeholders

`{F}`, `{M}`, `{X}`, `{Y}` and `{year}` stay verbatim. `{*_pl}` and `{*_word}` come from the pack's plural rules. Tokens such as `{work}` have their own es-419 value in `tokens.js`. Never translate a literal `{…}` name.

## 3. Landing leads

The first lead is serious and plain (it is the page description). The others are local, absurd and deadpan: the corn festival of Arroyo Seco, the virtual axolotl, the price of tomatoes, the earthquakes near San José de Maipo. The music lead is `♪ Los Desvelados – «Placas de Papel»` (Compton, 2022): only the title is used, never the lyrics.

## 4. Banned words

See `banned.js` in the app pack: the slurs above, the Peruvian slang, and the country words that do not travel.

## 5. Number and date format

`1,234.5`, months in Spanish (`enero`...`diciembre`).

## 6. Lines for native review

The whole pack was written without a native reader. Before promoting this language, readers from **Mexico, Colombia, Chile and Argentina** should check:
- the few uses of `al tiro`;
- `no manches` and `compa`;
- the facts in the landing leads (dates and places).
