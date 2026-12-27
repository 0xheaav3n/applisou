# Générer une planche de tenues et d'objets pour Come Back

Ce guide sert à préparer une planche d'idées (dessinée à la main, dans Figma, ou avec un générateur d'images). Je reprends ensuite chaque objet retenu et je le redessine en vectoriel pour le jeu : la planche n'a pas besoin d'être parfaite, elle doit surtout être claire.

## 1. Ce qu'on attend de la planche

- **Une seule catégorie par planche** : chapeaux, tenues, accessoires, sacs ou objets tenus. Ça évite les mélanges d'échelle.
- **Grille de 3 × 3** (9 objets), chaque objet seul dans sa case, centré, vu **de face**.
- **Fond blanc uni ou crème uni** (#FBF4E4), aucune scène, aucun décor.
- **Aucun texte** dans l'image (les générateurs écrivent mal) : les noms, je les mets moi-même.
- **Format carré**, au moins 1024 × 1024 px (idéal 2048 × 2048).
- **Pas de personnage** dans les cases : l'objet seul. Pour vérifier qu'il va à Come Back, pose-le ensuite sur `come-back-1000px.png` (voir `LISEZMOI.md`).

## 2. Le style à respecter

Regarde `../captures/objets-seuls.png` : c'est la référence.

- Illustration **plate et douce**, formes **simples et arrondies**, style « jeu mobile mignon ».
- **Un léger dégradé** du haut (plus clair) vers le bas (plus foncé), et une petite ombre douce : pas de rendu 3D, pas de texture réaliste, pas de photo.
- **Pas de gros contour noir**. Les détails sont faits par des couleurs plus foncées de la même teinte (coutures, plis, boucles).
- **Peu de détails** : l'objet doit se reconnaître à 60 px de large. Si un détail disparaît en tout petit, on l'enlève.
- **Proportions « chibi »** : chapeaux un peu trop grands, objets tenus trapus et lisibles.

### Palette du jeu (clair → moyen → foncé)

| Matière | Clair | Moyen | Foncé |
|---|---|---|---|
| Or | #FCE7A2 | #E8BC52 | #A97C22 |
| Cuir | #B8875A | #8A5A35 | #5A3920 |
| Bleu-vert | #79BDB6 | #4E8C88 | #2F5E5A |
| Rouge | #E8857A | #C4574A | #8A372E |
| Marine | #4A5880 | #283250 | #141A2C |
| Crème | #FFFFFF | #FAF3E6 | #DCCDB2 |
| Tweed | #A6967B | #7A6A55 | #4E4334 |
| Paille | #FBEBB6 | #EBCB7C | #C29A4E |
| Kaki | #E2BD8E | #C99C6B | #93693E |
| Violet | #7D81C6 | #4A4E8C | #2B2E5E |
| Acier | #F4F6F9 | #B9BFC9 | #767C87 |
| Vert | #6AAE7C | #3F6B4E | #24402E |
| Jaune | #FBE07E | #EDBE44 | #BC8A1E |
| Encre | #57534B | #2A2925 | #121110 |
| Orange | #F5B07E | #E08A52 | #A85A2A |
| Verre | #E9F4F7 | #BBD9E2 | #86AFBE |

## 3. Règles par catégorie

- **Chapeaux** : vus de face, posés comme sur une tête ronde et large. Le bord du chapeau est plus large que la tête. Prévoir que les deux oreilles de Come Back passent devant ou soient cachées (capuche, casque).
- **Tenues** : un vêtement **court et large** pour un corps rond de poney vu de face (poitrail et ventre), comme un petit gilet ou une cape. Pas de manches longues ni de pantalon : les jambes restent visibles.
- **Accessoires** : autour du cou (écharpe, nœud, médaille, collier) ou sur les yeux (lunettes). Petits et simples.
- **Sacs** : vus de face, ils seront portés sur le dos, un peu de côté.
- **Objets tenus** : un objet vertical ou en diagonale, avec un manche ou une poignée bien visible (c'est là que Come Back le tient).

## 4. Interdits

- Aucun personnage, costume, arme, logo ou objet reconnaissable d'un **film, d'une série, d'un jeu ou d'une marque** (pas de sabre laser, pas d'armure de méchant connu, pas de combinaison de héros de dessin animé, pas de chapeau de sorcier d'une saga célèbre…).
- Pas de drapeau ni de symbole politique ou religieux.
- Rien d'effrayant ou de violent : les « armes » deviennent des objets de fête ou de voyage.

## 5. Idées qui collent à l'univers du jeu

Le jeu, c'est un voyage en anglais avec un poney, de la Bretagne à la Californie, en passant par l'Irlande, le Pays de Galles, l'Écosse et l'Angleterre, et la vie d'écurie.

- **Écurie et concours** : bonnet de concours (sur les oreilles), tapis de selle à liseré, couverture d'hiver écossaise, licol en corde, brosse de pansage, seau de carottes, cravache de concours, fer à cheval porte-bonheur.
- **Voyage** : pull irlandais à torsades, ciré de pêcheur breton, béret de marin à pompon, chapeau de paille du bayou, casquette de marin de Belfast, plaid des Highlands, parapluie anglais, carte routière, appareil photo de voyage, valise à étiquettes.
- **Saisons** : bonnet de neige, couronne de feuilles d'automne, chapeau de pluie, lunettes de soleil, écharpe de laine.

## 6. Prompt prêt à copier (en anglais, les générateurs le comprennent mieux)

Remplace ce qui est entre crochets.

```
A clean game item sprite sheet, 3x3 grid, 9 separate [CATEGORY: hats / short pony vests and capes / neck accessories / small backpacks / handheld objects], each item alone and centered in its own square cell, front view, on a plain solid cream background (#FBF4E4), no characters, no text, no labels.
Items: [1. ..., 2. ..., 3. ..., 4. ..., 5. ..., 6. ..., 7. ..., 8. ..., 9. ...].
Style: cute flat vector illustration for a cozy mobile game, simple rounded shapes, soft top-to-bottom gradient and a soft small shadow, no thick black outlines, details drawn with darker shades of the same colour, minimal detail so each item reads at 60 pixels, slightly oversized chibi proportions.
Colour palette: warm leather browns (#B8875A, #8A5A35), gold (#E8BC52), teal (#4E8C88), brick red (#C4574A), navy (#283250), cream (#FAF3E6), straw (#EBCB7C), forest green (#3F6B4E).
Original designs only, not based on any film, game, brand or existing character.
```

**À ajouter en « negative prompt » si l'outil le permet :**

```
text, letters, watermark, logo, character, person, animal, horse, background scene, photo, realistic, 3D render, thick black outline, busy texture, cropped items, overlapping items
```

### Exemple rempli (chapeaux d'écurie)

```
Items: 1. a navy show-jumping ear bonnet with gold trim, 2. a knitted cream Aran-style beanie with a pompom, 3. a yellow fisherman's rain hat, 4. a straw sun hat with a red ribbon, 5. a tweed flat cap, 6. a crown of autumn leaves, 7. a teal winter beanie with ear flaps, 8. a riding helmet with a velvet cover, 9. a Breton sailor beret with a red pompom.
```

## 7. Ce que tu me renvoies

- La planche (PNG ou JPG).
- Pour chaque objet que tu gardes : **numéro de la case**, **nom en français**, **catégorie**, **comment l'obtenir** (boutique avec un prix de 60 à 400 pièces, succès, niveau, saison ou étape du voyage) et **une phrase de description**.

Je redessine ensuite chaque objet en vectoriel aux couleurs du jeu, je le règle sur Come Back et je t'envoie une capture avant de le mettre dans le jeu.
