# date-time: Dates et heures malgaches

Écrit les dates du calendrier grégorien en malgache, les relit, énonce l'heure en lettres et donne les noms malgaches des mois et des jours de la semaine.

## Règles

1. **L'entrée** est une date du calendrier, et non une heure :
   - un texte au format ISO 8601 `AAAA-MM-JJ` (`2026-11-23`) ; le mois et le jour peuvent s'écrire
     avec un seul chiffre (`2026-1-5`). Un texte venu d'une base de données ou d'une API peut contenir une
     heure après un `T` ou une espace (`2026-11-23T14:30`, `2026-11-23 14:30:45`) : l'heure est
     ignorée ici : seule la date est lue. Avec un fuseau horaire (`Z`, `+03:00`, `-05:00`), le texte
     désigne un instant et la date est celle de Madagascar (règle 10) : `2026-11-23T22:30:00Z`
     correspond au 24 novembre. Un fuseau sans heure (`2026-11-23Z`) donne `INVALID_FORMAT` ; ou
   - des champs de calendrier `{ year, month, day }` ; les implémentations peuvent aussi accepter le
     type de date natif de leur langage (`Date` en JavaScript, lu avec ses champs de calendrier locaux ;
     `DateTimeInterface` en PHP).
2. **Années 1 à 9999.** Les autres années donnent `OUT_OF_RANGE`.
3. **Dates impossibles** (`2026-02-30`, `2023-02-29`) : `INVALID_FORMAT` pour un texte,
   `OUT_OF_RANGE` pour des champs de calendrier. Un texte écrit sous une autre forme (`26/06/1960`)
   donne `INVALID_FORMAT`. Toute autre valeur donne `INVALID_TYPE`.
4. **Styles** (`formatDate`), `long` par défaut :

   | Style     | Modèle          | `2026-11-23`                   |
   | --------- | --------------- | ------------------------------ |
   | `long`    | `d MMMM y`      | `23 Novambra 2026`             |
   | `full`    | `EEEE d MMMM y` | `Alatsinainy 23 Novambra 2026` |
   | `medium`  | `y MMM d`       | `2026 Nov 23`                  |
   | `short`   | `y-MM-dd`       | `2026-11-23`                   |
   | `numeric` | `dd/MM/y`       | `23/11/2026`                   |

   Signification des lettres des modèles : `EEEE` nom du jour de la semaine, `d` jour, `dd` jour sur deux chiffres,
   `MMMM` nom du mois, `MMM` nom du mois abrégé, `MM` mois sur deux chiffres, `y` année. Tout autre
   style donne `INVALID_TYPE`.

5. **Lecture des dates** (`parseDate`) : tous les styles de la règle 4, de sorte que toute date
   écrite par `formatDate` peut être relue : `23 Novambra 2026`, `23/11/2026` →
   `{ year: 2026, month: 11, day: 23 }`. Les majuscules et les espaces en trop sont ignorés, et le
   jour et le mois peuvent s'écrire avec un seul chiffre (`5/7/2026`). Dans le style `numeric`, le
   séparateur peut être `/`, `-` ou `.` : `23/11/2026`, `23-11/2026` et `23.11.2026` se lisent
   de la même façon (les deux séparateurs d'une même date peuvent être différents). Une date
   `full` doit nommer son propre jour de la semaine. Un jour qui n'existe pas donne
   `INVALID_FORMAT`, une année hors de 1 à 9999 donne `OUT_OF_RANGE`, un texte de plus de 64
   caractères donne `INVALID_FORMAT`. Avec un `style`, seul ce style est lu. Sans `style`, les
   styles sont essayés dans l'ordre de la règle 4 (`long`, `full`, `medium`, `short`, `numeric`)
   et le premier qui lit le texte l'emporte : `5 Mey 12` est le 5 mai de l'année 12 (`long`), et
   non le 12 mai de l'année 5 (`medium`). Seules les années jusqu'à 31 peuvent se lire de deux
   façons ; indiquez le style pour obtenir l'autre lecture.

6. **Noms.** Les mois de 1 à 12, les jours de la semaine numérotés comme dans l'ISO 8601 (lundi = 1
   … dimanche = 7). Largeur `wide` (par défaut) ou `abbreviated` ; les autres largeurs donnent
   `INVALID_TYPE`, les autres numéros `OUT_OF_RANGE`.

