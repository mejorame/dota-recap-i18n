# ru-RU culture guide (Russian, Russia)

> **What:** culture guide for localizing Dota Recap into Russian for Russia. The `ru` texts are **AI-localized from es-PE and need native eyes**.
> **Next:** native validation (the ten test lines in [section 9](#9-test-lines-for-native-review)), then collect feedback for the 2027 season below.

Read this **before editing** `texts/ru/`. Pack source in the private app: `app/public/jokes/ru/` (`banned.js`, `tokens.js`). Other Russian-speaking regions (Ukraine, Kazakhstan, Belarus...) should be separate folders; this guide is for **Russia**.

## 1. Audience and tone

Adults aged **24 to 35** in Russia who play on RU/EU servers, watch streams and read Telegram. What lands:

| Works | Example |
|---|---|
| Dry understatement and deadpan | «Ну и ладно. Следующая.» |
| Self-irony about tilt, "one more game and bed", Roshan, leavers | «Последняя — и спать». Враньё.» |
| Adult-life anchors every Russian knows | права и автошкола («с третьего раза»), ипотека, планёрка, созвон, «завтра на работу», ИП, сессия/пересдача, электричка, Дед Мороз, оливье, «Ирония судьбы», плацкарт до Сочи, мама звонит |
| Set idioms turned on Dota | «рыльце в пуху», «чья бы корова мычала», «защищать диплом / защищать Древнего» |
| Real community speech | катка, слив, затащить, тильт, фид, лив, ливер, пати, керри, мид, саппорт, пик, мейн, респаун, лейт, лоу прио |
| Short punchline, one idea, last word is the joke | the same two-second rule as everywhere |

Cringe / avoid:
- Literal translations of es-PE puns (cachudo, causa, mi king, brevete jokes): they are Peruvian.
- Overusing «бро», «кринж», «рофл», «лол», «имба»: it reads like an adult trying to talk like a teenager. «бро» appears in only 3 places.
- Pathos and slogans («Ты не один!»): Russian humour punctures pathos.
- Exclamation marks and emoji (only one thank-you line keeps one). **None on the landing.**
- Declining nicknames: `{F}`, `{X}`, `{Y}`, `{M}` stay as typed (after a colon, a dash or a preposition; nicknames are usually Latin).

**Register:** **ты** everywhere (jokes, UI, landing); duo = **«вы»** (plural: `вы играли`, no gender), solo = **«ты»**. Never mixed in one line. The landing is *serious*, not formal: no slang, no jokes, no exclamations, no emoji, but still «ты», so the first screen and the app do not flip between «Ваш» and «Твой». (If the owner wants «вы» on the landing only, the swap is 3 taglines, 3 leads and one button text.)

## 2. Hard lines (all languages, plus Russia specifics)

- **No мат**, not even masked («бл*», «нах…»). No «рак», «задрот», «дебил», «нуб» as insults, no gendered insults.
- **No politics, war, government, regions, national stereotypes, religion.** This removed: pensions / ПФР (the 2018 reform), flights to Moscow or Sochi as a joke about airports, ruble jokes («сильнее рубля» became «сильнее крипты»), sanctions, VPN, Meta products (Instagram / Facebook) and TikTok (unavailable or blocked: say «лента» / «Телеграм» / «короткие видео»).
- No real people or companies as the target of a punchline. «Габен» appears twice as the Russian Dota meme, affectionately («Подозрительно, Габен. Очень подозрительно.»); keep or cut is an open question for native reviewers.
- Landing and share texts: serious, a notice not an invitation. They never reveal the reel (no «смерти», «тильт», «измены»).
- The chat words in the recap (`{TOXIC}`, `{SHARED}`) come from the player's own chat and might be мат; the app filters Russian profanity out of that ranking, but never write a joke that depends on it.
- Donations are hidden for ru in the app (cards issued in Russia generally cannot pay foreign services). Not a text problem; do not write texts that push people to donate.

## 3. Grammar rules (gender, counts, months)

- Russian past tense is gendered, so lines about the player use **present tense, infinitives or nouns** («Заходов в лоу прио: 3», «Ты играешь не хуже»). Duo lines may use the plural past («Слили 5 подряд»).
- The friend `{F}` is never the subject of a past verb: present tense («{F} меняет тебя на {X}», «{F} гуляет налево») or nouns.
- **Counts next to nouns** always come from the `{*_pl}` helpers (3 plural forms) or the structure «Слово: {n}» («Заходов в лоу прио: {lp_stints}»). Words are chosen so one form fits nominative and accusative: «матч» (not «катка»: 1 катка / 1 каткУ).
- **Months** (`{break_month}`) are lower-case nominative: they never start a sentence. `{peak_month}` is capitalized: «Июнь — пик Доты». Dates are genitive («с 18 сентября по 2 октября»).
- Tokens are nominative and sentences are written so none has to be declined.
- Protected terms stay Latin: **MMR**, **BKB**, **Turbo** (not «ММР», «БКБ», «турбо»); in running text write **рекап** (Cyrillic), and **Dota Recap** only as the brand.

## 4. Dota vocabulary in Russian usage

| English / es-PE | Russian players | Use in copy |
|---|---|---|
| match / game | «катка» (slang), «матч» (neutral) | «матч» next to numbers; «катка/катки» in running text |
| low priority | «лоу прио» (also «лоупрайор»); the client says «Низкий приоритет» | **«лоу прио»** everywhere; Latin forms and «низкий приоритет» are **banned** |
| prison image | «срок», «заход», «отсидка», «прописка» | kicker «Судимости»; «тюрьма Доты» banned |
| grey screen | «ждёт респауна», «мёртвый», «в таверне» | «серый экран» **banned** |
| leaver | «ливер», «ливнуть», «лив» | yes |
| feed | «фид», «фидить», «фидер» | yes |
| tilt | «тильт», «тильтовать» | yes |
| win / lose | «затащить», «слить», «слив» | yes |
| carry / mid / support / pos 5 | «керри», «мид», «саппорт», «пятёрка» | yes |
| party | «пати», «стак» | yes |
| pick / main | «пик», «мейн», «ван-трик» | yes |
| late game | «лейт» | «Профессор лейта» |
| ranked / normal | «ранкед», «обычка» | yes |
| medals | Рекрут (Herald), Страж, Рыцарь, Герой, Легенда, Властелин, Божество, Титан | `MEDALS` |
| Roshan / Aegis / Ancient | «Рош», «Аегис», «Древний» | «защищать Древнего» (diploma pun) |
| "Expose Public Match Data" | the client label varies between sources | **described, not quoted**: «в настройках Dota 2 открыты публичные данные матчей»; path «Настройки -> Сообщество -> публичные данные матчей» |
| Find match | «Найти матч» | quoted button name in a few jokes (native check) |
| GG WP | «ГГ», «ГГВП», «ФФ», «Го» | `GG WP` stays; outro «ГО?» |

**Banned in this pack** (`banned.js`; matched ignoring case, accents, hyphens, and folding «й»->«и», «ё»->«е»): `серый экран`, `серого экрана`, `сером экране`, `grey screen`, `low priority`, `low prio`, `lowprio`, `лоу приорити`, `низкий приоритет`, `dota jail`, `тюрьма доты` (+ cases), `среднее лобби`, `ранг лобби`, `instagram`/`инстаграм`, `facebook`/`фейсбук`, `tiktok`/`тикток`.

## 5. Local reference tokens

| Token | es-PE | ru-RU | Why |
|---|---|---|---|
| `{work}` | chamba | **работа** | always nominative («Завтра {work}») |
| `{pension}` | la AFP | **ипотека** | the same adult pain without politics: «Даже ипотека столько не отнимает.» |
| `{license}` | brevete | **права** | «хватило бы на права. Даже если сдавать с третьего раза» |
| `{local_flight}` | Cusco | **Питер** | flights are counted at 90 kg CO2 each: Moscow-St Petersburg is ~90 kg, so the number stays true (Sochi would be ~190 kg and a joke about airports) |
| `{charity}` | la Teletón | **Дед Мороз** | no national telethon; real foundations must not be a punchline |
| `{friend_slang}` | causa | **бро** | at most 3 uses |

Other local anchors: «До СБП, до всего» (era marker, instead of Yape); marathon of «Во все тяжкие» (49 h); a train ride in плацкарт to Sochi (26 h; a train, not a plane); «Ирония судьбы» с оливье (3.5 h); «Ван-Пис»; the 208 h unit is «прохождение «Ведьмака 3» на 100 %» (no World Cup). Career units keep the **same hours as es-PE**.

## 6. Numbers, dates and units

| Thing | Rule |
|---|---|
| Thousands | no-break space `U+00A0` (`2 400`) |
| Decimal | comma: `2,4 часа` |
| Percent | `53 %` with a **no-break space** before `%` |
| Minus | true minus `−` (`U+2212`) |
| Time | 24 h: `21:00`, `03:00` |
| Date | `18 сентября` (genitive) |
| Quotes | «ёлочки» for names of things and quoted speech, never "..." |
| Dash | em dash with spaces ` — `; ASCII ` -> ` only inside setting paths |
| Plural | one / few / many: 1 матч, 2 матча, 5 матчей, 21 матч, 11 матчей, 2,4 часа; 0 = many |
| Never | `2026 г.` |

## 7. Length notes

**Russian runs 20-30 % longer than es-PE.** Keep kickers and titles under ~1.2x their es-PE length and jokes under ~1.35x; the app's check warns above that. Watch these spots on a real render: the unit line under the big number (`поражений подряд`, 2x its es-PE text), the 26 h comparison title, the "faced each other" kicker, stamp words (ПОБЕДА / ПОБЕДЫ / ПОБЕД, 11 letters), dialog buttons.

## 8. Examples (es-PE original -> ru-RU re-creation)

| es-PE | Why it fails in Russian | ru-RU |
|---|---|---|
| `¿{unique_heroes_pl}? Papiiitoo...` | local catch-phrase | «Это не пул, это моногамия.» / «Узкий пул — широкая душа.» |
| cachudo / cuernos / infieltrónomo | gendered, Peruvian street slang | «Изменометр», «гуляет налево», «рыльце в пуху» |
| mi king, causa | Peruvian friend terms | «легенда» (gender-neutral), «бро» (3 uses) |
| jalar, cartulina para mañana, brevete | Peruvian school system | «сессия», «пересдача», «защищать диплом / защищать Древнего», «права с третьего раза» |
| `Ni {charity}` | real charity | «Даже Дед Мороз так не раздаёт.» |
| scrolling TikTok / Instagram while dead | unavailable in Russia | «залипнуть в Телеграме», «перекур с телефоном», «мама позвонила и спросила, когда уже нормальная работа» |
| "El amor en los tiempos del Dota" | pun works only with the novel title | «Любовь во время Доты» (the Russian title is «Любовь во время холеры») |
| Lord of the Rings reference | not universal | no film reference |

## 9. Test lines for native review

Ask: *Над какой смеялся(-ась)? Какую не отправил(а) бы другу? Что звучит как перевод?*

1. «Пик в 23:00. Завтра работа, но это проблема завтрашнего тебя.»
2. «-120 MMR. Даже ипотека столько не отнимает.»
3. «Часов: 2 400. Хватило бы на права. Даже если сдавать с третьего раза.»
4. «Вместо диплома ты защищаешь Древнего.»
5. «Лет в Доте: 12. Дольше многих браков.»
6. «Первый матч — в 2013. До СБП, до всего.»
7. «Пик в 14:00. Созвон? Какой созвон? Я в катке.»
8. «Кроме тебя, у {F} за год никого. Эксклюзив.»
9. «36 часов в мёртвом виде. Хватило бы, чтобы мама позвонила и спросила, когда уже нормальная работа.»
10. «Худшая серия: 2. Вот что такое душевный покой.»

Open doubts for reviewers: «лоу прио» vs «лоупрайор»; «Найти матч»; «Габен»; «Дед Мороз» as `{charity}`; «Святой саппорт» / «Покровитель пятой позиции»; «бомбит» / «на чиле»; «дотерский»; the exact client label of the public-match-data setting.

## 10. Landing leads (free space)

The serious first lead: «Твой 2026 в Доте,\nматч за матчем.» Current others (`landing.json`): «Как же жарко.», «Кто-то пробует все сорта картошки.», «Я вчера не ужинал.», «Я до сих пор не играл в GTA VI.», «У меня 3% зарядки.»

Ideas (deadpan, harmless, random; no мат, no politics, no war or region topics, no exclamation marks): электричка и расписание, «опять обещали дождь», лифт, который «скоро починят», оливье в январе, шаурма на районе, чат домохозяйки в 11 вечера, «мама пишет: поел?», шапка, которую так и не нашёл, «до зарплаты ещё жить». A `~` note defuses anything that could read as mean («~шутка»). Max 2 lines + 1 note, about 70 characters per line (Russian runs long: aim for 55). The owner reviews every lead.

## Feedback for next season

Collected from native reviewers; the owner reads it before the 2027 season. Add your entry as a PR that touches only this language.

```md
### <date> - <GitHub user or "anonymous">
- **Didn't land:** <text id or quote> - why
- **References that aged / that few people get:** <quote> - why
- **Ideas (new angles, leads, vocabulary):** ...
```

*(no entries yet)*
