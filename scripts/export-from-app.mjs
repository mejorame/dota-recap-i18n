#!/usr/bin/env node
// Exports the jokes of one or more languages into data/jokes/<lang>.json for the review app (docs/review/).
// Usage: node scripts/export-from-app.mjs /path/to/dota-recap [es-PE en ru ...]
// Reads ONLY app/public/jokes/<lang>/{jokes,tokens,outro}.js (joke texts + metadata) and, read-only,
// the slide names/types from app/public/scene/patterns.js. The other user-visible texts (closing card,
// archetypes, stamps, UI) come from the app's lab/i18n/visible-strings.mjs. Writes only: slide, slot id, mode, slide type,
// the condition in plain words, variants (text + placeholders with example values). Nothing else is copied.
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const src = resolve(process.argv[2] ?? "");
const langs = process.argv.slice(3).length ? process.argv.slice(3) : ["es-PE", "en", "ru"];
if (!process.argv[2]) {
  console.error("usage: node scripts/export-from-app.mjs <path to the app repo> [lang ...]");
  process.exit(1);
}
const imp = (p) => import(pathToFileURL(join(src, "app/public", p)).href);
const out = new URL("../data/jokes/", import.meta.url);
mkdirSync(out, { recursive: true });

// ---- conditions in plain words (es / en) ----
const OPS = {
  es: { $gte: "al menos", $gt: "más de", $lte: "como máximo", $lt: "menos de", $eq: "exactamente", $ne: "distinto de" },
  en: { $gte: "at least", $gt: "more than", $lte: "at most", $lt: "fewer than", $eq: "exactly", $ne: "not" },
};
const FACT = {
  winrate: ["% de victorias", "% win rate"],
  gym_sessions: ["sesiones de gym (horas / 2)", "gym sessions (hours / 2)"],
  late_share: ["% de partidas de madrugada (0-6 a. m.)", "% of games started 0-6 a.m."],
  turbo_pct: ["% de partidas en Turbo", "% of games in Turbo"],
  ranked_pct: ["% de partidas ranked", "% of games ranked"],
  ranked_share: ["proporción ranked", "ranked share"],
  lp_stints: ["temporadas en low priority", "low-priority stints"],
  mmr_delta: ["MMR del año", "MMR change over the year"],
  loss_streak: ["peor racha perdedora", "worst losing streak"],
  late_night_loss_streak: ["racha perdedora de madrugada", "late-night losing streak"],
  combo_share: ["victorias del combo de héroes (0-1)", "hero-combo win rate (0-1)"],
  hours_per_night: ["horas juntos por noche", "hours together per night"],
  career_hours: ["horas de juego (equivale a carrera)", "hours played (degree equivalent)"],
  unique_heroes: ["héroes distintos", "distinct heroes"],
  lotr: ["maratones de El Señor de los Anillos", "Lord of the Rings marathons"],
  years_playing: ["años jugando", "years playing"],
  first_match_year: ["año de la primera partida", "year of the first match"],
  lifetime_hours: ["horas en total", "lifetime hours"],
  hours: ["horas jugadas este año", "hours played this year"],
  year: ["año del recap", "recap year"],
  flights: ["vuelos equivalentes", "equivalent flights"],
  faced_diff: ["diferencia de victorias al enfrentarse", "win difference when facing each other"],
  climb_diff: ["diferencia de ascenso entre ambos", "rank climb difference between both"],
  solo_climb: ["ascenso de rango en lobbies", "rank climb in lobbies"],
};
const FLAG = {
  top_mode: (v, l) => (l === "es" ? `el modo más jugado es "${v}"` : `the most played mode is "${v}"`),
  schedule_part: (v, l) => (l === "es" ? `hora pico: ${v}` : `peak time of day: ${v}`),
  break_blame: (v, l) => (l === "es" ? `quiebre: ${{ friend: "el amigo jugó con otros", me: "el jugador jugó con otros", drop: "cayeron ambos" }[v] ?? v}` : `break-up: ${{ friend: "the friend played with others", me: "the player played with others", drop: "both dropped" }[v] ?? v}`),
  break_back: (v, l) => (l === "es" ? (v ? "volvieron a jugar juntos" : "nunca volvieron") : v ? "they came back" : "they never came back"),
  friend_cheated: (v, l) => (l === "es" ? (v ? "el amigo jugó más con otra persona (cuernos)" : "el amigo fue fiel") : v ? "the friend played more with someone else (horns)" : "the friend stayed faithful"),
  toxic_who: (v, l) => (l === "es" ? `la palabra más tóxica la dijo ${v === "me" ? "el jugador" : "el amigo"}` : `the most toxic word was said by ${v === "me" ? "the player" : "the friend"}`),
  has_shared_word: (v, l) => (l === "es" ? (v ? "hay una palabra que dijeron los dos" : "no hay palabra compartida") : v ? "there is a word both said" : "no shared word"),
  stuck_veteran: (v, l) => (l === "es" ? (v ? "veterano estancado en el mismo rango" : "no es veterano estancado") : v ? "stuck veteran" : "not a stuck veteran"),
  longest_win: (v, l) => (l === "es" ? (v ? "la partida más larga se ganó" : "la partida más larga se perdió") : v ? "the longest game was won" : "the longest game was lost"),
};
function condition(conds, l) {
  const i = l === "es" ? 0 : 1;
  const parts = [];
  for (const [k, c] of Object.entries(conds ?? {})) {
    const flag = FLAG[k];
    const entries = typeof c === "object" ? Object.entries(c) : [["$eq", c]];
    for (const [op, v] of entries) {
      if (flag) parts.push(flag(v, l));
      else parts.push(`${OPS[l][op] ?? op} ${typeof v === "number" && k.endsWith("share") ? v : v} ${FACT[k]?.[i] ?? k}`.replace(/ %/, "%"));
    }
  }
  return parts.length ? parts.join(l === "es" ? " y " : " and ") : l === "es" ? "Sin condición: siempre puede salir" : "No condition: can always appear";
}

