# texts/

Los textos actuales de Dota Recap, exportados como JSON. / The current Dota Recap texts, as JSON.

## es-PE (punto de partida)

| Archivo | Qué tiene |
|---|---|
| `ui.json` | Textos de la web: botones, avisos, preguntas frecuentes |
| `reel.json` | Etiquetas del reel: kickers, títulos, nombres de meses y medallas, palabras ("partida/partidas"), comparaciones, tokens de dialecto |
| `jokes.json` | Los chistes (la línea de abajo de cada slide) |
| `jokes.meta.json` | Para cada chiste: en qué parte del slide va, para dúo o solo, tono, puntaje de gracia y la condición que lo dispara. **Solo lectura**, es contexto |
| `outro.json` | Las frases de despedida de la tarjeta final |

Se generan con `node scripts/export-pack.mjs <idioma> <ruta de la app>` (por ejemplo `es-PE`, `en`, `ru`); la app es privada, así que esto lo corre el equipo.

## Idiomas

| Carpeta | Estado |
|---|---|
| `es-PE/` | punto de partida (referencia) |
| `en/` | borrador adaptado, **sin revisión nativa** (ver issue "Revisión nativa: inglés") |
| `ru/` | borrador adaptado, **sin revisión nativa** (ver issue "Revisión nativa: ruso"); aún sin `ui.json` |

## Formato

Cada archivo es un JSON plano: `"clave": "texto"`.

```json
{
  "joke.wl.wl_60.sub.duo":  "...",
  "joke.wl.wl_60.sub.solo": "..."
}
```

- La clave es `grupo.familia.variante.campo`, y termina en `.duo` o `.solo` cuando hay dos versiones
  ("ustedes" y "tú"). **No cambies las claves.** Si falta un `.solo` en tu idioma, copia el duo y adáptalo.
- `{llaves}` son datos que la app rellena (`{F}` = el amigo, `{M}` = tú, `{hours_fmt}`, `{X}`...).
  **Déjalas tal cual**, puedes moverlas dentro de la frase. Si una llave no está en el texto, esa información no se muestra.
- Para añadir un idioma: copia la carpeta `es-PE/` a `texts/<idioma>/` (por ejemplo `es-CL`, `pt-BR`, `en`) y edita los valores.

Los términos de [`GLOSSARY.md`](../GLOSSARY.md) (mejora.me, Valve, MMR..., `{org}`, `{site}`) **no se traducen**.

## Adapta, no traduzcas literal

Los chistes son de un país y de una época. Un buen texto traducido **suena a que lo dijo alguien de ahí**:

- Cambia las referencias locales por las tuyas (comida, trabajo, jubilación, vuelos, selección...).
- Usa tu jerga y tus formas (voseo en es-AR, "pega" en es-CL, "chamba" en es-PE/es-MX).
- Si un chiste no funciona en tu país, **proponlo cambiado o márcalo** en el issue; es mejor un chiste distinto que uno mal traducido.
- Mantén el tono: informal, adultos de 24 a 35, sin insultos, política ni estereotipos de países. La jerga de Dota es bienvenida.
- Cuida que quepa en una pantalla de celular: frases cortas.

*English:* flat JSON, keys are stable (`group.family.variant.field[.duo|.solo]`), `{placeholders}` must stay. Adapt the jokes to your country rather than translating word for word.
