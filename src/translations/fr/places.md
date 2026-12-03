# places: Divisions administratives de Madagascar

Trouve, liste et recherche les régions, districts, communes et fokontany de Madagascar à partir de leur code.

## Règles

1. **Quatre niveaux.** Une région a un code de 4 caractères (`MG11`), un district de 7
   (`MG11102`), une commune de 10 et un fokontany de 13. Chaque code commence par celui de son
   parent : la hiérarchie n’a donc besoin d’aucune table à part.
2. **Un code** est `MG` suivi de chiffres. Les lettres sont lues dans n’importe quelle casse et
   les espaces autour du code sont ignorés. Tout autre caractère, ou une longueur qui n’est
   pas l’une des quatre, donne `INVALID_FORMAT`. Un code bien formé mais absent de la liste
   donne `UNKNOWN_PLACE`.
3. **`listPlaces` sans parent** renvoie les régions. Un fokontany n’a pas d’enfants : le
   résultat est une liste vide.
4. **La recherche** normalise les deux côtés : la casse, les accents, et `-`, `'`, `.`, `/`, `(`,
   `)` sont lus comme une espace. Un lieu correspond quand son nom normalisé contient le texte
   normalisé. Les résultats sont classés : le nom est égal au texte, puis le nom commence par
   le texte, puis le texte commence un mot du nom, puis le texte se trouve ailleurs dans le nom.
   À rang égal, le nom le plus court passe en premier, puis le code le plus petit. Les
   `maxSearchResults` premiers sont renvoyés. Si rien n’est trouvé, le résultat est une liste vide,
   pas une erreur.
5. **Limites** (dans `data.yaml`) : un texte d’au plus `maxInputLength` caractères, comptés en
   points de code Unicode (ni en octets, ni en unités UTF-16) ; un texte de recherche d’au moins
   `minSearchLength` caractères. Un `level` inconnu donne `INVALID_FORMAT`.
6. **Stockage.** `data.yaml` écrit les régions, les districts et les communes sous la forme
   `[code, nom]`, et les fokontany commune par commune : une liste de noms est numérotée `001`,
   `002`, ... et une table donne les numéros quand ils ne se suivent pas (138 communes). Un
   portage peut garder à part les fokontany de chaque région et les charger à la demande ; les
   vecteurs supposent que toutes les régions sont chargées. C’est ce que fait JavaScript : ses
   fonctions connaissent les régions, les districts et les communes, et `loadPlaces` ajoute les
   fokontany des régions qu’elle lit, avec les mêmes fonctions sur le résultat.
7. **Les noms sont conservés tels que publiés.** Beaucoup de fokontany portent le même nom
   (`Tanambao`) : l’identité d’un lieu est son code, jamais son nom.
8. **Options de recherche.** `options` est un objet dont les clés sont `level` et `within` ; toute
   autre clé donne `INVALID_FORMAT`, et une valeur qui n’est pas un objet donne `INVALID_TYPE`. Un
   langage à arguments typés, comme PHP, n’a ni option ni niveau inconnu à refuser. `within` est
   un code de lieu, lu comme le lit `findPlace`, et ne garde que les lieux situés en dessous : un
   lieu n’est pas en dessous de lui-même, et un niveau qui n’est pas en dessous du code ne trouve
   rien, ce qui donne une liste vide. Un code qui n’est pas du texte donne `INVALID_TYPE`, un code
   mal formé `INVALID_FORMAT`, un code inconnu `UNKNOWN_PLACE`. `level` et `within` se combinent.
9. **`formatPlace`** écrit le nom du lieu, puis le nom de chacun de ses parents jusqu’à la
   région, reliés par `pathSeparator` (dans `data.yaml`) : `Antananarivo Avaradrano, Analamanga`.
   Ses erreurs sont celles de `findPlace`.
10. **Points et surfaces.** Chaque lieu a un point et une surface, tirés des points et des
    surfaces du COD-AB (`geo` dans `data.yaml`) : la latitude et la longitude en degrés,
    arrondies à 5 décimales (environ 1 m), la surface en km² arrondie à 2 décimales. Le point
    est celui que le jeu de données publie pour le lieu ; c’est un point de repère, pas la preuve
    que le lieu le contient.
11. **`locatePlace`** lit le code comme le fait `findPlace` et en a les erreurs.
12. **`distanceBetween`** lit les deux codes comme le fait `findPlace`. La distance est la
    distance orthodromique (formule de haversine) entre les deux points, sur une sphère de rayon
    `earth.radiusKm`, en km, arrondie à `earth.distanceDecimals` décimales. Un lieu est à `0` de
    lui-même.
