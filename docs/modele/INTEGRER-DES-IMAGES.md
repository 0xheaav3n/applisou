# Fournir des objets en image pour que je les intègre sans retouche

Ce guide décrit le format exact des images que tu me donnes. Si tout est respecté, je les ajoute au jeu telles quelles : je ne redessine rien, je règle seulement la taille et la position sur Come Back.

## 1. Le principe : un fichier par objet, déjà « porté »

Le plus fiable : chaque objet est dessiné **directement à sa place sur le modèle**, puis on enlève Come Back.

1. Ouvre `come-back-1000px.png` (1000 × 1000 px).
2. Ajoute l'objet sur un **calque au-dessus**, à la bonne place et à la bonne taille (voir la section 3).
3. **Masque le calque de Come Back**.
4. Exporte **seulement l'objet** en PNG **1000 × 1000 px, fond transparent**.

L'image fait donc toujours 1000 × 1000 px, avec l'objet à sa place et du vide transparent autour. Je n'ai rien à recadrer ni à déplacer : l'intégration est exacte au pixel près.

Si l'objet vient d'une planche générée, découpe-le, détoure-le, puis pose-le sur le modèle comme ci-dessus.

## 2. Format des fichiers

| Point | Exigence |
|---|---|
| Format | PNG 32 bits avec transparence (pas de JPG, pas de WebP) |
| Taille | exactement 1000 × 1000 px |
| Fond | transparent, sans halo blanc ou crème autour de l'objet |
| Ombre portée | aucune : l'ombre au sol est déjà dessinée par le jeu |
| Bords | nets et lisses, détourage propre |
| Poids | moins de 300 Ko par fichier si possible |
| Nom du fichier | minuscules, sans accents ni espaces, préfixé par le type : `chapeau-...`, `tenue-...`, `accessoire-...`, `sac-...`, `objet-...` (ex. `chapeau-bonnet-concours.png`) |

**Astuce détourage** : génère la planche sur un **fond vert uni** (#00FF00) plutôt que crème, puis enlève le vert. Les objets blancs ou crème ne disparaissent plus.

## 3. Position et taille sur le modèle de 1000 px

Repères visibles sur `come-back-zones.png`.

| Type | Où | Taille conseillée |
|---|---|---|
| **Chapeau** | Posé sur le crâne, centré à x = 500. Le bas du chapeau arrive vers y = 400, juste au-dessus des yeux, sans les couvrir. | 380 à 460 px de large |
| **Tenue** | Sur le poitrail et le ventre, centrée à x = 500, de y ≈ 620 à y ≈ 860. Les quatre sabots restent visibles en dessous. | 380 à 430 px de large |
| **Accessoire** | Cou : y ≈ 600 à 680. Lunettes : sur les yeux, y ≈ 470 à 530. Centré à x = 500. | 200 à 380 px de large |
| **Sac** | Derrière Come Back, dépassant à gauche de l'image, de y ≈ 480 à 780. | 180 à 240 px de large |
| **Objet tenu** | À droite, le manche ou la poignée sur le point **x = 750, y = 640**. | 150 à 220 px de haut |

## 4. Règles de forme pour que ça « tombe » bien

- **Tenues** : Come Back a un corps **rond et trapu, vu de face, sans bras**. Une tenue doit être une sorte de **gilet court, de cape ou de couverture** qui épouse ce rond. Pas de manches, pas de t-shirt à épaules humaines, pas de col ouvert qui laisserait voir un vêtement par-dessus le museau.
- **Chapeaux** : les deux oreilles dépassent sur les côtés (vers x = 330 et x = 670, de y = 170 à 300). Le chapeau passe **entre les oreilles**, ou il les cache entièrement (capuche, casque).
- **Accessoires** : rien ne doit couvrir la bouche ni les yeux, sauf les lunettes.
- **Objets tenus** : un manche ou une poignée bien visible là où Come Back le tient.
- **Lisibilité** : l'objet doit se reconnaître à 60 px de large (vignette de la boutique).

## 5. Le « prompt » pour un générateur, adapté au poney

À ajouter au prompt de `GENERER-UNE-PLANCHE.md` :

```
Plain solid green background (#00FF00), no shadows on the ground.
Outfits are short sleeveless vests, capes or blankets shaped for a round chubby pony body seen from the front, no sleeves, no human shoulders.
Hats are seen from the front and sit between two pony ears.
```

## 6. La fiche à joindre (un fichier `objets.txt`, une ligne par objet)

Format : `nom du fichier ; nom en français ; type ; comment l'obtenir ; description`

```
chapeau-bonnet-concours.png ; Bonnet de concours ; chapeau ; boutique 180 ; Le bonnet des grands jours de concours.
tenue-couverture-ecossaise.png ; Couverture écossaise ; tenue ; succès ; Bien au chaud dans les Highlands.
objet-brosse.png ; Brosse de pansage ; objet ; niveau 6 ; Pour un poil qui brille.
```

Valeurs possibles pour « comment l'obtenir » :
- `boutique PRIX` (entre 60 et 400 pièces) ;
- `succès` (je l'associe à un succès existant ou nouveau) ;
- `niveau N` ;
- `saison hiver|printemps|été|automne` ;
- `étape NOM` (souvenir d'une étape du voyage).

## 7. Ce que je fais ensuite

1. Je vérifie chaque image (taille, transparence, position) et je te signale ce qui cloche.
2. J'ajoute les objets au jeu sur une **branche à part** : boutique, garde-robe, vignettes, sauvegarde.
3. Je t'envoie une **capture de Come Back avec chaque objet** et la planche de la boutique.
4. Je ne mets en ligne qu'après ton accord.