// ---- example values for placeholders, per language (only what a reviewer needs to picture the joke) ----
// Names / numbers are shared; the "N + noun" ones are written per language so they read naturally.
const NUM = {
  hours_fmt: "412", total_hours: "5,200", total_minutes: "24,720", winrate_fmt: "48", share_pct: "34", unique_heroes: "87",
  loss_streak: "7", win_streak: "8", tilt_n: "4", lp_w: "4", lp_l: "9", lp_stints: "3", mmr_signed: "-180", gym_sessions: "212",
  turbo_pct: "82", ranked_pct: "93", pair_games: "40", break_together: "3", stuck_years: "9", years_playing: "13",
  first_match_year: "2012", year: "2026", next_year: "2027", late_games_count: "38", lotr: "12",
};
const NAMES = {
  "es-PE": { M: "Ale", F: "Causa", X: "Fulano", Y: "Mengano", brag_who: "Ale", climb_who: "Causa", stuck_name: "Ale", TOXIC: "noob", SHARED: "gg", medal_name: "Arconte 3", peak_hour: "2 a. m.", peak_tilt_hour: "3 a. m.", peak_month: "Marzo", break_month: "Junio", gap_from: "3 de abril", gap_to: "19 de junio", longest_date: "14 de agosto", mmr_tail: " y subieron 12 MMR" },
  en: { M: "Ale", F: "Sam", X: "Alex", Y: "Jordan", brag_who: "Ale", climb_who: "Sam", stuck_name: "Ale", TOXIC: "noob", SHARED: "gg", medal_name: "Archon 3", peak_hour: "2 a.m.", peak_tilt_hour: "3 a.m.", peak_month: "March", break_month: "June", gap_from: "April 3", gap_to: "June 19", longest_date: "August 14", mmr_tail: " and gained 12 MMR" },
  ru: { M: "Саша", F: "Миша", X: "Игорь", Y: "Олег", brag_who: "Саша", climb_who: "Миша", stuck_name: "Саша", TOXIC: "нуб", SHARED: "гг", medal_name: "Архонт 3", peak_hour: "2 ночи", peak_tilt_hour: "3 ночи", peak_month: "март", break_month: "июнь", gap_from: "3 апреля", gap_to: "19 июня", longest_date: "14 августа", mmr_tail: " и набрали 12 MMR" },
};
const COUNTS = {
  "es-PE": { games: "40 partidas", hours: "60 horas", days: "17 días completos", movies: "206 películas", people: "14 personas", heroes: "9 héroes distintos", flights: "4 vuelos", times: "85 veces", wins: "48 victorias", lotr: "12 maratones", lategames: "38 partidas empezaron" },
  en: { games: "40 games", hours: "60 hours", days: "17 full days", movies: "206 movies", people: "14 people", heroes: "9 different heroes", flights: "4 flights", times: "85 times", wins: "48 wins", lotr: "12 marathons", lategames: "38 games started" },
  ru: { games: "40 матчей", hours: "60 часов", days: "17 суток", movies: "206 фильмов", people: "14 человек", heroes: "9 разных героев", flights: "4 перелёта", times: "85 раз", wins: "48 побед", lotr: "12 марафонов", lategames: "38 матчей начались" },
};
const KIND = (k) =>
  /heroes/.test(k) ? "heroes" : /flights/.test(k) ? "flights" : /movies/.test(k) ? "movies" : /^days/.test(k) ? "days" : /hours/.test(k) ? "hours"
  : /people/.test(k) ? "people" : /wins/.test(k) ? "wins" : /shared_count|toxic_count/.test(k) ? "times" : /lotr/.test(k) ? "lotr" : /late_games_pl/.test(k) ? "lategames" : /games|break_(avg|mine|theirs)/.test(k) ? "games" : null;