13. **`nearestPlace`** renvoie le lieu du `level` demandé dont le point est le plus proche du
    point donné, selon la distance de la règle 12 avant arrondi ; en cas d’égalité, le code le
    plus petit l’emporte. Cette fonction répond « le point le plus proche », pas « le lieu qui
    contient le point » : près d’une limite, le lieu qui contient le point peut être un autre.
    Les contours ne font pas partie de cette version. Vérifications, dans cet ordre : la
    latitude et la longitude doivent être des nombres finis et `level` du texte, sinon
    `INVALID_TYPE` ; `level` doit être l’un des quatre, sinon `INVALID_FORMAT` ; la latitude doit
    être comprise entre -90 et 90 et la longitude entre -180 et 180, sinon `OUT_OF_RANGE` ; et le
    point doit se trouver dans `bounds` (des degrés entiers autour de Madagascar), sinon
    `OUT_OF_RANGE` : un point à Paris ne reçoit donc jamais un lieu malgache.

## Erreurs

| Entrée                                                        | Code             |
| ------------------------------------------------------------- | ---------------- |
| Pas du texte (et pas rien, pour `listPlaces`)                 | `INVALID_TYPE`   |
| Vide, trop long, mauvaise forme, niveau ou option inconnu     | `INVALID_FORMAT` |
| Code bien formé mais absent de la liste                       | `UNKNOWN_PLACE`  |
| Latitude ou longitude hors limites, ou point hors de `bounds` | `OUT_OF_RANGE`   |

## Sources

- OCHA COD-AB Madagascar, jeu de données HDX `cod-ab-mdg`, CC BY-IGO : <https://data.humdata.org/dataset/cod-ab-mdg>
  (24 régions, 120 districts, 1 645 communes, 17 465 fokontany, vérifié le 2026-12-03). C’est un
  jeu de référence humanitaire des Nations unies, pas une liste publiée par le gouvernement
  malgache : le module ne le qualifie jamais d’« officiel ».

## Décisions enregistrées

- 2026-12-03 : les coordonnées et les surfaces viennent des points et des colonnes de surface du
  COD-AB v01, conservées à 5 et 2 décimales. `bounds` est l’étendue de tous les points (latitude de
  -25,6 à -12,0, longitude de 43,2 à 50,5) arrondie à l’extérieur en degrés entiers. Les distances
  utilisent une sphère au rayon terrestre moyen de 6371,0088 km. Les contours, les chefs-lieux de
  région et les anciennes provinces (faritany) sont laissés à une version ultérieure.
- 2026-12-03, chef de projet : le COD-AB est la référence et reste la seule source de données. Un
  formulaire affiche et enregistre des noms, pas des codes ; le code est conservé parce que 337
  fokontany s’appellent `Tanambao` et que le code est le seul moyen de les distinguer. Une liste
  officielle de l’INSTAT ou du ministère de l’Intérieur remplacerait les données sans changer l’API.
- Les codes postaux et l’ordre d’écriture d’une adresse postale ne font pas partie de ce module :
  aucune source officielle n’a encore été trouvée. Question ouverte, en attente du chef de projet.

## Désaccords enregistrés

- Le jeu de données précise que les niveaux 2 à 4 ont pu changer depuis sa dernière révision
  (mars 2024). Des sources commerciales comptent 22 régions, 114 districts et 1 578 communes. Le
  COD-AB est retenu comme unique référence.
- CENI, nombre d’électeurs par fokontany au 1er août 2023 (<https://www.ceni-madagascar.mg/wp-content/uploads/2023/08/NOMBRE-DES-ELECTEURS-PAR-FOKONTANY-DU-01-AOUT-2023.pdf>,
  vérifié le 2026-12-03) : 22 régions, 116 districts, 1 653 communes et 19 340 fokontany, avec des
  noms seulement et aucun code. C’est un registre électoral, pas une liste de divisions, et il est
  antérieur à la région Ambatosoa. Seuls 10 822 des 17 465 chemins de noms du COD-AB y figurent, en
  partie parce que les mêmes noms s’y écrivent autrement (chiffres romains au lieu d’ordinaux, par
  exemple). L’écart de 1 875 fokontany reste ouvert : le COD-AB est peut-être incomplet, ou les deux
  sources ne comptent peut-être pas de la même façon.
