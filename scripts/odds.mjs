#!/usr/bin/env node
// Generates docs/ODDS.md from data/distribution.json + data/songs.json.
// Math (same as the app's music picker): P(song) = pool weight / total weight
//   x 1 / (genres in the pool that have songs) x song share inside its genre.
// Song share inside a genre: songWeights gives a fixed % to a named song, the rest is
// split equally among the other songs of that genre.
// Usage: node scripts/odds.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const dist = JSON.parse(readFileSync(new URL("data/distribution.json", root), "utf8"));
const songs = JSON.parse(readFileSync(new URL("data/songs.json", root), "utf8"));

const live = (g) => (dist.genres[g] ?? []).filter((id) => songs[id] && !songs[id].retired);

function songShares(genre) {
  const ids = live(genre);
  const fixed = dist.songWeights?.[genre] ?? {};
  const pinned = ids.filter((id) => typeof fixed[id] === "number");
  const rest = ids.filter((id) => !pinned.includes(id));
  const out = {};
  if (!rest.length) ids.forEach((id) => (out[id] = 1 / ids.length));
  else {
    const left = 1 - pinned.reduce((a, id) => a + fixed[id] / 100, 0);
    pinned.forEach((id) => (out[id] = fixed[id] / 100));
    rest.forEach((id) => (out[id] = left / rest.length));
  }
  return out;
}

/** Probability of every song for one rule. */
function ruleOdds(rule) {
  const pools = rule.pools
    .map((p) => ({ weight: p.weight, genres: p.genres.filter((g) => live(g).length) }))
    .filter((p) => p.genres.length);
  const total = pools.reduce((a, p) => a + p.weight, 0);
  const odds = {};
  for (const p of pools) {
    for (const g of p.genres) {
      const shares = songShares(g);
      for (const [id, s] of Object.entries(shares)) {
        odds[id] = (odds[id] ?? 0) + (p.weight / total) * (1 / p.genres.length) * s;
      }
    }
  }
  return odds;
}

const pct = (x) => {
  const v = x * 100;
  return `${(v >= 10 ? v.toFixed(1) : v.toFixed(2)).replace(".", ",")} %`;
};
const title = (id) => `${songs[id].title} (\`${id}\`)`;

const all = dist.rules.map((rule) => ({ rule, odds: ruleOdds(rule) }));
const rarest = [];
for (const { rule, odds } of all) for (const [id, p] of Object.entries(odds)) rarest.push({ rule: rule.name, id, p });
rarest.sort((a, b) => a.p - b.p);
// One row per song: its lowest probability and where it happens.
const rarestBySong = new Map();
for (const r of rarest) {
  const e = rarestBySong.get(r.id);
  if (!e) rarestBySong.set(r.id, { ...r, rules: [r.rule] });
  else if (Math.abs(e.p - r.p) < 1e-9) e.rules.push(r.rule);
}

const L = [];
L.push("<!-- GENERADO por scripts/odds.mjs desde data/distribution.json. No lo edites a mano. / GENERATED, do not edit. -->", "");
L.push("# Probabilidades de la música / Music odds", "");
L.push("## Cómo se elige la canción", "");
L.push("1. **País.** Se detecta así, en este orden: (1) el país del perfil público de Steam; (2) si no hay, el país del perfil en OpenDota; (3) si tampoco, la zona horaria del navegador (por ejemplo `America/Lima` -> PE, cualquier `Europe/...` -> Europa). Si no se puede saber, aplica la regla \"Resto del mundo\".");
L.push("2. **Pool.** Cada país tiene una regla con uno o dos *pools* con un peso (por ejemplo 45 % música global, 55 % música regional).");
L.push("3. **Género.** Dentro del pool, todos los géneros pesan igual.");
L.push("4. **Canción.** Dentro del género, todas las canciones pesan igual, salvo las que tienen un porcentaje fijo (`songWeights`). Un género sin canciones se salta y su parte pasa a los demás del pool.");
L.push("5. **Misma pareja + mismo año = misma canción.** La elección es determinista: no cambia al recargar ni al abrir el link otra vez.");
L.push("");
L.push("Fórmula: `P(canción) = peso del pool / suma de pesos × 1 / géneros del pool × parte de la canción en su género`.", "");
L.push("*English:* the country is detected from the public Steam profile, then OpenDota, then the browser time zone. A pool is picked by weight, then a genre (equal inside the pool), then a song (equal inside the genre unless pinned). The same pair + year always gets the same song.", "");

L.push("## Géneros y canciones", "");
L.push("| Género | Canciones |", "|---|---|");
for (const g of Object.keys(dist.genres)) {
  const ids = live(g);
  L.push(`| \`${g}\` | ${ids.length ? ids.map(title).join("<br>") : "(vacío)"} |`);
}
L.push("");
const pinnedLines = Object.entries(dist.songWeights ?? {}).filter(([k]) => !k.startsWith("_"))
  .flatMap(([g, m]) => Object.entries(m).map(([id, w]) => `- ${title(id)}: ${w} % fijo dentro de \`${g}\``));
if (pinnedLines.length) L.push("Porcentajes fijos:", "", ...pinnedLines, "");

L.push("## Los más raros", "");
L.push("Las 7 canciones que más difícil es que te toquen (su peor caso):", "");
L.push("| Probabilidad | Canción | Regla |", "|---|---|---|");
for (const r of [...rarestBySong.values()].slice(0, 7)) L.push(`| **${pct(r.p)}** | ${title(r.id)} | ${r.rules.length > 3 ? `${r.rules.length} reglas (todas las que tienen el pool global)` : r.rules.join("; ")} |`);
L.push("");

L.push("## Por país", "");
L.push(`> En las reglas, \`EU\` significa cualquier país de Europa (UE y no UE: ${"AT, DE, ES, FR, GB, NO, UA..."}). \`*\` es todo lo demás.`, "");
for (const { rule, odds } of all) {
  const countries = rule.countries.join(", ");
  L.push(`### ${rule.name}`, "", `Países: \`${countries}\``, "");
  L.push("Pools: " + rule.pools.map((p) => `${p.weight} % -> ${p.genres.map((g) => `\`${g}\``).join(" / ")}`).join("; "), "");
  L.push("| Canción | Probabilidad |", "|---|---|");
  const rows = Object.entries(odds).sort((a, b) => b[1] - a[1]);
  const min = rows[rows.length - 1][1];
  for (const [id, p] of rows) L.push(`| ${title(id)} | ${p === min && rows.length > 1 && p < 0.02 ? "🔥 " : ""}${pct(p)} |`);
  const sum = rows.reduce((a, [, p]) => a + p, 0);
  L.push(`| *Suma* | *${pct(sum)}* |`, "");
}
writeFileSync(new URL("docs/ODDS.md", root), L.join("\n"));
console.log("docs/ODDS.md written");
