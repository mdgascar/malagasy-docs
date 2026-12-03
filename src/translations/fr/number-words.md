# number-words: Nombres en lettres malgaches

Écrit tout nombre à partir de 0, entier ou décimal, en lettres malgaches selon la langue standard (officielle), écrit les ordinaux (fahatelo, troisième) et relit les mots pour retrouver le nombre. Les règles n’ont pas de limite supérieure ; chaque portage s’arrête à son plus grand entier exact (voir [Erreurs](#erreurs)). L’entrée est une valeur numérique, ou un texte décimal simple comme '2000000000000000.9' quand chaque chiffre doit être exact (règle 13). Les séparateurs de chiffres et les autres notations ne sont pas lus.

## Règles

1. **Zéro** s’écrit `aotra`. Un portage accepte aussi son type d’entier de taille arbitraire
   quand il en a un (le `bigint` de JavaScript), lu comme la suite exacte de ses chiffres.
2. **On lit de la plus petite partie vers la plus grande.** Les unités viennent avant les
   dizaines, les dizaines avant les centaines, puis chaque groupe plus grand : `21` →
   `iraika amby roapolo` (« un sur vingt »).
3. **Le mot de liaison dépend de ce à quoi s’ajoute la plus petite partie :**

   | S’ajoute à                                                         | Mot        | Exemples                                                         |
   | ------------------------------------------------------------------ | ---------- | ---------------------------------------------------------------- |
   | `folo` (10)                                                        | `ambin'ny` | `11` → `iraika ambin'ny folo`                                    |
   | `roapolo`–`sivifolo` (20–90)                                       | `amby`     | `34` → `efatra amby telopolo`                                    |
   | `zato` (exactement 100)                                            | `amby`     | `105` → `dimy amby zato` ; `125` → `dimy amby roapolo amby zato` |
   | `roanjato`–`sivinjato` (200–900) et tout groupe à partir d’`arivo` | `sy`       | `205` → `dimy sy roanjato` ; `1 100` → `zato sy arivo`           |

4. **`amby` jusqu’à 199, `sy` à partir de 200 :** `348` → `valo amby efapolo sy telonjato`,
   `2 586` → `enina amby valopolo sy dimanjato sy roa arivo`. Exactement 100 garde `amby` :
   `1 105` → `dimy amby zato sy arivo`, `1 205` → `dimy sy roanjato sy arivo`. **Dans un
   décompte** placé devant un mot de groupe (règle 6), toutes les parties sont reliées par `amby`,
   de sorte que le décompte forme une seule locution : `280 000 000` →
   `valopolo amby roanjato tapitrisa`.
5. **Un se dit `iraika` juste devant `ambin'ny` ou `amby`** (`11`, `21`, `101`, `121`). Devant `sy`
   et seul, il se dit `iray` : `1` → `iray`, `201` → `iray sy roanjato`, `1 001` → `iray sy arivo`.
6. **Les groupes de 1000 et plus** sont `arivo` (10³), `alina` (10⁴), `hetsy` (10⁵), `tapitrisa`
   (10⁶) et `lavitrisa` (10⁹). Le décompte se lit avant le mot de groupe : `roa arivo`,
   `roapolo tapitrisa`. `arivo`, `alina` et `hetsy` prennent un décompte de 1 à 9, et `tapitrisa`
   de 1 à 999. **Un décompte est une seule locution, dont toutes les parties sont reliées par
   `amby`** (règle 4) : il ne contient donc jamais `sy`. `201 000 000` →
   `iraika amby roanjato tapitrisa`, alors que `200 000 001` → `iray sy roanjato tapitrisa`.
   **`lavitrisa`, le plus grand groupe, accepte n’importe quel décompte**, ce qui permet d’écrire des
   nombres de toute taille : `1 000 000 000 000` → `arivo lavitrisa`, `10 000 000 000 000` →
   `iray alina lavitrisa`, `25 000 000 000 000` → `dimy arivo amby roa alina lavitrisa`.
7. **Un décompte de un n’est nu que pour `arivo` :** `1000` → `arivo`, mais `10 000` →
   `iray alina`, `100 000` → `iray hetsy`, `1 000 000` → `iray tapitrisa`, `10⁹` →
   `iray lavitrisa`. `199 102` → `roa amby zato sy sivy arivo sy sivy alina sy iray hetsy`. `10` et
   `100` se disent `folo` et `zato` (jamais `iray folo`, `iray zato`).
8. **Les groupes sont reliés par `sy`, du plus petit au plus grand :** `280 000` →
   `valo alina sy roa hetsy` ; `2026` → `enina amby roapolo sy roa arivo`.
9. **Décimales : `faingo`, puis les décimales lues comme un nombre entier.** La partie entière
   vient d’abord, puis `faingo` (la virgule), puis les chiffres après la virgule, lus avec toutes
   les règles ci-dessus : `3.14` → `telo faingo efatra ambin'ny folo`, `18.3` →
   `valo ambin'ny folo faingo telo`. Chaque zéro placé juste après la virgule se dit `aotra` :
   `0.008` → `aotra faingo aotra aotra valo`, `1.05` → `iray faingo aotra dimy`. Une partie
   entière nulle se dit `aotra` : `0.5` → `aotra faingo dimy`.
10. **Les décimales sont celles de la valeur numérique**, dans sa plus courte forme décimale
    exacte. Un nombre n’a pas de zéros finaux (`1.50` vaut `1.5`), et un nombre à valeur entière
    n’a pas de `faingo` (`1.0` → `iray`). Une valeur à virgule flottante binaire se lit telle
    qu’elle est : `0.1 + 0.2` vaut `0.30000000000000004`, et non `0.3`.
11. **Hors du périmètre :** les nombres négatifs (décision des mainteneurs du 2026-11-27).
12. **Le système traditionnel** (option `system: traditional`) donne **à chaque puissance de dix à
    partir de 10³ son propre nom**. Il n’est pas employé dans l’écriture courante, mais il est
    attesté dans les manuels d’apprentissage. Chaque nom prend un seul chiffre, de 1 à 9, lu avec
    les règles ci-dessus, et les groupes sont reliés par `sy`, du plus petit au plus grand. Un
    décompte de un n’est nu que pour `arivo` (règle 7). En dessous de 10 000, les deux systèmes
    écrivent les mêmes mots.

    | Puissance | Nom           | Puissance | Nom                  | Puissance | Nom                         |
    | --------- | ------------- | --------- | -------------------- | --------- | --------------------------- |
    | 10³       | `arivo`       | 10⁹       | `lavitrisa`          | 10¹⁵      | `tsitamboisafaharoa`        |
    | 10⁴       | `alina`       | 10¹⁰      | `alinkisa`           | 10¹⁶      | `lavitrisafaharoa`\*        |
    | 10⁵       | `hetsy`       | 10¹¹      | `tsipesimpesenina`   | 10¹⁷      | `alinkisafaharoa`\*         |
    | 10⁶       | `tapitrisa`   | 10¹²      | `tsitokotsiforohana` | 10¹⁸      | `tsipesimpeseninafaharoa`\* |
    | 10⁷       | `safatsiroa`  | 10¹³      | `tsihitanoanoa`      |           |                             |
    | 10⁸       | `tsitamboisa` | 10¹⁴      | `safatsiroafaharoa`  |           |                             |

    `30 000 000` → `telo safatsiroa` (standard : `telopolo tapitrisa`) ; `12 345 678 901` →
    `iray sy sivinjato sy valo arivo sy fito alina sy enina hetsy sy dimy tapitrisa sy efatra
safatsiroa sy telo tsitamboisa sy roa lavitrisa sy iray alinkisa`.

    La source nomme 10⁷ à 10¹⁵, puis saute à 10²¹ ; sa règle veut que `<nom>faharoa` (« le
    deuxième ») vaille `<nom>` × 10⁷. \* 10¹⁶ à 10¹⁸ sont **déduits** de cette règle (comme le fait
    `phanisana`), de sorte que le système nomme tous les entiers qu’une valeur numérique peut
    contenir. Les décimales après `faingo` se lisent dans le même système (règle 9). **Aucun nom
    n’existe au-delà de 10¹⁸** : un nombre de 10¹⁹ ou plus, que seul un texte décimal (règle 13)
    peut atteindre, s’écrit donc dans le système standard. La partie entière et les décimales
    forment chacune un seul nombre ici : `'10000000000000000000'` → `folo lavitrisa lavitrisa`
    dans les deux systèmes.

13. **Un texte décimal** est lu chiffre par chiffre, exactement, sans aucun arrondi en virgule
    flottante : `'2000000000000000.9'` → `roa tapitrisa lavitrisa faingo sivy`, alors que le nombre
    `2_000_000_000_000_000.9` vaut déjà `2000000000000001` avant que le moindre portage le voie.
    Le texte se compose de chiffres, avec un `.` et des décimales facultatifs : `'12'`,
    `'1500.25'`. Il n’admet ni signe, ni espace, ni séparateur, ni exposant, ni chiffre manquant
    d’un côté ou de l’autre de la virgule (`'.5'`, `'5.'`), et compte au plus 100 caractères
    (`limits.maxTextLength`). Tout le reste donne `INVALID_FORMAT`. Les zéros initiaux et les
    zéros décimaux finaux sont retirés, de sorte que le texte se lit comme le nombre qu’il écrit
    (règle 10) : `'007'` → `fito`, `'1.50'` → `iray faingo dimy`, `'0.0'` → `aotra`. Un texte n’a
    aucune limite propre au portage : chaque portage lit tous les chiffres.

14. **Les ordinaux** (`spellOrdinal`) placent `faha` devant les mots du nombre cardinal : `3` →
    `fahatelo`, `10` → `fahafolo`. Devant une voyelle, c’est `fah` : `4` → `fahefatra`, `6` →
    `fahenina`, `1000` → `faharivo`. `1` se dit `voalohany` ; un 1 à l’intérieur d’un nombre plus
    grand prend `fah` comme les autres : `11` → `fahiraika ambin'ny folo`, `21` →
    `fahiraika amby roapolo`. L’entrée est un nombre entier à partir de 1, ou un texte de chiffres
    (règle 13 sans virgule). L’option `system` s’applique.

15. **Relire les mots** (`parseWords`, `safeParseWords`, `tryParseWords`) redonne le nombre que
    `spell` écrit avec ces mots, dans l’un ou l’autre système : `roa arivo` → `2000`.
    - La casse, les espaces, les apostrophes typographiques et les anciennes graphies `ambin' ny`
      et `amby ny` n’ont pas d’importance. Tout le reste doit être exactement ce que `spell`
      écrit : `dimy amby roanjato` (ce n’est pas ainsi que s’écrit 205) donne `INVALID_FORMAT`.
    - Un texte de plus de 4096 caractères (`limits.maxWordsLength`) donne `INVALID_FORMAT`.
    - La partie entière et les décimales sont lues chacune jusqu’à 15 chiffres
      (`limits.maxReadDigits`), soit moins d’un million de milliards. Les valeurs plus grandes
      donnent `OUT_OF_RANGE` : à partir de là, quelques locutions sont ce que `spell` écrit pour
      deux nombres (`dimy amby roapolo tapitrisa lavitrisa` désigne à la fois 25 000 000 000 000 000
      et 20 000 005 000 000 000), et le lecteur ne devine jamais.
    - Une valeur numérique qui ne peut pas contenir le résultat exactement donne
      `PRECISION_LOSS`, jamais une valeur arrondie ; `{ as: 'text' }` donne à la place les
      chiffres décimaux exacts.

16. **Relire un ordinal** (`parseOrdinal`, `safeParseOrdinal`, `tryParseOrdinal`) redonne le nombre
    entier que `spellOrdinal` écrit avec ces mots, dans l’un ou l’autre système : `fahatelo` →
    `3`, `voalohany` → `1`, `fahiraika amby roapolo` → `21`. Comme à la règle 15 : la casse et les
    espaces n’ont pas d’importance, tout ce que `spellOrdinal` n’écrirait pas donne
    `INVALID_FORMAT`, et l’option `as` et `PRECISION_LOSS` fonctionnent de la même façon.

17. **Les options** sont vérifiées par leur nom : une option qui n’existe pas
    (`{ systm: 'standard' }`) donne `INVALID_TYPE`, elle n’est jamais ignorée. Un texte saisi ignore
    les espaces avant et après (`2026`).

## Erreurs

| Entrée                                                    | Code             |
| --------------------------------------------------------- | ---------------- |
| Ni un nombre ni un texte, `NaN`, `Infinity`               | `INVALID_TYPE`   |
| Texte qui n’est pas un décimal simple (règle 13)          | `INVALID_FORMAT` |
| Un `system` autre que les deux de la règle 12             | `INVALID_TYPE`   |
| En dessous de 0 (de 1 pour `spellOrdinal`)                | `OUT_OF_RANGE`   |
| Au-dessus du plus grand entier exact du portage           | `OUT_OF_RANGE`   |
| `spellOrdinal` : un nombre avec des décimales             | `INVALID_TYPE`   |
| `parseWords` : pas du texte, ou un `as` inconnu           | `INVALID_TYPE`   |
| `parseWords` : des mots que `spell` n’écrit pas           | `INVALID_FORMAT` |
| `parseWords` : plus de 15 chiffres                        | `OUT_OF_RANGE`   |
| `parseWords` : un nombre ne peut pas contenir le résultat | `PRECISION_LOSS` |

La spécification ne fixe aucun maximum. Pour les valeurs numériques, un portage s’arrête là où son
type entier cesse d’être exact (un texte décimal n’a pas cette limite) :

| Portage    | Plus grande entrée                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| JavaScript | `Number.MAX_SAFE_INTEGER` (9 007 199 254 740 991)                                                             |
| PHP        | `PHP_INT_MAX` (9 223 372 036 854 775 807, en 64 bits) pour `fromInt` ; 9 007 199 254 740 991 pour `fromFloat` |

Les vecteurs communs restent dans la limite de 9 007 199 254 740 991, pour que chaque portage les
exécute tous.

## Sources

- `amby` jusqu’à 199 et `sy` à partir de 200 (règle 4) : Peace Corps Madagascar, _Malagasy Language
  Lessons_ : « amby is used to connect numbers with one digit to two and three digits until 199.
  Sy is used after 199 and more. »
  <https://files.peacecorps.gov/multimedia/audio/languagelessons/madagascar/MG_Malagasy_Language_Lessons.pdf>.
- `sy` entre les groupes et les centaines d’un nombre plus grand (`7 495` →
  `dimy amby sivifolo sy efajato sy fito arivo`), `arivo lavitrisa` et `alina lavitrisa` :
  Wikipédia en malgache, [Fanisana amin' ny teny malagasy](https://mg.wikipedia.org/wiki/Fanisana_amin'_ny_teny_malagasy)
  et [Tapitrisa](https://mg.wikipedia.org/wiki/Tapitrisa) (`Valopolo amby roanjato tapitrisa`,
  280 000 000, un décompte relié par `amby`, comme dans l’entrée `tapitrisa` du dictionnaire).
- Ordinaux (règle 14) : entrées du dictionnaire [voalohany](https://malagasyword.org/bins/teny2/voalohany)
  et [faha](https://malagasyword.org/bins/teny2/faha) (« Before vowels fah- only is added » ;
  « This prefix may be added to all except iray »), et tableau des ordinaux de
  [mylanguages.org](https://mylanguages.org/malagasy_numbers.php).
- Assimil, _Le malgache de poche_ (2000), tel que cité par Languages and Numbers :
  <https://www.languagesandnumbers.com/how-to-count-in-malagasy/en/mlg/>. Chiffres, dizaines,
  centaines, `ambin'ny`, et les exemples `348` et `2 586`.

- Dictionnaire malgache et encyclopédie de Madagascar (J.-M. de La Beaujardière, conseillers
  linguistiques I. Paul, H. Razanarisoa, B. S. Ralalaoherivony, L. Koziol) :
  - Tableau des nombres : <https://malagasyword.org/bins/manisa>
  - Entrées `amby`, `iraika`, `aotra`, `alina`, `hetsy`, `tapitrisa`, `lavitrisa`, `faingo` :
    `https://malagasyword.org/bins/teny2/<mot>`
- Exemples `2026` et `3.14` : README du paquet LaTeX `malagasy-numberwords` (CTAN, 2026),
  <https://ctan.org/pkg/malagasy-numberwords>.
- Exemples `18.3` et `0.008` : README du paquet npm `tanisa`,
  <https://unpkg.com/tanisa@1.2.0/README.md>.
- Système traditionnel (règle 12) : les noms de 10⁷ à 10¹⁵ et la règle `faharoa` viennent de
  Languages and Numbers (qui cite Assimil), ci-dessus. Un chiffre par nom, reliés par `sy`, du
  plus petit au plus grand : l’exemple 12 345 678 901 de `tanisa` 1.1.3,
  <https://unpkg.com/tanisa@1.1.3/README.md>, et la bibliothèque PHP `phanisana`, qui déduit
  aussi 10¹⁶ à 10¹⁸,
  <https://github.com/mamyraoby/phanisana/blob/main/src/Enum/Dictionary.php>.

## En attente d’une source ou d’un expert

Ces points restent hors des données tant qu’une source ne les tranche pas, ou qu’un expert de la
langue malgache ne les a pas relus.

- Rien n’est en attente. Les nombres négatifs n’ont pas été ajoutés (règle 11) : Wikipédia en
  malgache les définit comme des nombres `latsaky ny aotra` (« en dessous de zéro »,
  [Isa miiba](https://mg.wikipedia.org/wiki/Isa_miiba)) mais n’en écrit aucun en lettres.

## Désaccords enregistrés

- **Graphie de deux noms traditionnels (règle 12).** `phanisana` écrit `tsipesimpesina` (10¹¹)
  et `tsitanoanoa` (10¹³) ; Languages and Numbers (Assimil) écrit `tsipesimpesenina` et
  `tsihitanoanoa`. Les données suivent Assimil, la référence du projet, y compris dans
  `tsipesimpeseninafaharoa` (10¹⁸), qui en est déduit. Décidé par les mainteneurs le 2026-11-27.
- **`sy` à partir de 200 (règle 4).** Les leçons du Peace Corps emploient `sy` après 199. Assimil
  écrit `348` → `valo amby efapolo amby telonjato` et Wikipédia en malgache `239` →
  `sivy amby telopolo amby roanjato` (`amby` en dessous de 1000). Les données suivent la règle du
  Peace Corps, qui correspond aussi à `2 586` et `7 495`. Décidé par les mainteneurs le 2026-11-27.
- **`amby` dans un décompte (règles 4 et 6).** L’entrée `tapitrisa` du dictionnaire et Wikipédia
  en malgache écrivent `valopolo amby roanjato tapitrisa` (280 000 000). Les données relient toutes
  les parties d’un décompte par `amby`, de sorte que `201 000 000` (`iraika amby roanjato
tapitrisa`) et `200 000 001` (`iray sy roanjato tapitrisa`) restent distincts. Décidé par les
  mainteneurs le 2026-11-27.
- **Ordinaux devant une voyelle (règle 14).** mylanguages.org écrit `fahaenina` et `fahaefatra` ;
  l’entrée `faha` du dictionnaire n’ajoute que `fah` devant une voyelle. Les données suivent le
  dictionnaire : `fahenina`, `fahefatra`. Le même tableau écrit le 12e et le 13e
  `faha-roapolo` et `faha-telopolo` (les formes du 20e et du 30e) et répète le 16e pour le 18e ;
  ces lignes ne sont pas utilisées.
- **`ambin'ny` ou `ambin' ny`.** Le dictionnaire écrit `ambin' ny` ; Assimil et l’écriture courante
  emploient `ambin'ny`. Depuis la spécification 0.3.0, les données suivent `ambin'ny`, avec une
  apostrophe ASCII (Assimil imprime une apostrophe typographique `’`).
- **`isa` ou `iray` pour 1.** Le tableau des nombres du dictionnaire donne `isa` (la forme du
  décompte) ; son entrée `iray` donne `iray` comme l’adjectif « un », qui est la forme employée
  dans les phrases et chez Assimil. Les données suivent `iray`.
- **`iray alina` ou `alina`.** Le tableau des nombres du dictionnaire et Assimil donnent les mots
  nus (`alina`, `hetsy`, `tapitrisa`, `lavitrisa`). Depuis la spécification 0.4.0, les données
  écrivent `iray` devant tous les groupes sauf `arivo`, comme dans l’usage courant et les manuels.
  Décidé par les mainteneurs le 2026-11-25.
- **Décomptes de 1000 et plus devant `lavitrisa` (règle 6).** Wikipédia en malgache écrit
  `arivo lavitrisa` (1 000 000 000 000) et `alina lavitrisa` (10 000 000 000 000) : le décompte
  est un nombre de n’importe quelle taille. Les données font de même, avec `iray` devant `alina`
  (règle 7) : `iray alina lavitrisa`.
- **Zéros initiaux après `faingo` (règle 9).** `tanisa` lit chacun comme `aotra` (`0.008` →
  `aotra faingo aotra aotra valo`). Le guide de `malagasy-numberwords` signale comme limite connue
  que `3,05` peut être lu comme `5` au lieu de zéro puis cinq. Les données suivent `tanisa`, de
  sorte que `1.05` et `1.5` restent différents. Décidé par les mainteneurs le 2026-11-26.
- **Les millions en premier.** Certains textes placent les millions en premier (`dimy tapitrisa sy …`).
  Le dictionnaire et Assimil lisent tout nombre de la plus petite partie vers la plus grande ; les
  données les suivent.
- **Ancien `roa amby ny folo` (12).** Les entrées `amby` et `lavitrisa` citent cette forme plus
  ancienne ; Assimil mentionne aussi `amby ny`. Les données emploient `ambin'ny`.
