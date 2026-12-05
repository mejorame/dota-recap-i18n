<!-- GENERADO por scripts/odds.mjs desde data/distribution.json. No lo edites a mano. / GENERATED, do not edit. -->

# Probabilidades de la música / Music odds

## Cómo se elige la canción

1. **País.** Se detecta así, en este orden: (1) el país del perfil público de Steam; (2) si no hay, el país del perfil en OpenDota; (3) si tampoco, la zona horaria del navegador (por ejemplo `America/Lima` -> PE, cualquier `Europe/...` -> Europa). Si no se puede saber, aplica la regla "Resto del mundo".
2. **Pool.** Cada país tiene una regla con uno o dos *pools* con un peso (por ejemplo 45 % música global, 55 % música regional).
3. **Género.** Dentro del pool, todos los géneros pesan igual.
4. **Canción.** Dentro del género, todas las canciones pesan igual, salvo las que tienen un porcentaje fijo (`songWeights`). Un género sin canciones se salta y su parte pasa a los demás del pool.
5. **Misma pareja + mismo año = misma canción.** La elección es determinista: no cambia al recargar ni al abrir el link otra vez.

Fórmula: `P(canción) = peso del pool / suma de pesos × 1 / géneros del pool × parte de la canción en su género`.

*English:* the country is detected from the public Steam profile, then OpenDota, then the browser time zone. A pool is picked by weight, then a genre (equal inside the pool), then a song (equal inside the genre unless pinned). The same pair + year always gets the same song.

## Géneros y canciones

| Género | Canciones |
|---|---|
| `global` | Blackmoor Colossus (`lib-blackmoor-colossus`)<br>Epic Boss Battle (`lib-epic-boss-battle`)<br>Fantasy Choir 2 (`lib-fantasy-choir-2`)<br>Dark Choir B (`dark-choir-b`)<br>Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`)<br>Mozart - Dies Irae (`lib-mozart-dies-irae`) |
| `salsa` | Salsa dura B (`salsa-dura-b`)<br>Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`)<br>Salsa orquestal (`salsa-orquestal`) |
| `merengue` | Merengue A (`pro-merengue-a`) |
| `cumbia-peruana` | Cumbia peruana B (`cumbia-peruana-b`) |
| `cumbia-villera` | Cumbia villera B (`cumbia-villera-b`) |
| `reggaeton-cl` | Reggaeton chileno A (`cl-reggaeton-a`) |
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
| **2,25 %** | Mozart - Dies Irae (`lib-mozart-dies-irae`) | 12 reglas (todas las que tienen el pool global) |
| **8,55 %** | Blackmoor Colossus (`lib-blackmoor-colossus`) | 12 reglas (todas las que tienen el pool global) |
| **8,55 %** | Epic Boss Battle (`lib-epic-boss-battle`) | 12 reglas (todas las que tienen el pool global) |
| **8,55 %** | Fantasy Choir 2 (`lib-fantasy-choir-2`) | 12 reglas (todas las que tienen el pool global) |

## Por país

> En las reglas, `EU` significa cualquier país de Europa (UE y no UE: AT, DE, ES, FR, GB, NO, UA...). `*` es todo lo demás.

### Perú y Bolivia

Países: `PE, BO`

Pools: 45 % -> `global`; 55 % -> `cumbia-peruana` / `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Cumbia peruana B (`cumbia-peruana-b`) | 18,3 % |
| Merengue A (`pro-merengue-a`) | 18,3 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Salsa dura B (`salsa-dura-b`) | 6,11 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 6,11 % |
| Salsa orquestal (`salsa-orquestal`) | 6,11 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Argentina, Uruguay y Paraguay

Países: `AR, UY, PY`

Pools: 45 % -> `global`; 55 % -> `cumbia-villera`

| Canción | Probabilidad |
|---|---|
| Cumbia villera B (`cumbia-villera-b`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Chile

Países: `CL`

Pools: 45 % -> `global`; 55 % -> `reggaeton-cl`

| Canción | Probabilidad |
|---|---|
| Reggaeton chileno A (`cl-reggaeton-a`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### México

Países: `MX`

Pools: 45 % -> `global`; 55 % -> `mexico` / `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Mexico C (`mx-c`) | 18,3 % |
| Merengue A (`pro-merengue-a`) | 18,3 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Salsa dura B (`salsa-dura-b`) | 6,11 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 6,11 % |
| Salsa orquestal (`salsa-orquestal`) | 6,11 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Resto de Latinoamérica hispana (norte de Perú, Centroamérica, Caribe)

