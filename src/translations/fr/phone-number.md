# phone-number: Numéros de téléphone malgaches

Lit, vérifie et met en forme les numéros de téléphone malgaches (+261), quelle que soit la façon dont ils sont écrits, et retrouve leur opérateur.

## Règles

1. **Un numéro compte 9 chiffres significatifs** après `+261` : un code d'opérateur de 2 chiffres,
   puis 7 autres chiffres.
2. **Écritures acceptées** pour un même numéro, `34 12 345 67` :
   `034 12 345 67`, `+261 34 12 345 67`, `00261 34 12 345 67`, `261 34 12 345 67`,
   `34 12 345 67`.
   - `0` est le préfixe national et `00` le préfixe international.
   - Les espaces (y compris insécables et autres espaces Unicode), `-`, `.`, `(` et `)` sont
     ignorés. Un `+` n'est permis qu'en premier caractère.
   - Un `(0)` écrit juste après l'indicatif du pays est ignoré : `+261 (0)34 12 345 67` est
     le même numéro que `+261 34 12 345 67`.
   - Tout autre caractère (lettres, `_`, chiffres en pleine largeur) donne `INVALID_FORMAT`.
   - Les 9 chiffres significatifs ne commencent jamais par `0` : `034 12 345 6` (un chiffre de
     moins) donne donc `INVALID_FORMAT`. Il n'est pas lu comme un numéro de 9 chiffres avec l'opérateur `03`.
   - Une saisie de plus de `plan.maxInputLength` (32) caractères donne `INVALID_FORMAT` : la
     lecture ne traite jamais un texte de longueur illimitée.
3. **Les codes d'opérateur de 30 à 39 sont des numéros de mobile.** Codes attribués :

   | Code | Opérateur                           | Attribué le  |
   | ---- | ----------------------------------- | ------------ |
   | 32   | Orange Madagascar                   | plan de 2013 |
   | 33   | Airtel Madagascar                   | plan de 2013 |
   | 34   | Yas Madagascar (anciennement Telma) | plan de 2013 |
   | 35   | Airtel Madagascar                   | 22 juin 2026 |
   | 36   | Yas Madagascar (anciennement Telma) | 2026         |
   | 37   | Orange Madagascar                   | 21 oct. 2022 |
   | 38   | Yas Madagascar (anciennement Telma) | 21 oct. 2022 |
   | 39   | Blueline (MVNO)                     | 21 août 2013 |

   **Les codes de 20 à 29 sont des lignes fixes** (plan de 2013) : `20` est le réseau fixe de Yas
   (Telecom Malagasy) et `22` le réseau VSAT de Gulfsat Madagascar. Après `20` vient un chiffre
   de zone (2 et 4 pour Antananarivo, 5 Toamasina, 6 Mahajanga, 7 Fianarantsoa, 8 Antsiranana,
   9 Toliara), puis 6 chiffres d'abonné. Pour un numéro géographique, la ville est indiquée quand
   le plan la précise (`020 53 …` → Toamasina) ; sinon son `area` vaut `null`. Un numéro bien formé
   avec tout autre code, ou un numéro en `20` dont la zone n'est pas dans le plan, donne
   `UNKNOWN_OPERATOR`.

4. **Formats** (`formatPhone`) :

   | Format          | Résultat pour `0341234567` |
   | --------------- | -------------------------- |
   | `e164`          | `+261341234567`            |
   | `international` | `+261 34 12 345 67`        |
   | `national`      | `034 12 345 67`            |

   Tout autre nom de format donne `INVALID_TYPE`.

5. **L'entrée** est un texte, ou un nombre entier lu comme la suite de ses chiffres : un numéro de
   téléphone enregistré comme un nombre perd son `0` initial, donc `341234567` équivaut à
   `+261 34 12 345 67`. Tout autre type donne `INVALID_TYPE` pour `parsePhone` et `formatPhone` ;
   `isValidPhone` ne lève jamais d'exception et renvoie `false`. Une implémentation accepte aussi la
   valeur que son propre `parsePhone` a renvoyée (un numéro déjà lu) partout où un numéro est attendu :
   on peut ainsi lire un numéro une seule fois, puis le mettre en forme autant de fois que nécessaire.
