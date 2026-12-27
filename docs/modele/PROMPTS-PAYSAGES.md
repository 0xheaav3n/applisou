# Prompts : les 11 paysages d'étapes

Chaque image sert deux fois : en **bandeau de l'étape** et en **carte postale de l'album**. Come Back et le texte « Greetings from… » sont ajoutés par le jeu, donc l'image ne contient **ni personnage, ni texte**.

## Réglages pour toutes les images

- **Format** : paysage 3:2, 1536 × 1024 px (je la réduis à 1200 × 800).
- **Fichier** : WebP ou JPG, moins de 250 Ko, nommé comme indiqué (ex. `carte-gilford.webp`).
- **Composition** :
  - le **tiers bas à droite** reste un sol calme (herbe, chemin, quai) : Come Back s'y pose ;
  - le **coin bas à gauche** reste simple et un peu sombre : le nom du lieu s'y écrit en blanc ;
  - le monument ou le paysage principal est au **centre ou en haut**.
- **Même style partout** : colle toujours le bloc « Style » au début, puis la scène, puis le bloc « À éviter ».
- Génère 3 ou 4 versions par lieu et garde la plus lisible en petit.

### Bloc « Style » (à coller au début de chaque prompt)

```
Cozy storybook illustration, soft gouache and watercolour texture, warm golden afternoon light, gentle pastel palette with sage green, warm cream, soft teal and terracotta, simple rounded shapes, clean readable silhouettes, slight paper grain, calm and inviting mood, wide landscape view, 3:2 format.
Composition: main landmark in the centre or upper half; the lower right third is a calm empty foreground of grass or path; the lower left corner is simple and slightly darker.
```

### Bloc « À éviter » (à coller à la fin, ou dans le champ « negative prompt »)

```
No people, no animals in the foreground, no horse, no text, no letters, no signs with writing, no logos, no watermark, no border, no frame, no photo realism, no 3D render, no harsh shadows, no clutter.
```

## Les 11 scènes

### 1. La Chapelle-des-Fougeretz (Bretagne) — `carte-bretagne.webp`
```
Breton countryside just north of Rennes, France: green bocage fields bordered by hedgerows and old oak trees, a small village with granite and schist stone houses and dark slate roofs, a simple church spire in the distance, a quiet paddock with a white wooden fence and a small wooden stable in the middle ground, soft clouds, hydrangeas by a stone wall.
```

### 2. Gilford (Irlande du Nord) — `carte-gilford.webp`
```
Gilford, a small village in County Down, Northern Ireland: the River Bann flowing gently through green fields, a large old red-brick Victorian linen mill with a tall chimney on the riverbank, a stone bridge, rows of small terraced houses, a tidy stable yard with a white fence in the foreground, rolling hills, soft Irish clouds.
```

### 3. Belfast (Irlande du Nord) — `carte-belfast.webp`
```
Belfast Titanic Quarter at golden hour: the angular silver star-shaped museum building on the waterfront, two giant yellow shipyard gantry cranes in the background, the River Lagan reflecting the sky, a wide quay with bollards in the foreground, a few seagulls.
```

### 4. L'Ouest irlandais (Doolin, Wild Atlantic Way) — `carte-ouest-irlandais.webp`
```
West coast of Ireland near Doolin, County Clare: tall dark sea cliffs rising above the Atlantic in the distance, a lane of small colourful cottages with thatched and slate roofs, dry stone walls criss-crossing bright green fields, wildflowers, waves breaking softly on rocks, a grassy path in the foreground.
```

### 5. Cork (Irlande) — `carte-cork.webp`
```
Cork city, Ireland: the River Lee curving through town, colourful houses stacked on a hillside, the stone church tower of Shandon with its tiered pepper-pot steeple and a golden fish weathervane, the twin Gothic spires of a cathedral in the distance, an old stone bridge, a riverside walk in the foreground.
```

### 6. Le Pembrokeshire (Pays de Galles) — `carte-pays-de-galles.webp`
```
Pembrokeshire coast, Wales: a sheltered harbour at Fishguard with a white ferry by the breakwater, green clifftop coastal path lined with yellow gorse and purple heather, turquoise coves below, a small grey-stone cathedral nestled in a hollow in the distance, sheep-dotted fields, a grassy clifftop in the foreground.
```

### 7. Les Cornouailles (St Ives) — `carte-cornouailles.webp`
```
St Ives harbour, Cornwall, England: a curved sandy harbour beach at low tide with small colourful fishing boats resting on the sand, granite cottages climbing the hill, a white lighthouse on a small rocky island offshore, turquoise sea, a granite quay in the foreground.
```

### 8. Londres — `carte-londres.webp`
```
London by the River Thames: the medieval stone Tower of London with its four corner turrets, the twin-towered Victorian bascule bridge in blue and white beyond it, the river with a small boat, autumn trees along a riverside walk in the foreground, a few red deer grazing far away on a green park lawn on the left edge.
```

### 9. Les Highlands (Écosse) — `carte-ecosse.webp`
```
Scottish Highlands: a long dark loch between steep green and purple mountains, the ruins of a stone castle tower on a grassy point by the water, heather and gorse on the hillsides, soft mist on the far peaks, a few shaggy red Highland cattle far away, a heather-covered slope in the foreground.
```

### 10. La Louisiane (La Nouvelle-Orléans) — `carte-louisiane.webp`
```
New Orleans French Quarter, Louisiana: a street of pastel Creole townhouses with ornate black cast-iron balconies covered in hanging ferns and flowers, gas lamps, a white cathedral with three spires at the end of the street, warm evening light, and on the side a glimpse of a calm bayou with cypress trees draped in Spanish moss, a cobbled pavement in the foreground.
```

### 11. La Californie (Yosemite) — `carte-californie.webp`
```
Yosemite Valley, California: a huge sheer granite cliff on one side and a rounded granite dome split in half on the far end of the valley, a tall waterfall, tall pine and sequoia trees, the Merced river winding through a green meadow, warm golden light, a meadow path in the foreground.
```

## Ensuite

Envoie-moi les 11 images, même dans le désordre : le nom du fichier suffit pour que je sache à quelle étape elle va. Je les recadre, je règle la position de Come Back et du nom sur chacune, et je t'envoie une capture des bandeaux et de l'album avant toute mise en ligne.
