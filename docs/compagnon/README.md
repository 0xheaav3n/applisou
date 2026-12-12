# Come Back — le compagnon

Poney original dessiné en SVG (`src/components/Companion.tsx`, viewBox 200 × 200, vue de face), aux couleurs du vrai cheval : robe baie, crins et bas des jambes noirs, museau foncé, petite étoile blanche prolongée par une fine liste.

- `come-back-fiche-personnage.png` : la fiche complète (personnage de base, palette, 5 évolutions, 6 humeurs, les 36 objets portés et seuls (dont les 4 souvenirs de Gilford, Belfast, du pays de Galles et de l’Écosse), 6 tenues complètes).
- `come-back-fiche-apercu.png` : la même fiche en demi-résolution.
- `come-back-objets.png` : les 84 objets dans leur version actuelle (ombrés, avec reflets), chacun seul puis porté par le poney. Les objets des deux fiches ci-dessus sont ceux d'une version précédente.
- `come-back-dans-app.png` : le poney dans l'application.
- `svg/` : le personnage de base, chaque stade (`come-back-stade-1` à `5`) et chaque humeur.
- `svg/accessoires/` : chaque objet seul sur fond transparent (`<id>.svg`) et porté par le poney (`<id>-porte.svg`).

Tenues complètes : depuis la 3ᵉ série, les tenues sont dessinées à l'échelle du corps (`NativeOutfit`, forme de base `TORSO`), avec des pièces sur les jambes (`LEG_WEAR` : pantalons, bottes, pattes) qui suivent le saut de joie, et une couche arrière (`OutfitBack` : capes, ailes) placée derrière le corps. Les chapeaux de `HIDE_EARS` cachent les oreilles, ceux de `HAT_ON_TOP` passent devant la mèche. Les costumes « culture pop » sont des clins d'œil à des genres, dessinés pour l'application : aucun personnage, nom ou logo existant n'est reproduit.

Points d'ancrage pour dessiner un nouvel objet : yeux (80,100) et (120,100), museau (100,124), poitrail (100,146), bord de chapeau à y ≈ 62, flanc gauche pour les sacs, côté droit pour les objets tenus. Les décalages par objet sont dans `HAT_AT` et `ACCESSORY_AT`. Les couleurs des objets passent par les « matières » de `MATS` (dégradés clair → foncé) ; quelques objets bougent (flamme de la lanterne, vapeur du thé, pompon de la toque, pan d'écharpe, étoiles) grâce aux classes `it-*` de `globals.css`, coupées si l'appareil demande moins d'animations.
