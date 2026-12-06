# texts/

The current Dota Recap texts, exported as JSON, plus one **culture guide per language**.

## Culture guides: read before you edit

Each language folder has a `README.md`: the culture guide an agent (or person) reads **before localizing jokes for that region**, and the place where feedback for next season is collected.

| Guide | Region |
|---|---|
| [`es-PE/README.md`](es-PE/README.md) | Spanish, Peru (the human-reviewed reference) |
| [`en/README.md`](en/README.md) | English, United States (en-US) |
| [`ru/README.md`](ru/README.md) | Russian, Russia (ru-RU) |

A new language (for example `es-CL`) copies `texts/es-PE/` to `texts/<lang>/` and writes its own `README.md` with the same sections. **One pull request = one regionalized language.**

## Files (es-PE is the starting point)

| File | What it has |
|---|---|
| `ui.json` | Website texts: buttons, notices, FAQ (es-PE and en; ru is still missing) |
| `reel.json` | Reel labels: kickers, titles, month and medal names, words ("game/games"), comparisons, dialect tokens |
| `jokes.json` | The jokes (the line under each slide) |
| `jokes.meta.json` | For each joke: where in the slide it goes, duo or solo, tone, funny score and the condition that triggers it. **Read-only**, it is context |
| `outro.json` | The goodbye phrases of the final card |
| `landing.json` | Landing taglines (`landing.tagline.NN`) and **leads** (`landing.lead.NN`; `01` is serious, the rest are free, see the [README](../README.md#landing-leads-your-free-space)) |

They are generated with `node scripts/export-pack.mjs <lang> <path to the app repo>` (for example `es-PE`, `en`, `ru`); the app is private, so the team runs this.

## Languages

| Folder | Status |
|---|---|
| `es-PE/` | starting point (reference); the only language reviewed by a human |
| `en/` | AI-adapted draft, **no native review yet** (see the issue "Native review: English") |
| `ru/` | AI-adapted draft, **no native review yet** (see the issue "Native review: Russian"); no `ui.json` yet |

## Format

Each file is flat JSON: `"key": "text"`.

```json
{
  "joke.wl.wl_60.sub.duo":  "...",
  "joke.wl.wl_60.sub.solo": "..."
}
```

- The key is `group.family.variant.field`, and ends in `.duo` or `.solo` when there are two versions ("you two" and "you"). **Do not change the keys.** If a `.solo` is missing in your language, copy the duo and adapt it.
- `{braces}` are data the app fills in (`{F}` = the friend, `{M}` = you, `{hours_fmt}`, `{X}`...). **Leave them as they are**; you may move them inside the sentence. If a placeholder is not in the text, that information is not shown.
- To add a language: copy the `es-PE/` folder to `texts/<lang>/` (for example `es-CL`, `pt-BR`) and edit the values.

The terms in [`GLOSSARY.md`](../GLOSSARY.md) (mejora.me, Valve, MMR..., `{org}`, `{site}`) are **never translated**.

## Adapt, do not translate literally

Jokes belong to a country and a time. A well-localized text **sounds like someone from there said it**:

- Swap the local references for yours (food, work, pensions, flights, the national team...).
- Use your slang and forms (voseo in es-AR, "pega" in es-CL, "chamba" in es-PE/es-MX).
- If a joke does not work in your country, **propose it changed or flag it** in the PR; a different joke is better than a badly translated one.
- Keep the tone: informal, adults aged 24 to 35, no insults, politics or country stereotypes. Dota slang is welcome.
- Make it fit a phone screen: short sentences.

Keys are stable (`group.family.variant.field[.duo|.solo]`) and `{placeholders}` must stay.
