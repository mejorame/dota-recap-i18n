# Dota Recap: texts, translations and feedback

> **What:** public repo of the texts, translations and feedback of Dota Recap in 14 regional languages, with a static text-review app per language ([`docs/review/`](docs/review/)).
> **Next:** get one native reviewer per regional language (Bolivia, the Caribbean and Siberia first) to read its culture guide and send a first PR; landing leads are the easiest start.

This repo is written **for AI agents (translators and maintainers) first**, and for human contributors second. It is in English on purpose. Read this file, then [`AGENTS.md`](AGENTS.md), then the culture guide of the language you touch (`texts/<lang>/README.md`).

## What is Dota Recap?

Dota Recap is a yearly Dota 2 recap reel: it turns your year of Dota 2 with a friend (a **duo**: you + one friend) or alone (a **solo** recap) into a short shareable reel: hours together, streaks, late nights, who cheated on whom in the queue, with jokes and music. It is fan-made and **not affiliated with Valve**. Dota 2 is a trademark of Valve Corporation. Data comes from public sources: OpenDota and the Steam Web API. There is **no Steam login**: a player pastes their Dota ID (or a Dotabuff / OpenDota link) and that is all; donors get a donor code instead of an account.

Site: <https://dota.recap.here>

**It is an experiment built with AI.** Only the Spanish (Peru, `es-PE`) texts were reviewed by a human: the developer is Peruvian and lacks the context to approve another region's jokes. Every other language was **AI-written from research and needs native eyes**. That is what this repo is for.

**The 14 languages** (one folder each in [`texts/`](texts/), each with its culture guide):

| Language | Packs |
|---|---|
| Spanish | `es-PE` Peru (default, human-reviewed), `es-MX` Mexico, `es-AR` Argentina, `es-CO` Colombia, `es-CL` Chile, `es-BO` Bolivia, `es-CAR` Caribbean |
| English | `en` global, `en-PH` Philippines, `en-US-TX` Texas |
| Portuguese | `pt-BR` Brazil, `pt-BR-CE` Ceará |
| Russian | `ru` Russia, `ru-SIB` Siberia |

## The season

Recaps can be created **once a year**. Dates of the **2026 season**:

| Date | What happens |
|---|---|
| until **Jan 15, 2027** | recaps can be created and updated |
| until **Jan 31, 2027** | shared recap links still work; everyone can download their polaroids; donors their HD videos |
| **Feb 1, 2027** | everything is deleted |

Text feedback sent now becomes **next year's improvements**: nothing is urgent, and nothing you send is a promise that it ships this season.

## What is this repo for?

The app's code is private. **This repo is public** so anyone can help with everything that is not code:

