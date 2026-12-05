<!-- GENERADO por scripts/odds.mjs desde data/distribution.json. No lo edites a mano. / GENERATED, do not edit. -->

# Probabilidades de la música / Music odds

## Cómo se elige la canción

1. **País.** Se detecta así, en este orden: (1) el país del perfil público de Steam; (2) si no hay, el país del perfil en OpenDota; (3) si tampoco, la zona horaria del navegador (por ejemplo `America/Lima` -> PE, cualquier `Europe/...` -> Europa). Si no se puede saber, aplica la regla "Resto del mundo".
2. **Pool.** Cada país tiene una regla con uno o dos *pools* con un peso (por ejemplo 75 % música global, 25 % música regional).
3. **Género.** Dentro del pool, todos los géneros pesan igual.
4. **Canción.** Dentro del género, todas las canciones pesan igual, salvo las que tienen un porcentaje fijo (`songWeights`). Un género sin canciones se salta y su parte pasa a los demás del pool.
5. **Misma pareja + mismo año = misma canción.** La elección es determinista: no cambia al recargar ni al abrir el link otra vez.

Fórmula: `P(canción) = peso del pool / suma de pesos × 1 / géneros del pool × parte de la canción en su género`.

*English:* the country is detected from the public Steam profile, then OpenDota, then the browser time zone. A pool is picked by weight, then a genre (equal inside the pool), then a song (equal inside the genre unless pinned). The same pair + year always gets the same song.

## Géneros y canciones

| Género | Canciones |
|---|---|
| `global` | Blackmoor Colossus (`lib-blackmoor-colossus`)<br>Epic Boss Battle (`lib-epic-boss-battle`)<br>Fantasy Choir 2 (`lib-fantasy-choir-2`)<br>Dark Choir B (`dark-choir-b`)<br>In the Hall of the Mountain King (`lib-mountain-king-end-a`)<br>Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`)<br>Mozart - Dies Irae (`lib-mozart-dies-irae`) |
| `salsa` | Salsa dura B (`salsa-dura-b`)<br>Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`)<br>Salsa orquestal (`salsa-orquestal`) |
| `merengue` | Merengue A (`pro-merengue-a`) |
| `cumbia-peruana` | Cumbia peruana B (`cumbia-peruana-b`) |
| `cumbia-villera` | Cumbia villera B (`cumbia-villera-b`) |
| `reggaeton-cl` | Reggaeton chileno A (`cl-reggaeton-a`)<br>Reggaeton G (`reggaeton-g`) |
| `mexico` | Mexico C (`mx-c`) |
| `brasil` | Pagode C (`brasil-pro-pagode-c`) |
| `hardbass` | Hardbass A (`v2-hardbass-a`) |
| `guofeng` | Guofeng B (`v2-guofeng-b`) |
| `budots` | Budots B (`v2-budots-b`) |
| `funkot` | Funkot B (`v2-funkot-b`) |
| `molam` | Molam A (`v2-molam-a`) |
| `vinahouse` | Vinahouse C (`v2-vinahouse-c`) |

Porcentajes fijos:

- Mozart - Dies Irae (`lib-mozart-dies-irae`): 5 % fijo dentro de `global`

## Los más raros

Las 7 canciones que más difícil es que te toquen (su peor caso):

| Probabilidad | Canción | Regla |
|---|---|---|
| **1,67 %** | Salsa dura B (`salsa-dura-b`) | Norteamérica + Europa |
| **1,67 %** | Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | Norteamérica + Europa |
| **1,67 %** | Salsa orquestal (`salsa-orquestal`) | Norteamérica + Europa |
| **3,75 %** | Mozart - Dies Irae (`lib-mozart-dies-irae`) | 12 reglas (todas las que tienen el pool global) |
| **8,33 %** | Cumbia peruana B (`cumbia-peruana-b`) | Perú y Bolivia |
| **8,33 %** | Merengue A (`pro-merengue-a`) | Perú y Bolivia; México |
| **8,33 %** | Mexico C (`mx-c`) | México |

## Por país

> En las reglas, `EU` significa cualquier país de Europa (UE y no UE: AT, DE, ES, FR, GB, NO, UA...). `*` es todo lo demás.

### Perú y Bolivia

Países: `PE, BO`

