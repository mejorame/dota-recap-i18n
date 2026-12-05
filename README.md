# Dota Recap: textos, traducciones y feedback

> **What:** repo público de textos, traducciones y feedback de Dota Recap, con una app estática de revisión de textos por idioma ([`docs/review/`](docs/review/)).
> **Next:** probar la app con 1-2 revisores nativos (en y ru), activar GitHub Pages (main / root) y correr el prompt de [`docs/review/README.md`](docs/review/README.md) sobre su primer issue `joke-review`.

**Español** | [English](#english)

## ¿Qué es Dota Recap?

Dota Recap convierte tu año de Dota 2 con tus amigos en un reel corto para compartir: horas
juntos, rachas, madrugadas, quién le puso los cuernos a quién, con chistes y música. Lo hacemos
fans, **sin afiliación con Valve**. Dota 2 es una marca de Valve Corporation. Los datos vienen
de fuentes públicas (OpenDota y la Steam Web API).

La web: <https://dota.recap.here>

## ¿Para qué es este repositorio?

El código de la app es privado. **Este repo es público** y sirve para que cualquiera nos ayude con
lo que no es código:

- **Textos y traducciones**: los textos de la web y del reel ([`texts/`](texts/)).
- **Chistes y textos**: revísalos con clics en la [revisión de textos](docs/review/) (en tu idioma), o propón ideas nuevas y cambios, para tu país ([`docs/slides.md`](docs/slides.md) explica cuándo sale cada slide).
- **Música**: las 23 canciones ([`docs/musica.md`](docs/musica.md)) y las probabilidades por país ([`docs/ODDS.md`](docs/ODDS.md)).
- **Problemas de la web**.

## Cómo dar feedback (sin saber Git)

1. Entra a **[Issues -> New issue](../../issues/new/choose)**.
2. Elige un formulario: **Traducción / texto raro**, **Música**, **Idea de chiste o slide** o **Problema en la web**.
3. Llénalo y envíalo. Necesitas una cuenta gratis de GitHub.

Desde la web, los botones de feedback abren el formulario con los datos ya llenos (el texto, la canción y el segundo del reel).

**No pongas datos personales** (nombre real, correo, Steam ID). Este repo es público, y los links
compartidos de un recap pueden contener apodos.

## Cómo enviar un pull request

Antes de editar, lee [`GLOSSARY.md`](GLOSSARY.md): hay términos y placeholders que no se traducen.

Si sí sabes Git: haz fork, edita los JSON de `texts/<idioma>/` (o copia `texts/es-PE/` a un idioma nuevo), y abre un PR
contra `main`. Un PR por idioma o tema. Lee [`texts/README.md`](texts/README.md) para el formato.

## Dónde viven los textos

La fuente de cada texto son los paquetes de idioma de la app; aquí se exportan a `data/jokes/<idioma>.json` (lo que ves en la
[revisión de textos](docs/review/)). Cada elemento de `data` tiene un campo `slide`:

| Texto | `slide` en `data/jokes/<idioma>.json` |
|---|---|
| Chistes | el nombre de la slide (`games`, `wl`, `modes`...) |
| Frases de cierre | `outro` (ids `outro_NN`) |
| Tarjeta final (veredictos, cierre) | `ui_closing` |
| Arquetipos y sellos | `ui_archetypes`, `ui_stamps` |
| Landing y vista previa del link | `ui_landing` |
| Interfaz (inicio, amigos, reproductor) | `ui_interface` |
| Intro, títulos y textos del reel, unidades | `ui_loading`, `ui_labels`, `ui_engine`, `ui_units` |
| Preguntas frecuentes, avisos, donaciones, privacidad | `ui_faq`, `ui_notices`, `ui_donations`, `ui_privacy` |

El HTML estático de la web **no se traduce**: es solo un respaldo en inglés, idéntico a los paquetes (una prueba lo comprueba),
que se reemplaza al servir la página en tu idioma.

*English:* every text comes from the app's language packs, exported to `data/jokes/<lang>.json` (jokes by slide name; site and
UI texts in the `ui_*` sections above). The static HTML is only a fallback rendered from the packs; don't translate it.

