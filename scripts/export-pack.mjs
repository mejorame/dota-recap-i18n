#!/usr/bin/env node
// Exports the current texts of one language pack of the (private) Dota Recap app as flat JSON files in texts/es-PE/.
// Usage: node scripts/export-pack.mjs <lang> /path/to/dota-recap   (lang: es-PE, en, ru ...)
// Keys are stable: <group>.<family>.<variant>.<field>[.duo|.solo]. Values keep their {placeholders}.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const lang = process.argv[2];
const src = resolve(process.argv[3] ?? "");
if (!lang || !process.argv[3]) {
  console.error("usage: node scripts/export-pack.mjs <lang> <path to the app repo>");
  process.exit(1);
}
const out = new URL(`../texts/${lang}/`, import.meta.url);
mkdirSync(out, { recursive: true });

const pack = (await import(pathToFileURL(join(src, `app/public/jokes/${lang}/index.js`)).href)).default;
const { OUTRO_PHRASES } = await import(pathToFileURL(join(src, `app/public/jokes/${lang}/outro.js`)).href);

/** Flatten nested objects/arrays to dotted keys; { duo, solo } objects become .duo / .solo. */
function flat(prefix, value, into = {}) {
  if (value == null) return into;
  if (typeof value === "string") into[prefix] = value;
  else if (typeof value === "number") into[prefix] = String(value);
  else if (Array.isArray(value)) value.forEach((v, i) => flat(`${prefix}.${i + 1}`, v, into));
  else for (const [k, v] of Object.entries(value)) flat(`${prefix}.${k}`, v, into);
  return into;
}
const write = (name, obj) => writeFileSync(new URL(name, out), JSON.stringify(obj, null, 2) + "\n");

// 1) Site UI strings: the `es` block of UI and FAQ in app/public/app.js (browser code: evaluated as data).
const appJs = readFileSync(join(src, "app/public/app.js"), "utf8");
// the ru UI strings call pluralRu() (app/public/engine/text.js): load it so those rows export too
const { pluralRu } = await import(pathToFileURL(join(src, "app/public/engine/text.js")).href);
const grab = (re) => {
  const m = appJs.match(re);
  if (!m) throw new Error(`block not found: ${re}`);
  return new Function("pluralRu", `return (${m[1]})`)(pluralRu);
};
const ui = grab(/const UI = (\{[\s\S]*?\n\})\[lang\];/);
const faq = grab(/const FAQ = (\{[\s\S]*?\n\});/);
const uiLang = { "es-PE": "es", en: "en", "es-MX": "es-MX", "es-AR": "es-AR", "es-CO": "es-CO", "es-CL": "es-CL", "es-CAR": "es-CAR", "es-BO": "es-BO", "pt-BR": "pt", "pt-BR-CE": "pt-CE", "en-PH": "en-PH", "en-US-TX": "en-TX", ru: "ru", "ru-SIB": "ru-SIB" }[lang];
const uiFlat = {};
if (uiLang) {
for (const [k, v] of Object.entries(ui[uiLang])) uiFlat[`ui.${k}`] = typeof v === "function" ? v("{m}") : v;
flat("faq", faq[uiLang], uiFlat);
write("ui.json", uiFlat);
}

// 2) Reel labels: the structural copy of every slide pattern + number/word formats.
const reel = {};
flat("slide", pack.copy, reel);
flat("tokens", pack.tokens, reel);
flat("words", pack.words, reel);
flat("verdict", pack.verdict, reel);
flat("months", pack.months, reel);
flat("medals", pack.medals, reel);
(pack.comparisons ?? []).forEach((c, i) => (reel[`comparison.${i + 1}.unit`] = c.unit));
write("reel.json", reel);

// 3) Jokes: text per variant + a meta file (when it triggers) for context.
const jokes = {};
const meta = {};
for (const j of pack.jokes) {
  const key = `joke.${j.topic}.${j.id}`;
  flat(`${key}.${j.field}`, j.text, jokes);
  meta[key] = { slot: j.field, modes: j.modes, tone: j.tone, funny: j.funny, priority: j.priority, conditions: j.conditions };
}
write("jokes.json", jokes);
write("jokes.meta.json", meta);

// 4) Closing phrases.
write("outro.json", Object.fromEntries(OUTRO_PHRASES.map((p, i) => [`outro.phrase.${String(i + 1).padStart(2, "0")}`, p])));

// 5) Landing copy (src/share.ts LANDING[lang]): taglines + leads. The FIRST lead is serious (meta description); the rest are free.
const share = await import(pathToFileURL(join(src, "app/src/share.ts")).href);
const landing = share.LANDING[lang];
if (landing) {
  const land = {};
  landing.taglines.forEach((t, i) => (land[`landing.tagline.${String(i + 1).padStart(2, "0")}`] = t));
  landing.leads.forEach((t, i) => (land[`landing.lead.${String(i + 1).padStart(2, "0")}`] = t));
  write("landing.json", land);
}

console.log("exported:", Object.keys(uiFlat).length, "ui,", Object.keys(reel).length, "reel,", Object.keys(jokes).length, "jokes,", OUTRO_PHRASES.length, "outro");
