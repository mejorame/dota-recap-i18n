# Cómo se arma un reel / How a reel is built

Esta página explica **cuándo aparece cada tipo de slide**, en palabras simples. A propósito
**no** copia el texto exacto de los chistes (eso está en [`texts/es-PE/`](../texts/es-PE/)):
sirve para que, al proponer un chiste, sepas en qué situación se va a mostrar.

*English summary:* a reel has a few fixed slides plus 8 slides drawn from a pool. Every pool
slide has a "funny score" (1-3, our honest guess) and a trigger based on the pair's stats. The
draw is seeded by the pair + the year, so the same pair sees the same reel all year. At most 1
account-age slide and 2 satire slides per reel.

## Estructura

1. **Slides fijos** (salen siempre): portada, partidas juntos, tiempo juntos, el test de infidelidad
   (con sus ramas) y la tarjeta final "GG WP" con el resumen.
2. **8 slides sorteados** de un pool. Cada slide candidato solo entra si cumple su condición.
   El sorteo es ponderado por el *funny score* (los de 3 salen más seguido que los de 1).
3. **Semilla = pareja + año.** La misma pareja ve siempre el mismo reel en un año; otra pareja
   (u otro año) sortea distinto.
4. **Topes:** máximo **1** slide de edad de cuenta y **2** de sátira por reel. Si sale "tilt de
   madrugada", no sale también "rachas".
5. Hay dos versiones de cada texto: **dúo** (ustedes) y **solo** (tú). Nunca se mezclan en una línea.
6. Cuando una familia tiene varias variantes (por ejemplo "ganaron mucho" y "perdieron mucho"),
   solo compite la de mayor prioridad entre las que cumplen la condición.

## Slides fijos

| Slide | Cuándo |
|---|---|
| Portada | siempre |
| Historial privado | el amigo no expone sus partidas (solo vemos las compartidas) |
| Cero partidas juntos | no hay ninguna partida compartida; el reel se acorta |
| Partidas juntos | siempre; dúo: cuánto pesa en el año del jugador |
| Tiempo juntos | siempre; se compara con maratones de películas si da para al menos una |
| Test de infidelidad | siempre en dúo: el amigo jugó más partidas con otra persona que contigo (te "puso los cuernos") o no (fiel) |
| "Tampoco eres un santo" | tú jugaste más partidas con otra persona que con este amigo (es independiente del anterior) |
| Cierre "GG WP" | siempre; la frase de despedida se elige por semilla entre 12 |

## Pool sorteado: familias y disparadores

| Familia | Se muestra cuando... |
|---|---|
| Palabra del año (chat) | hay palabras del chat; variantes: tu palabra más tóxica, la del amigo, o la palabra que más dijeron los dos |
| O dicho de otra forma | las horas juntas dan para al menos una "unidad" de comparación (películas, vuelos, torneos...) |
| Pareja por noche | dúo; horas juntas por noche de juego: más de 2 h, o menos |
| Carrera universitaria | horas acumuladas que alcanzan para un título, una carrera técnica, un semestre, o menos de un semestre |
| Gym | las horas, convertidas en sesiones de gym: 300+, 150+, 50+ o menos |
| Marcador | % de victorias; tramos desde "smurfs" (60%+) hasta "mejor jueguen por separado" |
| Modos de juego | modo dominante: ranked casi puro, ranked con algo de turbo, más turbo, más low priority o más normales |
| Cárcel (low priority) | hubo partidas en low priority; una variante si cayeron más de una vez |
| MMR en ranked | hubo partidas ranked; sube, baja o queda en cero |
| Rachas | racha perdedora larga (5+) o rachas suaves |
| Tilt de madrugada | 3+ derrotas seguidas con partidas entre medianoche y 5 a. m. (en la zona horaria del jugador) |
| Combo de héroes | hay un combo característico del dúo; funciona o no según su winrate |
| Héroe favorito | no hay combo claro; se muestra el héroe más jugado |
| Muertes juntas | dúo con datos del amigo; quién murió más |
| Cuándo jugaron | hora pico del día: madrugada, mañana, tarde o noche, y el mes pico |
| Donde todo se fue al carajo | un mes en que las partidas juntas se desploman; si el amigo siguió jugando por su lado, si fue el jugador, o si solo bajó; con final "volvieron" o "nunca volvió" |
| La gran pausa | un periodo de 21+ días sin jugar juntos |
| Partida más larga | la partida más larga juntos; ganada o perdida |
| Cuando se enfrentaron | jugaron en equipos contrarios; empate o alguien presume |
| Camino de rango | dúo: los dos subieron igual o uno más; solo: subió, bajó o igual (por los lobbies que tocaron) |
| Edad de cuenta (máx. 1) | 10+ años jugando, o cuenta creada en 2014 o antes |
| Horas de toda la vida | 2000+ horas acumuladas |
| Veterano estancado | 8+ años de cuenta y rango por debajo de Leyenda |
| Sátira: GTA VI (máx. 2 sátiras) | 100+ horas en el año 2026 |
| Sátira: IA | relleno: siempre puede salir, con prioridad mínima |
| Sátira: huella de carbono | 150+ horas (dúo) o 300+ (solo); versión "vuelos" si la huella da para un vuelo, si no versión "glaciar" |
| Sátira: terapia | menos de 50 % de victorias y 80+ horas |

## Qué hace buen un chiste aquí

- Se tiene que entender solo, en una pantalla, con el número grande al lado.
- Funciona para dúo ("ustedes") y para solo ("tú").
- No necesita saber nada fuera de Dota y de la vida adulta (chamba, sueño, plata, espalda).
- Mira las [reglas de tono en el README](../README.md#reglas-de-tono--tone-rules).

Para proponer uno nuevo: [abre el formulario de chiste](https://github.com/mejorame/dota-recap-i18n/issues/new?template=chiste.yml).