// example values of the placeholders only the fixed copy uses
const COPY_EXAMPLES = {
  "es-PE": { against_pl: "12 partidas", combo_title: "Lion + Juggernaut", compare_unit: "maratones completas de Breaking Bad", fed_who: "Causa", flights_word: "4 vuelos", games_word: "partidas", hero_name: "Pudge", medal_start: "Arconte 3", medal_end: "Leyenda 1", outro_phrase: "El MMR no se sube solo.", ranked_share_pct: "64", top_hero: "Pudge", verdict: "Fiel hasta el final" },
  en: { against_pl: "12 games", combo_title: "Lion + Juggernaut", compare_unit: "full Breaking Bad marathons", fed_who: "Sam", flights_word: "4 flights", games_word: "games", hero_name: "Pudge", medal_start: "Archon 3", medal_end: "Legend 1", outro_phrase: "MMR won't climb by itself.", ranked_share_pct: "64", top_hero: "Pudge", verdict: "Loyal to the end" },
  ru: { against_pl: "12 матчей", combo_title: "Lion + Juggernaut", compare_unit: "марафонов всего Breaking Bad", fed_who: "Миша", flights_word: "4 перелёта", games_word: "матчей", hero_name: "Pudge", medal_start: "Архонт 3", medal_end: "Легенда 1", outro_phrase: "ММР сам себя не поднимет.", ranked_share_pct: "64", top_hero: "Pudge", verdict: "Верность до конца" },
};
function exampleOf(k, lang, tokens) {
  if (COPY_EXAMPLES[lang]?.[k] != null) return COPY_EXAMPLES[lang][k];
  if (typeof tokens[k] === "string") return tokens[k];
  if (NAMES[lang]?.[k] != null) return NAMES[lang][k];
  const kind = KIND(k);
  // ru writes the noun without suffix (break_avg, days, movies, x_games...): treat those as "N + noun" too
  const RU_NOUN = /^(break_avg|break_mine|break_theirs|days|grey_hours|movies|my_x_games|shared_count|toxic_count|together_games|x_games|lotr)$/;
  if (kind && (k.endsWith("_pl") || (lang === "ru" && RU_NOUN.test(k)))) return COUNTS[lang][kind];
  return NUM[k] ?? "12";
}

let PATTERNS = [];
if (existsSync(join(src, "app/public/scene/patterns.js"))) PATTERNS = (await imp("scene/patterns.js")).PATTERNS;
const patternsOf = (j) => PATTERNS.filter((p) => Object.entries(p.jokes ?? {}).some(([f, t]) => t === j.topic && j.field === (f === "stampLabel" ? "stamp" : f)));