Pools: 75 % -> `global`; 25 % -> `cumbia-peruana` / `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Cumbia peruana B (`cumbia-peruana-b`) | 8,33 % |
| Merengue A (`pro-merengue-a`) | 8,33 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| Salsa dura B (`salsa-dura-b`) | 2,78 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 2,78 % |
| Salsa orquestal (`salsa-orquestal`) | 2,78 % |
| *Suma* | *100,0 %* |

### Argentina, Uruguay y Paraguay

Países: `AR, UY, PY`

Pools: 75 % -> `global`; 25 % -> `cumbia-villera`

| Canción | Probabilidad |
|---|---|
| Cumbia villera B (`cumbia-villera-b`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Chile

Países: `CL`

Pools: 75 % -> `global`; 25 % -> `reggaeton-cl`

| Canción | Probabilidad |
|---|---|
| Reggaeton chileno A (`cl-reggaeton-a`) | 12,5 % |
| Reggaeton G (`reggaeton-g`) | 12,5 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### México

Países: `MX`

Pools: 75 % -> `global`; 25 % -> `mexico` / `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mexico C (`mx-c`) | 8,33 % |
| Merengue A (`pro-merengue-a`) | 8,33 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| Salsa dura B (`salsa-dura-b`) | 2,78 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 2,78 % |
| Salsa orquestal (`salsa-orquestal`) | 2,78 % |
| *Suma* | *100,0 %* |

### Resto de Latinoamérica hispana (norte de Perú, Centroamérica, Caribe)

Países: `EC, CO, VE, PA, CR, NI, HN, SV, GT, BZ, CU, DO, PR`

Pools: 75 % -> `global`; 25 % -> `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Merengue A (`pro-merengue-a`) | 12,5 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Salsa dura B (`salsa-dura-b`) | 4,17 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 4,17 % |
| Salsa orquestal (`salsa-orquestal`) | 4,17 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Norteamérica + Europa

Países: `US, CA, EU`

Pools: 95 % -> `global`; 5 % -> `salsa`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 15,0 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 15,0 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 15,0 % |
| Dark Choir B (`dark-choir-b`) | 15,0 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 15,0 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 15,0 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 4,75 % |
| Salsa dura B (`salsa-dura-b`) | 🔥 1,67 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 🔥 1,67 % |
| Salsa orquestal (`salsa-orquestal`) | 🔥 1,67 % |
| *Suma* | *100,0 %* |

### Brasil

Países: `BR`

Pools: 75 % -> `global`; 25 % -> `brasil`

| Canción | Probabilidad |
|---|---|
| Pagode C (`brasil-pro-pagode-c`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Rusia y CIS (sin Ucrania)

Países: `RU, BY, KZ`

Pools: 75 % -> `global`; 25 % -> `hardbass`

| Canción | Probabilidad |
|---|---|
| Hardbass A (`v2-hardbass-a`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### China

Países: `CN`

Pools: 75 % -> `global`; 25 % -> `guofeng`

| Canción | Probabilidad |
|---|---|
| Guofeng B (`v2-guofeng-b`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Filipinas

Países: `PH`

Pools: 75 % -> `global`; 25 % -> `budots`

| Canción | Probabilidad |
|---|---|
| Budots B (`v2-budots-b`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Indonesia

Países: `ID`

Pools: 75 % -> `global`; 25 % -> `funkot`

| Canción | Probabilidad |
|---|---|
| Funkot B (`v2-funkot-b`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Tailandia

Países: `TH`

Pools: 75 % -> `global`; 25 % -> `molam`

| Canción | Probabilidad |
|---|---|
| Molam A (`v2-molam-a`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Vietnam

Países: `VN`

Pools: 75 % -> `global`; 25 % -> `vinahouse`

| Canción | Probabilidad |
|---|---|
| Vinahouse C (`v2-vinahouse-c`) | 25,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 11,9 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 11,9 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 11,9 % |
| Dark Choir B (`dark-choir-b`) | 11,9 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 11,9 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 11,9 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 3,75 % |
| *Suma* | *100,0 %* |

### Resto del mundo

Países: `*`

Pools: 100 % -> `global`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 15,8 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 15,8 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 15,8 % |
| Dark Choir B (`dark-choir-b`) | 15,8 % |
| In the Hall of the Mountain King (`lib-mountain-king-end-a`) | 15,8 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 15,8 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 5,00 % |
| *Suma* | *100,0 %* |