**Términos que no se traducen** (🔒): [`GLOSSARY.md`](GLOSSARY.md).

## Reglas de tono / Tone rules

- Informal, para adultos de **24 a 35**: chamba, sueño, espalda, plata, jefes. No bromas de colegio.
- **Sin insultos discriminatorios, sin política, sin estereotipos de nacionalidades.**
- La jerga de Dota es bienvenida (feedear, tiltearse, BKB, carrear, mid...).
- Adapta a tu país en vez de traducir literal.
- Dúo = "ustedes"; solo = "tú". No los mezcles.

## Para la app (URLs de feedback prefilled)

Los formularios se pueden abrir con campos ya llenos usando la query string. Los nombres de los
parámetros son los `id` de los campos del formulario:

| Formulario | URL base | Parámetros |
|---|---|---|
| Traducción | `https://github.com/mejorame/dota-recap-i18n/issues/new?template=traduccion.yml` | `language` (uno de: `es-PE`, `es-CL`, `es-AR`, `es-MX`, `es-419`, `en`, `pt-BR`, `ru`, `zh-CN`, `other`), `text_id`, `current_text` |
| Música | `...issues/new?template=musica.yml` | `song` (id de la canción), `second` (segundo del reel), `pool` (país/pool, por ejemplo `PE`) |
| Chiste | `...issues/new?template=chiste.yml` | `language`, `trigger` |
| Bug | `...issues/new?template=bug.yml` | `device`, `what` (no pongas el link del recap en el prefill: es público) |

Ejemplo:

```
https://github.com/mejorame/dota-recap-i18n/issues/new?template=musica.yml&song=salsa-dura-b&second=42&pool=PE
```

Reglas: codifica los valores con `encodeURIComponent`; en los dropdowns el valor debe coincidir
**exactamente** con una opción; las URLs largas se cortan (~8 KB), así que no mandes textos enormes.

## Licencia

Los textos y la documentación de este repo están bajo **[Creative Commons Atribución 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es)**. El texto legal completo está en [`LICENSE`](LICENSE).
Al enviar un texto aquí aceptas publicarlo con esa licencia. El código de la app no está incluido y no está bajo esta licencia.
La música no está en este repo; cada canción tiene su propia licencia (ver [`docs/musica.md`](docs/musica.md)).

---

## English

### What is Dota Recap?

Dota Recap turns your year of Dota 2 with your friends into a short shareable reel: hours
together, streaks, late nights, jokes and music. It is **fan-made and not affiliated with Valve**.
Dota 2 is a trademark of Valve Corporation. Data comes from public sources (OpenDota and the Steam Web API).

Site: <https://dota.recap.here>

### What is this repo for?

The app's code is private. **This repo is public** so anyone can help with everything that is not code:
texts and translations ([`texts/`](texts/)), the [Text review](docs/review/) app, joke ideas ([`docs/slides.md`](docs/slides.md)),
music feedback ([`docs/musica.md`](docs/musica.md), [`docs/ODDS.md`](docs/ODDS.md)) and website problems.

### How to give feedback (no Git needed)

Go to **[Issues -> New issue](../../issues/new/choose)**, pick a form (translation, music, joke idea,
website problem), fill it in and submit. A free GitHub account is required. The web app's feedback buttons
open the form pre-filled. **Do not include personal data**: this repo is public, and shared recap links can contain nicknames.

### Pull requests

Fork, edit the JSON files in `texts/<language>/` (or copy `texts/es-PE/` to a new language), and open a PR
against `main`, one language or topic per PR. See [`texts/README.md`](texts/README.md) and the never-translated terms in [`GLOSSARY.md`](GLOSSARY.md).

### Tone rules

Informal, written for adults aged 24-35. No slurs, no politics, no national stereotypes. Dota slang is welcome.
Adapt jokes to your country instead of translating literally.

### Licence

Texts and docs are under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (full legal text in [`LICENSE`](LICENSE)).
By submitting text here you agree to publish it under that licence. The app code is not included and not covered. Music is not in this repo; each song has its own licence (see [`docs/musica.md`](docs/musica.md)).
