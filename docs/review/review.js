// Text review app: static, no build. Data: data/jokes/<lang>.json (see scripts/export-from-app.mjs).
// State lives in localStorage; "Enviar revisión" opens a prefilled GitHub issue (form: revision-chistes.yml).
(() => {
  "use strict";
  const REPO = "mejorame/dota-recap-i18n";
  const LANGS = ["es-PE", "en", "ru"];
  const URL_LIMIT = 7000; // GitHub cuts long URLs at ~8 KB

  const T = {
    es: {
      title: "Revisión de textos",
      intro: `<p><b>Revisa los chistes de Dota Recap en tu idioma.</b> Solo clics: por cada variante elige <b>👍 va</b>, <b>descartar</b> o <b>arreglar</b> (escribes tu propuesta).</p>
        <p>Los chistes se <b>adaptan a tu cultura</b>, no se traducen. Informal, adultos de 24 a 35, sin insultos ni política ni estereotipos.
        Lo que no marques se queda como está. <b>DÚO</b> = "ustedes", <b>SOLO</b> = "tú". Los <mark>resaltados</mark> son datos que pone la app (valores de ejemplo). Lo marcado con 🔒 no se traduce.</p>
        <p>Tu avance se guarda en este navegador. Al terminar, pulsa <b>Enviar revisión</b>: se abre un issue público de GitHub (CC BY 4.0). No pongas datos personales.</p>`,
      pending: "Solo pendientes", locked: "no se traduce", tokens: "Mostrar {datos} sin rellenar",
      ok: "👍 va", drop: "descartar", fix: "arreglar", fixPh: "Tu propuesta (mantén los {datos} entre llaves)",
      prog: (d, n) => `${d} de ${n} variantes revisadas`, slotCount: (d, n) => `${d}/${n}`,
      both: "AMBOS", duo: "DÚO", solo: "SOLO", cond: "Cuándo sale", slotLbl: "Chiste",
      sendTitle: "Enviar revisión",
      sendHelp: "Se abre un issue de GitHub ya llenado con tu revisión (necesitas una cuenta gratis). Si es muy larga, la copiamos al portapapeles para que la pegues.",
      submit: "Enviar revisión", download: "Descargar JSON", reset: "Borrar mi revisión",
      empty: "Aún no marcaste nada.", confirmReset: "¿Borrar toda tu revisión de este idioma?",
      sentFull: "Abriendo GitHub… revisa el issue y pulsa «Submit new issue».",
      sentJson: "Abriendo GitHub… (el resumen era largo: va solo el JSON compacto).",
      sentClip: "La revisión es larga: la copiamos al portapapeles. En GitHub pégala en el campo «JSON» (Ctrl/Cmd+V) y envía el issue.",
      clipFail: "No pudimos copiar solo. Usa «Descargar JSON» y pega el contenido en el issue.",
      foot: `Fan-made, sin afiliación con Valve. Textos bajo <a href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</a> · <a href="https://github.com/${REPO}">repo</a>`,
      loadFail: "No se pudieron cargar los chistes de este idioma. Abre esta página desde un servidor (por ejemplo `python3 -m http.server` en la raíz del repo).",
      slides: { intro: "Portada", private: "Historial privado", zero: "Cero partidas juntos", "zero-outro": "Cierre sin partidas", games: "Partidas juntos", time: "Tiempo juntos", infidelity: "Test de infidelidad", youToo: "Tampoco eres un santo", words: "Palabra del año", compare: "O dicho de otra forma", partner: "Pareja por noche", career: "Carrera universitaria", gym: "Gym", wl: "Marcador (victorias)", modes: "Modos de juego", lowprio: "Cárcel (low priority)", mmr: "MMR en ranked", streaks: "Rachas", late_night_tilt: "Tilt de madrugada", combo: "Combo de héroes", goto: "Héroe favorito", heroes: "Héroes", deaths: "Muertes juntas", schedule: "Cuándo jugaron", break: "Donde todo se fue al carajo", gap: "La gran pausa", longest: "Partida más larga", faced: "Cuando se enfrentaron", rank: "Camino de rango", account_age: "Edad de cuenta", lifetime_hours: "Horas de toda la vida", stuck_veteran: "Veterano estancado", satire_gta: "Sátira: GTA VI", satire_ai_bkb: "Sátira: IA", satire_climate: "Sátira: huella de carbono", satire_therapy: "Sátira: terapia", outro: "Cierre «GG WP»", ui_closing: "Tarjeta final", ui_archetypes: "Arquetipos", ui_stamps: "Sellos", ui_loading: "Intro y carga", ui_labels: "Títulos y etiquetas de slides", ui_engine: "Textos sueltos del reel", ui_units: "Unidades y palabras", ui_landing: "Landing", ui_interface: "Interfaz", ui_faq: "Preguntas frecuentes", ui_notices: "Avisos, feedback y nube", ui_donations: "Gracias y donaciones", ui_privacy: "Privacidad" },
    },
    en: {
      title: "Text review",
      intro: `<p><b>Review the Dota Recap jokes in your language.</b> Clicks only: for each variant pick <b>👍 keep</b>, <b>discard</b> or <b>fix</b> (you write your proposal).</p>
        <p>Jokes are <b>adapted to your culture</b>, not translated. Informal, adults aged 24-35, no slurs, politics or national stereotypes.
        Anything you don't mark stays as it is. <b>DUO</b> = "you all", <b>SOLO</b> = "you". <mark>Highlighted</mark> parts are filled in by the app (example values). 🔒 parts are never translated.</p>
        <p>Your progress is saved in this browser. When done, press <b>Send review</b>: a public GitHub issue opens (CC BY 4.0). Don't include personal data.</p>`,
      pending: "Only pending", locked: "not translated", tokens: "Show raw {placeholders}",
      ok: "👍 keep", drop: "discard", fix: "fix", fixPh: "Your proposal (keep the {placeholders} in braces)",
      prog: (d, n) => `${d} of ${n} variants reviewed`, slotCount: (d, n) => `${d}/${n}`,
      both: "BOTH", duo: "DUO", solo: "SOLO", cond: "When it shows", slotLbl: "Joke",
      sendTitle: "Send review",
      sendHelp: "A GitHub issue opens pre-filled with your review (free account needed). If it is too long we copy it to your clipboard for you to paste.",
      submit: "Send review", download: "Download JSON", reset: "Clear my review",
      empty: "You haven't marked anything yet.", confirmReset: "Clear your whole review for this language?",
      sentFull: "Opening GitHub… check the issue and press “Submit new issue”.",
      sentJson: "Opening GitHub… (the summary was long: only the compact JSON is included).",
      sentClip: "The review is long: we copied it to your clipboard. On GitHub paste it into the “JSON” field (Ctrl/Cmd+V) and submit.",
      clipFail: "Couldn't copy automatically. Use “Download JSON” and paste its content into the issue.",
      foot: `Fan-made, not affiliated with Valve. Texts under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · <a href="https://github.com/${REPO}">repo</a>`,
      loadFail: "Couldn't load the jokes for this language. Open this page from a server (e.g. `python3 -m http.server` in the repo root).",
      slides: null,
    },
  };
  T.en.slides = {
    intro: "Cover", private: "Private history", zero: "Zero games together", "zero-outro": "Closing without games", games: "Games together", time: "Time together", infidelity: "Infidelity test", youToo: "You're no saint either", words: "Word of the year", compare: "In other words", partner: "Couple per night", career: "University degree", gym: "Gym", wl: "Scoreboard (wins)", modes: "Game modes", lowprio: "Jail (low priority)", mmr: "Ranked MMR", streaks: "Streaks", late_night_tilt: "Late-night tilt", combo: "Hero combo", goto: "Favorite hero", heroes: "Heroes", deaths: "Deaths together", schedule: "When you played", break: "Where it all went wrong", gap: "The big break", longest: "Longest game", faced: "When you faced each other", rank: "Rank climb", account_age: "Account age", lifetime_hours: "Lifetime hours", stuck_veteran: "Stuck veteran", satire_gta: "Satire: GTA VI", satire_ai_bkb: "Satire: AI", satire_climate: "Satire: carbon footprint", satire_therapy: "Satire: therapy", outro: "“GG WP” closing", ui_closing: "Closing card", ui_archetypes: "Archetypes", ui_stamps: "Stamps", ui_loading: "Intro and loading", ui_labels: "Slide titles and labels", ui_engine: "Other reel texts", ui_units: "Units and words", ui_landing: "Landing", ui_interface: "Interface", ui_faq: "FAQ", ui_notices: "Notices, feedback and cloud", ui_donations: "Thanks and donations", ui_privacy: "Privacy",
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const q = new URLSearchParams(location.search);
  let ui = localStorage.getItem("jr:ui") || (/^es/i.test(navigator.language) ? "es" : "en");
  if (q.get("ui") === "es" || q.get("ui") === "en") ui = q.get("ui");
  let lang = LANGS.includes(q.get("lang")) ? q.get("lang") : localStorage.getItem("jr:lang");
  if (!LANGS.includes(lang)) lang = LANGS[0];
  let file = null; // { placeholders, data }
  let rendered = false;
  let state = {}; // "<slot>.<letter>" -> { s: "ok"|"drop"|"fix", t?: string }
  const t = () => T[ui];

  const keyOf = (slot, v) => `${slot.id}.${v.letter}`;
  const stateKey = () => `jr:state:${lang}`;
  const save = () => localStorage.setItem(stateKey(), JSON.stringify(state));

  async function load() {
    const rel = `data/jokes/${lang}.json`;
    const candidates = [`../../${rel}`, rel, `https://raw.githubusercontent.com/${REPO}/main/${rel}`];
    for (const url of candidates) {
      try {
        const r = await fetch(url, { cache: "no-cache" });
        if (r.ok) return await r.json();
      } catch { /* try next */ }
    }
    return null;
  }

  /** Splits a text into plain parts, {placeholders} and protected terms (data file: `protected`, GLOSSARY.md). */
  function marked(text, placeholder) {
    const { placeholders = {}, terms = [] } = file.protected ?? {};
    const quote = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const names = terms.length ? `|(?<![\\p{L}\\p{N}_])(?:${terms.map(quote).join("|")})(?![\\p{L}\\p{N}_])` : "";
    return String(text).split(new RegExp(`(\\{\\w+\\}${names})`, "u")).map((part, n) => {
      if (!(n % 2)) return esc(part);
      const k = /^\{(\w+)\}$/.exec(part)?.[1];
      if (k && !(k in placeholders)) return placeholder(k);
      const shown = k && !$("showTokens").checked ? placeholders[k] : part;
      return `<span class="lock" title="${esc(t().locked)}${k ? ` (${esc(part)})` : ""}" contenteditable="false">🔒 ${esc(shown)}</span>`;
    }).join("");
  }
  const fill = (text, ph) => marked(text, (k) => `<mark title="{${k}}">${esc(ph[k] ?? k)}</mark>`);
  const raw = (text) => marked(text, (k) => `<mark>{${k}}</mark>`);

  function variantEls(slot, v) {
    const st = state[keyOf(slot, v)];
    const tokens = $("showTokens").checked;
    const lines = Object.entries(v.text).map(([m, txt]) => {
      const label = slot.mode === "both" && m === "both" ? "" : `<span class="m">${t()[m] ?? m}</span>`;
      return `<div class="line">${label}<span class="vt">${tokens ? raw(txt) : fill(txt, file.placeholders)}</span></div>`;
    }).join("");
    const btn = (a) => `<button type="button" data-a="${a}" class="${st?.s === a ? "on" : ""}">${t()[a]}</button>`;
    const ta = st?.s === "fix" ? `<textarea data-t="1" placeholder="${esc(t().fixPh)}">${esc(st.t ?? "")}</textarea>` : "";
    return `<div class="variant" data-s="${st?.s ?? ""}" data-k="${esc(keyOf(slot, v))}"><div class="vrow"><span class="vl">${v.letter}</span><div class="vtxt">${lines}</div></div><div class="acts">${btn("ok")}${btn("drop")}${btn("fix")}</div>${ta}</div>`;
  }

  function totals() {
    let n = 0, d = 0;
    for (const s of file.data) for (const v of s.variants) { n++; if (state[keyOf(s, v)]) d++; }
    return { n, d };
  }
  function updateProgress() {
    const { n, d } = totals();
    $("fill").style.width = n ? `${(d / n) * 100}%` : "0";
    $("progText").textContent = t().prog(d, n);
    document.querySelectorAll("details.slide").forEach((el) => {
      const slots = file.data.filter((s) => s.slide === el.dataset.slide);
      let a = 0, b = 0;
      for (const s of slots) for (const v of s.variants) { b++; if (state[keyOf(s, v)]) a++; }
      el.querySelector(".scount").textContent = t().slotCount(a, b);
    });
  }

  function render() {
    document.documentElement.lang = ui;
    document.title = `${t().title} · Dota Recap`;
    $("title").textContent = t().title;
    $("intro").innerHTML = t().intro;
    $("lblPending").textContent = t().pending;
    $("lblTokens").textContent = t().tokens;
    $("sendTitle").textContent = t().sendTitle;
    $("sendHelp").textContent = t().sendHelp;
    $("submit").textContent = t().submit;
    $("download").textContent = t().download;
    $("reset").textContent = t().reset;
    $("foot").innerHTML = t().foot;
    $("uiLang").textContent = ui === "es" ? "EN" : "ES";
    if (!file) { $("slides").innerHTML = `<p class="msg">${esc(t().loadFail)}</p>`; $("progText").textContent = ""; return; }
    const open = new Set([...document.querySelectorAll("details.slide[open]")].map((e) => e.dataset.slide));
    if (!rendered) { rendered = true; open.add(file.data[0]?.slide); if (q.get("open")) file.data.slice(0, +q.get("open") || 1).forEach((s) => open.add(s.slide)); }
    const only = $("onlyPending").checked;
    const bySlide = new Map();
    for (const s of file.data) (bySlide.get(s.slide) ?? bySlide.set(s.slide, []).get(s.slide)).push(s);
    let html = "";
    for (const [slide, slots] of bySlide) {
      const body = slots.map((s) => {
        const vs = s.variants.filter((v) => !only || !state[keyOf(s, v)]);
        if (!vs.length) return "";
        const types = s.slideTypes?.length ? ` · ${esc(s.slideTypes.join("/"))}` : "";
        return `<div class="slot"><div class="tags"><span class="tag ${s.mode}">${t()[s.mode]}</span><span class="sid">${esc(s.id)}${types}</span></div>
          <div class="cond"><b>${t().cond}:</b> ${esc(s.condition?.[ui] ?? s.condition?.es ?? "")}</div>${vs.map((v) => variantEls(s, v)).join("")}</div>`;
      }).join("");
      if (!body) continue;
      html += `<details class="slide" data-slide="${esc(slide)}" ${open.has(slide) ? "open" : ""}><summary><span class="sname">${esc(t().slides[slide] ?? slide)}</span><span class="scount"></span></summary>${body}</details>`;
    }
    $("slides").innerHTML = html;
    updateProgress();
  }

  // ---- export ----
  const textOf = (slot, v) => Object.values(v.text)[0] ?? "";
  function compact() {
    const out = { v: 1, lang, ok: [], drop: [], fix: {} };
    for (const s of file.data) for (const v of s.variants) {
      const st = state[keyOf(s, v)];
      if (!st) continue;
      const k = keyOf(s, v);
      if (st.s === "ok") out.ok.push(k);
      else if (st.s === "drop") out.drop.push(k);
      else if (st.s === "fix" && (st.t ?? "").trim()) out.fix[k] = st.t.trim();
    }
    return out;
  }
  const oneLine = (s) => String(s).replace(/\s+/g, " ").trim();
  function markdown(c) {
    const find = (k) => { const [id, letter] = [k.slice(0, k.lastIndexOf(".")), k.slice(k.lastIndexOf(".") + 1)]; const s = file.data.find((x) => x.id === id); return s && { s, v: s.variants.find((x) => x.letter === letter) }; };
    const L = [`**${lang}** · 👍 ${c.ok.length} · descartar ${c.drop.length} · arreglar ${Object.keys(c.fix).length}`, ""];
    if (c.drop.length) { L.push("### Descartar", ...c.drop.map((k) => { const f = find(k); return `- \`${k}\`${f ? `: ${oneLine(textOf(f.s, f.v))}` : ""}`; }), ""); }
    if (Object.keys(c.fix).length) { L.push("### Arreglar", ...Object.entries(c.fix).map(([k, tx]) => { const f = find(k); return `- \`${k}\`${f ? `: ~~${oneLine(textOf(f.s, f.v))}~~` : ""}\n  -> ${oneLine(tx)}`; }), ""); }
    if (c.ok.length) L.push(`### Van (${c.ok.length})`, c.ok.map((k) => `\`${k}\``).join(", "));
    return L.join("\n");
  }
  const msg = (s) => { $("msg").textContent = s; };
  const issueUrl = (fields) => {
    const p = new URLSearchParams({ template: "revision-chistes.yml", title: `[${lang}] Revisión de textos`, labels: "joke-review,text-review", language: lang, ...fields });
    return `https://github.com/${REPO}/issues/new?${p}`;
  };

  async function submit() {
    const c = compact();
    if (!c.ok.length && !c.drop.length && !Object.keys(c.fix).length) return msg(t().empty);
    const json = JSON.stringify(c);
    const md = markdown(c);
    let url = issueUrl({ summary: md, json });
    if (url.length <= URL_LIMIT) { msg(t().sentFull); return window.open(url, "_blank", "noopener"); }
    url = issueUrl({ json });
    if (url.length <= URL_LIMIT) { msg(t().sentJson); return window.open(url, "_blank", "noopener"); }
    try { await navigator.clipboard.writeText(json); msg(t().sentClip); }
    catch { msg(t().clipFail); }
    window.open(issueUrl({ json: ui === "es" ? "PEGA AQUÍ EL JSON (Ctrl/Cmd+V)" : "PASTE THE JSON HERE (Ctrl/Cmd+V)" }), "_blank", "noopener");
  }
  function download() {
    const c = compact();
    const blob = new Blob([JSON.stringify(c, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `joke-review-${lang}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // ---- events ----
  $("slides").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-a]");
    if (!b) return;
    const box = b.closest(".variant");
    const k = box.dataset.k;
    const a = b.dataset.a;
    if (state[k]?.s === a) delete state[k]; else state[k] = { s: a, t: state[k]?.t ?? "" };
    save();
    const scroll = window.scrollY;
    render();
    window.scrollTo(0, scroll);
    if (state[k]?.s === "fix") document.querySelector(`.variant[data-k="${CSS.escape(k)}"] textarea`)?.focus();
  });
  $("slides").addEventListener("input", (e) => {
    if (!e.target.matches("textarea[data-t]")) return;
    const k = e.target.closest(".variant").dataset.k;
    state[k] = { s: "fix", t: e.target.value };
    save();
  });
  $("lang").addEventListener("change", async () => { lang = $("lang").value; localStorage.setItem("jr:lang", lang); await init(); });
  $("uiLang").addEventListener("click", () => { ui = ui === "es" ? "en" : "es"; localStorage.setItem("jr:ui", ui); render(); });
  $("onlyPending").addEventListener("change", render);
  $("showTokens").addEventListener("change", render);
  $("submit").addEventListener("click", submit);
  $("download").addEventListener("click", download);
  $("reset").addEventListener("click", () => { if (confirm(t().confirmReset)) { state = {}; save(); render(); } });

  async function init() {
    $("lang").innerHTML = LANGS.map((l) => `<option ${l === lang ? "selected" : ""}>${l}</option>`).join("");
    try { state = JSON.parse(localStorage.getItem(stateKey()) || "{}"); } catch { state = {}; }
    file = await load();
    msg("");
    render();
  }
  init();
})();
