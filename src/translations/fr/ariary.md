# ariary: Montants en ariary malgache

Met en forme et lit les montants en ariary malgache (code ISO 4217 MGA), les écrit en lettres et convertit les anciens francs malgaches (FMG).

## Règles

1. **Un montant est un nombre à partir de 0, entier ou décimal**, avec autant de décimales
   que l'on veut : la même étendue que le module number-words. La spécification ne fixe aucun
   maximum ; une implémentation s'arrête à son plus grand entier exact : `Number.MAX_SAFE_INTEGER`
   (9 007 199 254 740 991) en JavaScript, `PHP_INT_MAX` en PHP pour les montants entiers et
   9 007 199 254 740 991 pour les montants décimaux. Un montant au-delà de cette limite (en positif comme en négatif)
   donne `OUT_OF_RANGE` ; tout ce qui n'est pas un nombre fini donne
   `INVALID_TYPE`. Une implémentation accepte aussi son type d'entier de taille arbitraire quand le langage en a
   un (le `bigint` de JavaScript), lu comme la suite exacte de ses chiffres.
   Les vecteurs communs restent dans la limite de 9 007 199 254 740 991. Un montant décimal est
   la valeur du nombre dans sa plus courte forme décimale exacte : `1500.50` équivaut à `1500.5`.
   **Toute fonction qui prend un montant accepte aussi un texte décimal** (règle 13 de
   number-words : des chiffres, un point facultatif et des décimales, au plus 100 caractères),
   lu exactement et sans limite supérieure : `formatAriary('1500.25')` → `1 500,25 Ar`.
2. **Format par défaut : `1 500 Ar`.** Les chiffres sont regroupés par trois et séparés par des
   espaces insécables (U+00A0), puis viennent une espace insécable et le symbole `Ar`. **Les décimales
   s'écrivent après une virgule**, telles quelles : elles ne sont jamais regroupées, arrondies ni complétées :
   `1500.5` → `1 500,5 Ar`, `0.25` → `0,25 Ar`.
3. **Options** (`formatAriary` et `formatFmg`) :

   | Option            | Valeurs                                      | Exemple pour 1500.5       |
   | ----------------- | -------------------------------------------- | ------------------------- |
   | `grouping`        | `space` (par défaut), `dot`, `comma`, `none` | `1.500,5 Ar`, `1500,5 Ar` |
   | `decimal`         | `comma` (par défaut), `dot`                  | `1 500.5 Ar`              |
   | `symbolPosition`  | `after` (par défaut), `before`               | `Ar 1 500,5`              |
   | `currencyDisplay` | `symbol` (par défaut), `code`                | `1 500,5 MGA`             |

   Les valeurs par défaut suivent l'usage malgache. Avec `grouping: 'dot'`, les décimales
   s'écrivent toujours après une virgule : `1234567.89` → `1.234.567,89 Ar`. **À Madagascar, la virgule
   n'est jamais un séparateur de milliers** : `grouping: 'comma'` et `decimal: 'dot'` n'existent
   que pour écrire ou lire un texte selon une autre convention (`1,500.5 Ar`). `grouping` et `decimal`
   doivent être différents. `currencyDisplay: 'code'` écrit le code ISO 4217 à la place du
   symbole : `MGA` pour l'ariary, `MGF` pour les anciens francs. Toute autre valeur, ou le même
   caractère pour les deux, donne `INVALID_TYPE`.

   **Montants négatifs :** un signe moins (`-`, U+002D) juste avant les chiffres : `-1500` →
   `-1 500 Ar`, et `Ar -1 500` avec `symbolPosition: 'before'`. `formatFmg` écrit les nombres négatifs de
   la même façon. L'écriture en lettres (`spellAriary`) et les conversions FMG n'acceptent que les montants à partir
   de 0 : un montant négatif y donne `OUT_OF_RANGE`.