const letter = (i) => String.fromCharCode(65 + i);
const modeOf = (modes) => (modes.length === 2 ? "both" : modes[0]);
const VARIANTS_KEY = (j) => j.variants ?? [j.text];

const strings = await import(pathToFileURL(join(src, "lab/i18n/visible-strings.mjs")).href);
const everything = await strings.collect();
const { PROTECTED_PLACEHOLDERS, PROTECTED_TERMS } = await imp("i18n/protected.js");
const SECTION_IDS = ["closing", "archetypes", "stamps", "loading", "labels", "engine", "units", "landing", "interface", "faq", "notices", "polaroids", "donations", "privacy"];
if (SECTION_IDS.length !== strings.REVIEW_GROUPS.length) throw new Error("SECTION_IDS out of step with REVIEW_GROUPS");
const sectionOf = (group) => `ui_${SECTION_IDS[strings.REVIEW_GROUPS.indexOf(group)]}`;

for (const lang of langs) {
  const pack = (await imp(`jokes/${lang}/index.js`)).default;
  const tokens = pack.tokens ?? {};
  const used = new Set();
  const slots = [];
  for (const j of pack.jokes) {
    const pats = patternsOf(j);
    const variants = VARIANTS_KEY(j).map((raw, i) => {
      const t = { duo: typeof raw === "object" ? raw.duo : raw, solo: typeof raw === "object" ? raw.solo : raw };
      const keep = (m) => j.modes.includes(m) && typeof t[m] === "string";
      const text = {};
      if (keep("duo")) text.duo = t.duo;
      if (keep("solo")) text.solo = t.solo;
      if (text.duo != null && text.duo === text.solo) { text.both = text.duo; delete text.duo; delete text.solo; }
      for (const s of Object.values(text)) for (const m of s.matchAll(/\{(\w+)\}/g)) used.add(m[1]);
      return { letter: letter(i), text };
    });
    slots.push({
      id: j.id,
      slide: pats[0]?.slide ?? j.topic,
      slideTypes: [...new Set(pats.map((p) => p.type))],
      field: j.field,
      mode: modeOf(j.modes),
      condition: { es: condition(j.conditions, "es"), en: condition(j.conditions, "en") },
      variants,
    });
  }
  const outro = (await imp(`jokes/${lang}/outro.js`)).OUTRO_PHRASES ?? [];
  outro.forEach((phrase, i) => slots.push({
    id: `outro_${String(i + 1).padStart(2, "0")}`, slide: "outro", slideTypes: ["outro"], field: "phrase", mode: "both",
    condition: { es: "Frase de cierre bajo \"GO?\": sale una por recap, al azar", en: "Closing line under \"GO?\": one per recap, picked at random" },
    variants: [{ letter: "A", text: { both: phrase } }],
  }));
  for (const s of outro) for (const m of s.matchAll(/\{(\w+)\}/g)) used.add(m[1]);
  const UI_CODE = { "es-PE": "es", "pt-BR": "pt" };
  const ui = UI_CODE[lang] ?? lang;
  for (const x of strings.reviewable(everything, ui)) {
    slots.push({
      id: `text.${x.id}`, slide: sectionOf(x.group), slideTypes: [], field: "text", mode: "both",
      condition: { es: x.file, en: x.file },
      variants: x.variants.map((s, i) => ({ letter: letter(i), text: { both: s } })),
    });
  }
  for (const x of everything) if (x.lang === ui && !x.legacy && !x.fallback && !x.kind) for (const s of x.variants) for (const m of s.matchAll(/(?<!\$)\{(\w+)\}/g)) used.add(m[1]);
  const placeholders = Object.fromEntries([...used].sort().map((k) => [k, exampleOf(k, lang, tokens)]));
  for (const k of Object.keys(PROTECTED_PLACEHOLDERS)) delete placeholders[k];
  const file = { lang, exportedFrom: "app/public/jokes", slots: slots.length, protected: { placeholders: PROTECTED_PLACEHOLDERS, terms: PROTECTED_TERMS }, placeholders, data: slots };
  writeFileSync(new URL(`${lang}.json`, out), JSON.stringify(file, null, 1) + "\n");
  console.log(lang, slots.length, "slots,", slots.reduce((a, s) => a + s.variants.length, 0), "variants");
}