Países: `EC, CO, VE, PA, CR, NI, HN, SV, GT, BZ, CU, DO, PR`

Pools: 45 % -> `global`; 55 % -> `merengue` / `salsa`

| Canción | Probabilidad |
|---|---|
| Merengue A (`pro-merengue-a`) | 27,5 % |
| Salsa dura B (`salsa-dura-b`) | 9,17 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 9,17 % |
| Salsa orquestal (`salsa-orquestal`) | 9,17 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Norteamérica + Europa

Países: `US, CA, EU`

Pools: 95 % -> `global`; 5 % -> `salsa`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 18,1 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 18,1 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 18,1 % |
| Dark Choir B (`dark-choir-b`) | 18,1 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 18,1 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 4,75 % |
| Salsa dura B (`salsa-dura-b`) | 🔥 1,67 % |
| Salsa dura (Lyria 3 Pro) (`compare-lyria3pro-salsa`) | 🔥 1,67 % |
| Salsa orquestal (`salsa-orquestal`) | 🔥 1,67 % |
| *Suma* | *100,0 %* |

### Brasil

Países: `BR`

Pools: 45 % -> `global`; 55 % -> `brasil`

| Canción | Probabilidad |
|---|---|
| Pagode C (`brasil-pro-pagode-c`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Rusia y CIS (sin Ucrania)

Países: `RU, BY, KZ`

Pools: 45 % -> `global`; 55 % -> `hardbass`

| Canción | Probabilidad |
|---|---|
| Hardbass A (`v2-hardbass-a`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### China

Países: `CN`

Pools: 45 % -> `global`; 55 % -> `guofeng`

| Canción | Probabilidad |
|---|---|
| Guofeng B (`v2-guofeng-b`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Filipinas

Países: `PH`

Pools: 45 % -> `global`; 55 % -> `budots`

| Canción | Probabilidad |
|---|---|
| Budots B (`v2-budots-b`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Indonesia

Países: `ID`

Pools: 45 % -> `global`; 55 % -> `funkot`

| Canción | Probabilidad |
|---|---|
| Funkot B (`v2-funkot-b`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Tailandia

Países: `TH`

Pools: 45 % -> `global`; 55 % -> `molam`

| Canción | Probabilidad |
|---|---|
| Molam A (`v2-molam-a`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Vietnam

Países: `VN`

Pools: 45 % -> `global`; 55 % -> `vinahouse`

| Canción | Probabilidad |
|---|---|
| Vinahouse C (`v2-vinahouse-c`) | 55,0 % |
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 8,55 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 8,55 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 8,55 % |
| Dark Choir B (`dark-choir-b`) | 8,55 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 8,55 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 2,25 % |
| *Suma* | *100,0 %* |

### Resto del mundo

Países: `*`

Pools: 100 % -> `global`

| Canción | Probabilidad |
|---|---|
| Blackmoor Colossus (`lib-blackmoor-colossus`) | 19,0 % |
| Epic Boss Battle (`lib-epic-boss-battle`) | 19,0 % |
| Fantasy Choir 2 (`lib-fantasy-choir-2`) | 19,0 % |
| Dark Choir B (`dark-choir-b`) | 19,0 % |
| Mozart - Lacrimosa (`lib-mozart-lacrimosa-restored-a`) | 19,0 % |
| Mozart - Dies Irae (`lib-mozart-dies-irae`) | 5,00 % |
| *Suma* | *100,0 %* |
