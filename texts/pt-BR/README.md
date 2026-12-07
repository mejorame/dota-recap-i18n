# pt-BR culture guide (Portuguese, Brazil)

> **What:** culture guide for the Brazilian Portuguese texts of Dota Recap. The `pt-BR` texts are **AI-written from research and need native eyes**.
> **Next:** a native Brazilian review (section 6), then collect feedback for the 2027 season.

Read this **before editing** `texts/pt-BR/`. Variants such as pt-PT should be a separate language folder (one PR = one regionalized language). Pack source in the private app: `app/public/jokes/pt-BR/` (`banned.js`, `tokens.js`).

## 1. Audience and tone

Audience: Brazilian adults aged **24 to 35** who play Dota with a friend. Register of the Brazilian Dota groups, Twitch BR chat and group chats: dry, self-deprecating, deadpan. The joke is almost always **"I know this is a bad idea and I'm playing anyway"** (one more game, 3 AM, ranked).

Works:
- **Self-roast over insult.** Hit the *pair's choices*, never a group.
- **Brazilian adult-life anchors, used lightly:** `trampo`, o INSS e a aposentadoria, Pix, o trânsito, a chuva que alaga a rua, panetone antes do tempo.
- **A little Dota BR chat language:** `feed`, `smurf`, `farmar`, `ranked`, `turbo`, `carregar` or `pabuhat` is not used here: in Brazil "ser o carregado do time" is the usual form.
- Understatement: "Bom plano." "Boa sorte."

Avoid:
- Portugal Portuguese (`tu`, `vosso`, `rapariga`, `pequeno-almoço`).
- Regional stereotypes (about the North, the Northeast, or any state), classism, racism, homophobia, fat and mental-health jokes.
- Politics and religion.
- Profanity beyond a light `kkkk`. No slurs.
- Brands as the butt of a joke.

**Register:** `você` / `vocês` / `a gente`, never `tu`. Gender is avoided by wording (`virou`, `perdeu`, `no solo`), because `{F}` can be anyone.

## 2. Placeholders

`{F}`, `{M}`, `{X}`, `{Y}` and `{year}` stay verbatim. `{*_pl}` and `{*_word}` come from the pack's plural rules. Tokens such as `{work}` have their own pt-BR value in `tokens.js`. Never translate a literal `{…}` name.

## 3. Landing leads

The first lead is serious and plain (it is the page description). The others are local, absurd and deadpan: the robot vacuum that stopped with a snake inside, the white tapir named Tapioca, the Parintins tickets, panettone in October. The music lead is `♪ Só Pra Contrariar – «A Barata»` (Uberlândia, 1993): only the title is used, never the lyrics.

## 4. Banned words

See `banned.js` in the app pack. In short: slurs of every kind, insults about appearance, origin, religion or politics, and Portugal Portuguese.

## 5. Number and date format

`1.234,5`, the 24-hour clock, months in Portuguese (`janeiro`...`dezembro`).

## 6. Lines for native review

These were flagged as possibly risky by the writer. A native reader should confirm them:
- the single `kkkk`;
- the INSS and retirement jokes;
- `trampo` and `Pix`;
- `perna de pau` and `chifre`;
- the vocative `meu rei`;
- the two song titles;
- the panettone line.