| #   | Mois      | Abrév. |     | ISO | Jour        | Abrév. |
| --- | --------- | ------ | --- | --- | ----------- | ------ |
| 1   | Janoary   | Jan    |     | 1   | Alatsinainy | Alats  |
| 2   | Febroary  | Feb    |     | 2   | Talata      | Tal    |
| 3   | Martsa    | Mar    |     | 3   | Alarobia    | Alar   |
| 4   | Aprily    | Apr    |     | 4   | Alakamisy   | Alak   |
| 5   | Mey       | Mey    |     | 5   | Zoma        | Zom    |
| 6   | Jona      | Jon    |     | 6   | Asabotsy    | Asab   |
| 7   | Jolay     | Jol    |     | 7   | Alahady     | Alah   |
| 8   | Aogositra | Aog    |     |     |             |        |
| 9   | Septambra | Sep    |     |     |             |        |
| 10  | Oktobra   | Okt    |     |     |             |        |
| 11  | Novambra  | Nov    |     |     |             |        |
| 12  | Desambra  | Des    |     |     |             |        |

## Écrire l'heure en lettres

**Règle 7.** **L'heure** (`spellTime`) : `amin'ny`, puis l'heure sur 12 heures en lettres
et `ora` (heure), puis `sy`, les minutes en lettres (règle 3 de number-words) et `minitra`, puis le
moment de la journée : `14:30` → `amin'ny roa ora sy telopolo minitra tolakandro`. À l'heure
pile, seuls `ora` et le moment de la journée suivent le nombre : `14:00` → `amin'ny roa ora
tolakandro`. Chaque minute est comptée : il n'y a ni fraction (quart, tiers, demie) ni compte à
rebours jusqu'à l'heure suivante. L'entrée est un texte, `{ hour, minute }`, ou le type d'heure natif d'une
implémentation. Le texte s'écrit `H:MM` ou `HH:MM` (de 00:00 à 23:59), avec des secondes facultatives
(`14:30:45`), ou à la malgache et à la française avec un `h` : `9h30`, `14h` (les majuscules sont acceptées). **Les secondes sont supprimées, jamais arrondies** : `14:30:59` se dit comme `14:30`.
Un fuseau horaire après l'heure (`14:30Z`, `14:30+03:00`) désigne un instant, converti à l'heure de
Madagascar (règle 10). Tout autre texte donne `INVALID_FORMAT`, une heure hors de 0 à 23 ou une
minute hors de 0 à 59 donne `OUT_OF_RANGE`.

| Heure | En lettres                                                 |
| ----- | ---------------------------------------------------------- |
| 02:00 | `amin'ny roa ora alina`                                    |
| 02:01 | `amin'ny roa ora sy iray minitra alina`                    |
| 07:15 | `amin'ny fito ora sy dimy ambin'ny folo minitra maraina`   |
| 14:30 | `amin'ny roa ora sy telopolo minitra tolakandro`           |
| 17:45 | `amin'ny dimy ora sy dimy amby efapolo minitra tolakandro` |

Moments de la journée, selon l'heure : `alina` de 0 à 3 et de 20 à 23, `maraina` de 4 à 11,
`atoandro` à 12, `tolakandro` de 13 à 17, `hariva` de 18 à 19. Midi et minuit se comptent comme
les autres heures (`roa ambin'ny folo`) : `00:00` → `amin'ny roa ambin'ny folo ora alina`.