6. **Saisie dans un champ** (`formatPhoneInput`) : le texte déjà saisi, regroupé comme le fait
   `formatPhone`. Seuls les chiffres et un `+` au début sont conservés. Un texte qui commence par
   `+261` est au format international (`+261 34 12`), un texte qui commence par `0` est au format
   national (`034 12`), et dans les autres cas les chiffres forment le numéro national (`34 12`).
   Au plus 9 chiffres nationaux sont conservés. La fonction ne lève jamais d'exception, ne vérifie
   jamais l'opérateur, et une saisie vide donne `''`.

## Valeur obtenue après lecture

```yaml
e164: '+261341234567'
nationalNumber: '341234567'
operator: yas
type: mobile # or fixed
area: null # for a geographic fixed number: { name: Toamasina, province: Toamasina }
```

## Sources

- UIT, plan national de numérotation de Madagascar (+261), avis de l'OMERT
  (27.VIII.2013, 21.VIII.2013) et de l'ARTEC (21.X.2022) :
  <https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200007F0002PDFF.pdf>
- ARTEC, Plan national de numérotation : <https://www.artec.mg/plan-national-de-numerotation/>
  (indique 32 Orange, 33 Airtel, 34 et 38 Telma ; la page ne s'est pas chargée en HTTPS lors de la
  vérification du 2026-11-23, en raison d'une erreur de certificat).
- Préfixe 35 (Airtel Madagascar), numéros en vente depuis le 22 juin 2026 : TechAfrica News,
  <https://techafricanews.com/2026/06/22/airtel-madagascar-launches-new-035-prefix-to-support-network-growth/>
  (également relayé par CapMad et Telecompaper). Pas encore dans le dossier de l'UIT.
- Préfixe 36 (Yas Madagascar) : annonce sur la page Facebook officielle de l'opérateur (« Tonga ny
  préfixe 036, manampy ny 034 sy 038 »),
  <https://www.facebook.com/YasMadagasikara/posts/-vaovao-ao-aminny-yas-madagascar-tonga-ny-pr%C3%A9fixe-036-manampy-ny-034-sy-038-1-00/1405609748336274/>.
  Pas encore dans le dossier de l'UIT.
- Lignes fixes, zones et villes : le plan du 27.VIII.2013 du document de l'UIT ci-dessus.
- Telma est devenu Yas Madagascar le 26 novembre 2024 : L'Express de Madagascar,
  <https://www.lexpress.mg/2024/11/telephonie-mobile-telma-change-de-nom.html>.
  L'identifiant d'opérateur est passé de `telma` à `yas` dans la spécification 0.6.0.

## Désaccords enregistrés

- **Regroupement des chiffres du 39.** L'avis de 2013 sur Blueline écrit `+261 39 XXX XXXX` ; le plan de
  2013 et l'avis de 2022 écrivent `+261 3X XX XXX XX`. Les données utilisent le regroupement
  2-2-3-2 pour tous les opérateurs, afin qu'un même numéro s'écrive toujours de la même façon.
- **Le 39 est-il encore en service ?** Le dossier de l'UIT ne retire pas le 39. Tant qu'aucun retrait
  officiel n'est publié, les données le conservent.
- **Le 37 sur la page de l'ARTEC.** La page web de l'ARTEC ne mentionne pas le 37, alors que l'avis
  de l'UIT du 21 oct. 2022 l'attribue à Orange Madagascar. Les données suivent l'avis de
  l'UIT, qui est le plus récent et le plus formel.

## Décisions enregistrées

- **Saisie tolérante (règles 2 et 5).** Le 2026-12-02, le chef de projet a demandé que les
  développeurs n'aient aucun code de nettoyage à écrire : un `(0)` après l'indicatif du pays est
  ignoré, et un nombre entier est lu comme la suite de ses chiffres. Les autres règles de saisie
  restent inchangées.