4. **Lecture d'un texte** (`parseAriary`, `safeParseAriary`, `tryParseAriary`), avec les
   options `grouping` et `decimal` de la règle 3 (sans `symbolPosition`) :
   - Lit un montant négatif écrit comme le fait `formatAriary` : le signe moins juste avant les
     chiffres (`-1 500 Ar`, `Ar -1 500`, `-1500`). Un signe ailleurs (`- 1 500`, `1 500-`,
     `-Ar 1 500`) et le signe plus donnent `INVALID_FORMAT`.
   - Accepte la devise sous la forme `Ar`, `MGA` ou `Ariary` (majuscules ou minuscules), avant ou
     après le montant, ou aucune devise, mais pas des deux côtés à la fois.
   - Sans `grouping`, les groupes de chiffres peuvent être séparés par des espaces, des espaces
     insécables, des espaces fines insécables (U+202F) ou des points, en gardant le même séparateur
     dans tout le nombre. Avec `grouping`, seul ce séparateur est admis (`space` accepte les trois espaces).
     Chaque groupe après le premier compte trois chiffres.
   - Avec `grouping: 'none'`, aucun séparateur de milliers n'est accepté : seulement des
     chiffres, puis le séparateur `decimal` et les décimales. `parseAriary('1500,5', { grouping: 'none' })`
     → `1500.5` ; `1 500` et `1.500` donnent `INVALID_FORMAT`. Avec `decimal: 'dot'` en plus,
     `1.500` équivaut à `1.5` : c'est la lecture la plus stricte, adaptée aux champs où l'on saisit un nombre simple.
   - Les décimales suivent un seul séparateur `decimal`, une virgule par défaut : `1 500,50 Ar` →
     `1500.5`, `0,5` → `0.5`. **Par défaut, `1,500` se lit 1,5**, selon l'usage malgache, et non
     mille cinq cents (voir « Décisions enregistrées »). Pour un texte écrit selon une autre
     convention, il faut l'indiquer :
     `parseAriary('1,500.50', { grouping: 'comma', decimal: 'dot' })` → `1500.5`.
   - Donnent `INVALID_FORMAT` : un point décimal autre que l'option `decimal`, un second séparateur
     décimal, un séparateur décimal sans chiffre d'un côté ou de l'autre (`1,`, `,5`), des signes
     autres que ce moins, des zéros au début, d'autres devises, et une saisie de plus de 329
     caractères (`limits.maxReadLength` : le texte le plus long que `formatAriary` peut écrire pour un
     nombre, de sorte que tout montant mis en forme puisse être relu).
   - **Aucune valeur n'est arrondie.** Un montant qu'un nombre ne peut pas contenir exactement (trop
     de décimales, ou au-dessus du plus grand entier exact de l'implémentation) donne `PRECISION_LOSS`.
     L'option `{ as: 'text' }` renvoie alors les chiffres décimaux exacts.
5. **Écriture en lettres :** le nombre en lettres (voir le module number-words) suivi de `ariary` :
   `1500` → `dimanjato sy arivo ariary`, `1500.5` → `dimanjato sy arivo faingo dimy ariary`.
   L'option `system` s'applique aussi (règle 12 de number-words) : `30 000 000` dans le
   système traditionnel donne `telo safatsiroa ariary`. Le montant peut aussi être un texte décimal
   (règle 13 de number-words), lu exactement, pour les montants qu'un nombre ne peut pas contenir :
   `'1500.25'` → `dimanjato sy arivo faingo dimy amby roapolo ariary`. Un texte qui n'est pas
   un décimal simple donne `INVALID_FORMAT`.
6. **Franc malgache :** 1 Ar = 5 FMG. `fmgToAriary` divise par 5 et `ariaryToFmg` multiplie par
   5, tous deux exactement en décimal : `7501` FMG → `1500.2` Ar, `0.07` Ar → `0.35` FMG (sans erreur
   d'arrondi binaire). Les francs peuvent aussi être
   décimaux. Un résultat qu'un nombre ne peut pas contenir exactement donne `PRECISION_LOSS` ;
   `{ as: 'text' }` donne les chiffres exacts. `formatFmg` utilise la même mise en forme, avec le
   symbole `Fmg`.

7. **Saisie dans un champ** (`formatAmountInput`) : le texte déjà saisi, regroupé comme le fait
   `formatAriary`, pour qu'un champ puisse se mettre en forme pendant la frappe. Seuls les chiffres et
   le séparateur `decimal` sont conservés (les lettres, le symbole et les autres séparateurs sont
   supprimés ; un second séparateur décimal est supprimé), les zéros au début disparaissent
   (`0012` → `12`), un séparateur décimal saisi en premier devient `0,`, et un séparateur décimal
   saisi en dernier est conservé : `1500,` → `1 500,`. La fonction ne lève jamais d'exception ; une saisie
   vide donne `''`. Elle prend les options `grouping` et `decimal` de la règle 3.

8. **Les noms des options sont vérifiés** : une option qui n'existe pas
   (`{ symbolPostion: 'after' }`) donne `INVALID_TYPE` et n'est jamais ignorée. Dans un montant
   en texte, les espaces au début et à la fin sont ignorés.

## Sources

- Symbole `Ar`, nom `Ariary`, espacement du symbole : Unicode CLDR 49, locale `mg`
  ([currencies.json](https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-numbers-full/main/mg/currencies.json),
  [numbers.json](https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-numbers-full/main/mg/numbers.json)).
- Espace comme séparateur de milliers : ministère de l'Économie et des Finances, _Annexe au projet de loi
  n° 022/2024 portant loi de finances pour 2025, Tome 3_ (montants comme `12 075 821 312`),
  [PDF](https://cabri-sbo.org/uploads/bia/Madagascar_2025_Formulation_External_BudgetFramework_MinistryOfFinanceAndEconomicDevelopment_SADCCOMESA_French_32db46.pdf).
- Code `MGA`, numérique 969 : liste un de l'ISO 4217 (SIX, publiée le 2026-09-17),
  [XML](https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml).
- Franc retiré après le 2004-12-31 : CLDR
  [currencyData.json](https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-core/supplemental/currencyData.json)
  (MG : `MGF` jusqu'au 2004-12-31).
- 1 ariary = 5 francs : dictionnaire malgache, [ariary](https://malagasyword.org/bins/teny2/ariary)
  (« 5,00frs »). Le site de la Banky Foiben'i Madagasikara n'avait aucune page lisible lors de la vérification.

## Décisions enregistrées

- **Symbole après le montant, et montants négatifs (règles 2 et 3).** Le 2026-11-29, le chef de
  projet a fixé le format par défaut à `1 500 Ar` (le symbole après le montant, comme on
  l'écrit couramment) et demandé que les montants négatifs s'écrivent avec le signe moins juste avant les
  chiffres (`-1 500 Ar`, `Ar -1 500`). `symbolPosition: 'before'` conserve `Ar 1 500`.
- **`grouping: 'none'` (règles 3 et 4).** Le 2026-11-30, le chef de projet a demandé un mode
  strict sans séparateur de milliers, pour qu'un champ puisse accepter un nombre simple avec une
  seule marque décimale (`1500,5`, ou `1.5` avec `decimal: 'dot'`) et rien d'autre. Ce mode est
  facultatif ; les valeurs par défaut ne changent pas.
- **Espace ou point, jamais la virgule.** Le CLDR `mg` sépare les milliers par une virgule
  (`Ar 1,500`). Le chef de projet a décidé (2026-11-24) qu'à Madagascar on utilise l'espace ou le
  point, ce qui correspond aux documents du ministère des Finances cités plus haut. La
  spécification retient l'espace par défaut et propose le point en option. Le symbole se place
  désormais après le montant par défaut (décision du 2026-11-29).
- **Séparateurs à la lecture.** Les textes copiés depuis des documents emploient indifféremment
  des espaces, des espaces insécables ou des espaces fines insécables : à la lecture, les trois sont donc
  considérés comme le même séparateur.
- **Options de séparateurs, malgaches par défaut.** Chaque option a pour valeur par défaut
  l'usage malgache ; les autres conventions sont à activer : un appelant qui lit un
  texte venu d'ailleurs doit le préciser, car la bibliothèque ne devine pas. Décidé par le chef de
  projet le 2026-11-26.
- **Décimales après une virgule.** Les montants admettent autant de décimales que l'on veut,
  écrites après une virgule (`1 500,5 Ar`), comme dans l'écriture française et malgache ; le point
  reste un séparateur de milliers. `1,500` se lit donc 1,5 : à Madagascar, ce n'est pas
  ambigu. Décidé par le chef de projet le 2026-11-26, confirmé le 2026-11-27.
- **Aucun arrondi silencieux.** La lecture et la conversion n'arrondissent jamais : une valeur
  qu'un nombre ne peut pas contenir donne `PRECISION_LOSS`, et l'appelant peut demander le texte exact
  avec `{ as: 'text' }`. Décidé par le chef de projet le 2026-11-27.
- **Symbole `Fmg`.** L'ISO emploie `MGF` et le CLDR `mg` n'a pas de symbole pour le franc ; `Fmg`
  est l'abréviation demandée par le chef de projet.

## Non fourni

- **Les montants en FMG en lettres.** Cette fonction n'existe pas. `iraimbilanja` désigne un franc (1/5 d'ariary)
  dans [Wikipédia en anglais, Malagasy franc](https://en.wikipedia.org/wiki/Malagasy_franc) et
  [Wikipédia en malgache, Ariary](https://mg.wikipedia.org/wiki/Ariary), et ce dernier précise
  qu'un montant en francs se dit en ariary (`2 500 F` se dit `dimanjato`). Aucune source
  n'écrit un montant entier en FMG en lettres : la spécification n'ajoute donc aucune fonction
  d'écriture en lettres pour les FMG tant qu'il n'en existe pas. Décidé par les mainteneurs le 2026-11-26.

## Désaccords enregistrés

- **Position du symbole.** Le CLDR `mg` et les documents du ministère des Finances placent le
  symbole en premier (`Ar 1 500`). La spécification l'écrit après le montant par défaut
  (décision du 2026-11-29) ; `before` est une option.
- **Subdivision de l'ariary.** L'ISO 4217 indique 2 chiffres après la virgule pour le MGA ; le CLDR en utilise 0 et
  les montants s'écrivent le plus souvent sans décimales. Depuis la spécification 0.5.0, aucune
  de ces limites n'est suivie : les montants admettent autant de décimales que l'on veut (voir
  « Décisions enregistrées »).
- **Séparateur de milliers.** Voir « Décisions enregistrées » : la virgule du CLDR contre l'espace
  du ministère des Finances.