**Règle 8.** **Lecture de l'heure** (`parseTime`) : les mots que produit `spellTime`, quelles que
soient les majuscules et les espaces, avec ou sans `amin'ny`, redonnent `{ hour, minute }`. Chaque
heure de la journée a ses propres mots. Tout le reste (absence de moment de la journée, autres mots,
anciennes formes avec `sasany`, `fahefany` ou `latsaka`, texte de plus de 128 caractères)
donne `INVALID_FORMAT`.

**Règle 9.** **Date et heure** (`spellDateTime`) : la date dans un style de la règle 4 (`long` par
défaut), puis l'heure en lettres de la règle 7, assemblées comme le fait le CLDR (`{date} {heure}`) :
`2026-11-23T14:30` → `23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro`. L'entrée
est un texte composé d'une date de la règle 1 et d'une heure de la règle 7 (`2026-11-23T14:30`,
`2026-11-23 14:30:45` ; une espace peut remplacer le `T` ; un fuseau horaire en fait un instant lu
à l'heure de Madagascar, règle 10), `{ year, month, day, hour, minute }`, ou le type de date et d'heure
natif d'une implémentation. La date et l'heure suivent chacune leurs propres règles et leurs propres erreurs.

**Règle 10.** **Fuseaux horaires.** Un texte qui comporte un fuseau après l'heure (`Z`, `+HH`, `+HH:MM`,
`+HHMM`, avec `+` ou `-` ; heures 00 à 23, minutes 00 à 59) désigne un instant, converti à **l'heure de
Madagascar, UTC+3 toute l'année, sans heure d'été**. La date et l'heure sont celles de Madagascar à
cet instant, donc le jour peut changer : `2026-11-23T22:30:00Z` correspond au 24 novembre, 01:30.
`+03:00` ne change rien. Un fuseau dont les heures ou les minutes sont hors limites donne `INVALID_FORMAT`. Une
date ou une heure native (`Date` en JavaScript, `DateTimeInterface` en PHP) est lue avec ses
propres champs locaux.

**Règle 11.** **Timestamps Unix.** Un nombre entier compris entre `epoch.minMilliseconds`
(1 000 000 000 000, le 9 septembre 2001) et `epoch.maxMilliseconds` (7 258 118 400 000, le
1er janvier 2200) est un timestamp Unix **en millisecondes**, converti à l'heure de Madagascar (règle 10) :
c'est le nombre que renvoie `Date.now()` en JavaScript. `1764000000000` correspond au 24 novembre 2025,
19:00. Tout autre nombre donne `INVALID_TYPE`, car il s'agit probablement d'un timestamp Unix en
secondes (à multiplier par 1000) ou d'un nombre comme `20261123` ou `202611231430`, et que la
bibliothèque ne devine jamais ; un nombre avec des décimales donne aussi `INVALID_TYPE`. Cette règle
s'applique à `formatDate`, `spellTime` et `spellDateTime`.

**Règle 12.** **Lecture d'une date et d'une heure** (`parseDateTime`, `safeParseDateTime`,
`tryParseDateTime`) : ce qu'écrit `spellDateTime`, dans n'importe quel style de la règle 4,
redonne `{ year, month, day, hour, minute }`. La date vient d'abord, puis l'heure précédée de
`amin'ny` : `23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro`. Les deux
parties suivent les règles 5 et 8 et leurs erreurs ; un texte sans heure, ou sans `amin'ny`, donne
`INVALID_FORMAT`. Avec un `style`, seul ce style est lu.

**Dans un texte** de date ou d'heure, les espaces au début et à la fin sont ignorés
(par exemple après un copier-coller).

## Sources