- **Texts and translations**: the site and reel texts ([`texts/`](texts/)).
- **Jokes**: review them with clicks in the [text review](docs/review/) (in your language), or propose new ones and changes for your country ([`docs/slides.md`](docs/slides.md) explains when each slide appears).
- **Landing leads**: your free creative space, see the [section below](#landing-leads-your-free-space).
- **Music**: the 23 songs ([`docs/musica.md`](docs/musica.md)) and the odds per country ([`docs/ODDS.md`](docs/ODDS.md)).
- **Website problems**.

## How texts flow

```
 ┌──────────────────────┐   export    ┌──────────────────────────┐   review / PR   ┌───────────────┐
 │ app language packs   │ ----------> │ this repo                │ <-------------> │ you / agents  │
 │ (private, the source)│  scripts/   │ data/jokes/<lang>.json   │                 └───────────────┘
 └──────────────────────┘             │ texts/<lang>/*.json      │
            ^                         └──────────────────────────┘
            │    the owner applies accepted changes to the app
            └─────────────────────────────────────────────────────
```

- The app's language packs are the **source of truth**. The team exports them here with `scripts/export-pack.mjs` (-> `texts/<lang>/`) and `scripts/export-from-app.mjs` (-> `data/jokes/<lang>.json`, what the review app shows). Only the team can run them (they need the private app).
- **Accepted changes are applied to the app by the owner.** Merging a PR here does not publish anything by itself.
- Each item of `data/jokes/<lang>.json` has a `slide` field:

| Text | `slide` in `data/jokes/<lang>.json` |
|---|---|
| Jokes | the slide name (`games`, `wl`, `modes`...) |
| Closing phrases | `outro` (ids `outro_NN`) |
| Final card (verdicts, closing) | `ui_closing` |
| Archetypes and stamps | `ui_archetypes`, `ui_stamps` |
| Landing and link preview | `ui_landing` |
| Interface (start, friends, player) | `ui_interface` |
| Intro, reel titles and labels, units | `ui_loading`, `ui_labels`, `ui_engine`, `ui_units` |
| FAQ, notices, donations, privacy | `ui_faq`, `ui_notices`, `ui_donations`, `ui_privacy` |

The static HTML of the site is **not translated**: it is only an English fallback, identical to the packs (a test checks it), replaced when the page is served in your language.

**Never-translated terms (🔒):** [`GLOSSARY.md`](GLOSSARY.md).

## Contributing

- **No social networks for now.** A Discord with moderators is planned for next year's season.
- **Language and joke changes happen ONLY as GitHub pull requests.**
- **EACH PULL REQUEST CHANGES ONE REGIONALIZED LANGUAGE** (for example `en-US`, `ru-RU`, `es-PE`, or a new one like `es-CL`). Never mix two languages in one PR.
- **General ideas** (not text changes): email **ayuda@mejora.me**. Ideas only: no personal data, no bug reports with recap links.
- Before editing a language, read [`GLOSSARY.md`](GLOSSARY.md) and that language's culture guide `texts/<lang>/README.md` (audience, tone, banned words, local references). A new language starts by copying `texts/es-PE/` to `texts/<lang>/` and writing its culture guide.
- See [`texts/README.md`](texts/README.md) for the file format and [`docs/review/PROCESS.md`](docs/review/PROCESS.md) for the review process an agent should follow.

### Using AI, and what to expect

- **Use AI. It is expected.** These docs are written so an agent can do a whole language (or a batch of landing leads) fast: point your agent at this README, [`AGENTS.md`](AGENTS.md), the language's culture guide and [`docs/review/PROCESS.md`](docs/review/PROCESS.md). A native speaker should still read the result before opening the PR: you are the one who knows if it is funny in your region.
- **PRs are reviewed quickly and mostly on trust.** The owner cannot judge every regional joke, so keep each PR small, one language, and say in the description what you changed and why.
- **No contributor credits.** Contributions are not credited in the app or on the site (the owner often cannot verify who wrote what). If you need credit, do not contribute here.
- **Only send what you have the right to send.** By opening a PR you confirm that you wrote the text yourself (with or without AI help) or that you may publish it under CC BY 4.0. No copied jokes from other people's work, no song lyrics beyond a very short reference, no trademarks used against their owner, nothing about real private people. Maintainers may remove any text at any time without notice.

If you do not use Git, you can still send feedback through **[Issues -> New issue](../../issues/new/choose)** (forms: **Translation / odd text**, **Music**, **Joke or slide idea**, **Website problem**; a free GitHub account is needed). The site's feedback buttons open the form with the text, the song and the reel second already filled in. Issues are triaged by the team; language changes still land through a PR.

**Never include personal data** (real name, email, Steam ID, recap ids, friends' nicknames). This repo is public, and shared recap links can contain nicknames.

## Landing leads: your free space

The **landing** (the first page) plays a short demo: a solo reel and two duo reels of well-known regional players (public data only), and **each demo reel ends on a lead card**: a short line drawn in the reel's own style. Every language has its own list of leads.

- **The FIRST lead of each language must stay serious and plain.** It is never drawn in the demo: it is the page's meta description and the default link preview, so it must **not reveal the reel's content** (no deaths, tilt, cheating...). Example (es-PE): *"Tu Dota 2026, partida por partida."*; en: *"Your 2026 in Dota, match by match."*
- **EVERY OTHER LEAD IS FREE.** Put whatever local, absurd, deadpan observation fits your region: weather complaints, something you did not do last night, a game you have not played yet, "news nobody cares about", a local reference only your region gets. They are random, dumb and local on purpose: the landing deals them from a shuffled deck (every lead shows once before any repeats, and a returning visitor continues the deck), so every lead gets the same airtime. Real examples from es-PE:
  - `Qué caloooooor.`
  - `Anoche no cené.`
  - `Todavía no he jugado GTA VI.`
  - `Es lo que hubiese querido Manuel Scorza.`
  - `♪ Los Lagartos – «Algas» (2016)`
- A line starting with **`~`** is rendered as a **small faint note** under the line above it. Use it to defuse a joke that could look aggressive, for example `Te odio, chico de los sorteos.` + `~es bromita` ("I hate you, giveaway guy" + "~just kidding").
- **Size:** at most **2 lines + 1 note**, about **70 characters per line** (a literal `\n` is a line break).
- **The owner reviews every lead** before it ships. Not allowed: slurs, politics, attacks on real people, betting, ads, sexual content, or anything mean. A joke that looks aggressive needs the `~` note. No exclamation marks, no emoji in the serious first lead.
- **Where they live:** in the app, `src/share.ts` -> `LANDING[lang].leads`. Here they are exported as `landing.lead.NN` in [`texts/<lang>/landing.json`](texts/) (`NN = 01` is the serious one) and as the `text.landing.leads` slot (`slide: ui_landing`) of `data/jokes/<lang>.json`. Add yours in a PR that touches **only your language**.
- Each language's culture guide has a "Landing lead ideas" section with a starting list.

## Tone rules

- Informal, for adults aged **24 to 35**: work, sleep, back pain, money, bosses. No school-yard jokes.
- **No discriminatory insults, no politics, no national stereotypes.** No religion, no real people or companies as the butt of a joke.
- Dota slang is welcome (feed, tilt, BKB, carry, mid...), in the form players of **your region** really use.
- **Adapt to your country instead of translating literally.** A translated joke keeps the words and loses the laugh.
- Duo = "you two" (es: "ustedes", ru: «вы»); solo = "you" (es: "tú", ru: «ты»). Never mix them in one line.
- Short: a slide is on screen for about two seconds. One idea, punchline last.

The full per-language rules are in each `texts/<lang>/README.md`; the review rules learned from the es-PE rounds are in [`docs/review/PROCESS.md`](docs/review/PROCESS.md).

## For the app: prefilled feedback URLs

The issue forms can be opened with prefilled fields through the query string. The parameter names are the `id` of the form fields:

| Form | Base URL | Parameters |
|---|---|---|
| Translation | `https://github.com/mejorame/dota-recap-i18n/issues/new?template=traduccion.yml` | `language` (one of: `es-PE`, `es-MX`, `es-AR`, `es-CO`, `es-CL`, `es-BO`, `es-CAR`, `en`, `en-PH`, `en-US-TX`, `pt-BR`, `pt-BR-CE`, `ru`, `ru-SIB`, `other`), `text_id`, `current_text` |
| Music | `...issues/new?template=musica.yml` | `song` (song id), `second` (second of the reel), `pool` (country/pool, for example `PE`) |
| Joke | `...issues/new?template=chiste.yml` | `language`, `trigger` |
| Bug | `...issues/new?template=bug.yml` | `device`, `what` (do not put the recap link in the prefill: it is public) |

Example:

```
https://github.com/mejorame/dota-recap-i18n/issues/new?template=musica.yml&song=salsa-dura-b&second=42&pool=PE
```

Rules: encode the values with `encodeURIComponent`; in dropdowns the value must match an option **exactly**; long URLs get cut (~8 KB), so do not send huge texts.

## Licence

The texts and documentation of this repo are under **[Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)**. The full legal text is in [`LICENSE`](LICENSE). By submitting a text here you agree to publish it under that licence. The app code is not included and not covered. Music is not in this repo; each song has its own licence (see [`docs/musica.md`](docs/musica.md)).