- Heure de l'horloge : _Malagasy-English/English-Malagasy Dictionary and Phrasebook_ (J. Rasoloson,
  Hippocrene), tel que cité par [Wild Madagascar](https://www.wildmadagascar.org/people/malagasy-time.html) :
  `Amin'ny roa` (2:00), `sy dimy` (2:05), `sy sasany` (2:30), `Amin'ny telo latsaka fahefany`
  (2:45), `latsaka dimy` (2:55). Entrées du dictionnaire [maraina](https://malagasyword.org/bins/teny2/maraina)
  (`Amin' ny folo maraina`) et [hariva](https://malagasyword.org/bins/teny2/hariva)
  (`Amin' ny dimy hariva`). Moments de la journée : Peace Corps Madagascar, _Malagasy Language
  Lessons_.

- Noms des mois et des jours de la semaine, abréviations, et modèles `long`, `full`, `medium` et
  `short` : Unicode CLDR 49, locale `mg`,
  [ca-gregorian.json](https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-dates-full/main/mg/ca-gregorian.json).
- Recoupé avec le dictionnaire malgache :
  [Janoary](https://malagasyword.org/bins/teny2/Janoary),
  [Alatsinainy](https://malagasyword.org/bins/teny2/Alatsinainy) (« andro faharoa amin'ny
  herinandro », deuxième jour de la semaine), [Alahady](https://malagasyword.org/bins/teny2/Alahady)
  (« andro voalohany amin'ny herinandro », premier jour de la semaine).

## Désaccords enregistrés

- **Les minutes.** Le guide de conversation (Rasoloson) emploie des fractions et compte à rebours
  jusqu'à l'heure suivante : `sy sasany` (2:30), `telo latsaka fahefany` (2:45). La spécification
  compte chaque minute (`sy telopolo minitra`, `sy dimy amby efapolo minitra`), comme l'a décidé
  le chef de projet le 2026-11-29 (règle 7).

## Décisions enregistrées

- **Saisie tolérante (règles 1, 5, 7, 9, 10).** Le 2026-12-02, le chef de projet a demandé que les
  développeurs n'aient aucun code de nettoyage à écrire avant d'appeler la bibliothèque : les dates
  et heures telles que les écrivent les bases de données et les API sont lues directement (mois et
  jour à un seul chiffre, heure après une date, secondes, `9h30`, `-` et `.` dans les dates numériques).
  Les secondes sont supprimées et jamais arrondies. Un texte avec un fuseau horaire désigne un instant
  converti à l'heure de Madagascar (UTC+3, fixe, sans heure d'été) : une valeur `toISOString()` n'a donc
  besoin d'aucune conversion.
- **Timestamps Unix (règle 11).** Le 2026-12-02, le chef de projet a demandé que `formatDate(Date.now())`
  fonctionne. Seuls les nombres entiers compris entre 2001 et 2200 sont lus, en millisecondes : les
  secondes et les nombres de date comme `202611231430` ne sont pas devinés.

- **Minutes et moments de la journée (règle 7).** La source donne `amin'ny` et l'heure. Le
  2026-11-29, le chef de projet a fixé le reste, en remplacement de la décision du 2026-11-27 :
  chaque minute est comptée sous la forme `sy` + le nombre + `minitra` (ni `fahefany`,
  `fahatelony`, `sasany`, `latsaka` ni `mahery`), rien à l'heure pile, les moments de la journée
  `alina` de 0 à 3 et de 20 à 23, `maraina` de 4 à 11, `atoandro` à 12, `tolakandro` de 13 à 17,
  `hariva` de 18 à 19, et midi et minuit comptés comme `roa ambin'ny folo`. `parseTime` ne lit que
  cette forme. Le 2026-12-02, le chef de projet a ajouté `ora` (heure) après l'heure (`5h30` donne
  `amin'ny dimy ora sy telopolo minitra maraina`) ; `parseTime` ne lit que cette forme.

- **Style `numeric` `dd/MM/y`.** Le CLDR `mg` n'a pas ce modèle (son style `short` est `y-MM-dd`). Le
  chef de projet a demandé (2026-11-24) de garder les deux : le CLDR par défaut, et `dd/MM/y` en option,
  car c'est la forme couramment écrite à Madagascar.
- **Numéros ISO des jours de la semaine.** Le dictionnaire compte le dimanche (Alahady) comme
  premier jour de la semaine ; la spécification numérote les jours selon l'ISO 8601 (lundi = 1) pour
  que chaque langage les associe de la même façon. Les noms ne changent pas.
