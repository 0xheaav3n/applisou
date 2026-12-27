# Le voyage de Lisa — système de design

Direction : **carnet de voyage**. L'app est un carnet qu'on emporte de Bretagne jusqu'en Californie, et retour : papier crème, encre verte, tampons de passeport, paysages en papier découpé. Le style de base du projet (cosy, crème, vert forêt, sarcelle, orange, soleil) est conservé : on le rend plus précis, plus calme et plus cohérent.

## Couleurs

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Fond | Crème | `#FBF5EA` | arrière-plan de toutes les pages |
| Surface | Papier | `#FFFDF8` | cartes, listes, feuilles |
| Principal | Forêt | `#2F5D46` | actions principales, onglet actif, ticket du jour |
| Information | Sarcelle | `#4E8C88` (texte `#3B6F6B`) | audio, écoute, vocabulaire |
| Accent | Terre cuite | `#E08A52` (texte `#9C4F24`) | tampons, grammaire, écriture |
| Récompense | Soleil | `#E3B54A` (texte `#81621A`) | XP, pièces, niveaux |
| Texte | Encre | `#2A2925` / secondaire `#6F6A5F` | |
| États | Juste `#367347` · À revoir `#AC463B` | | toujours accompagnés d'une icône et d'un texte |

Règle : les couleurs d'accent pures ne servent qu'aux **fonds et icônes** ; pour du texte on utilise leur variante « encre » (contraste ≥ 4,5:1 sur crème et papier).

## Typographie

- **Fraunces** (titres) : 34 / 28 / 22 / 18 px, graisse 600, interlettrage −1 %.
- **Nunito** (texte) : 16 px corps, 15 px listes, 13 px aides, 12 px minimum.
- Casse de phrase partout. Plus de petites étiquettes en capitales espacées : un intitulé de section est une phrase courte, en couleur, sans majuscules forcées.

## Formes et profondeur

- Rayons : 28 px (feuilles, héros), 20 px (cartes), 14 px (boutons, champs, lignes), pilule (puces).
- Trois niveaux : **à plat** (fond crème), **posé** (papier + filet `#E8DCC6`), **levé** (ombre douce, uniquement pour l'élément principal d'un écran ou ce qui flotte).
- Boutons : aplat sans faux relief 3D. Au toucher : légère réduction (98 %) et teinte plus sombre — aucun décalage de mise en page.

## Le moment fort (un seul par écran)

1. **Le billet du jour** (accueil) : la séance de 30 min est un billet de train vert forêt, avec talon détachable perforé où s'affichent les minutes.
2. **L'itinéraire** (aventure) : les onze étapes, de La Chapelle-des-Fougeretz à la Californie, sont reliées par une route en pointillés ; un examen réussi pose un **tampon** de passeport sur la carte postale de l'étape.

Tout le reste reste sobre : listes groupées, filets fins, beaucoup d'air.

## Mise en page (iPhone, 390 px)

```
Accueil                         Aventure
┌──────────────────────────┐    ┌──────────────────────────┐
│ Bonsoir,          🔥3 ◎40│    │ Aventure                 │
│ Clément                  │    │ Onze étapes, de A2 à C1  │
│ ┌──────────────┬───────┐ │    │  ●─┬────────────────────┐│
│ │ Billet du jour│  12  │ │    │  │ │ carte postale  [tampon]
│ │ Ta séance     │ /30  │ │    │  │ └────────────────────┘│
│ │ ▬▬▬▬▬         │  min  │ │    │  ┆                       │
│ │ [Commencer la séance] │ │    │  ○─┬────────────────────┐│
│ └──────────────┴───────┘ │    │    │ étape suivante      ││
│ Mots à revoir │ Leçon    │    │    └────────────────────┘│
│ Ton compagnon  Niv. 2    │    │  ┆                       │
│ Monde en cours (scène)   │    │  🔒 étapes verrouillées   │
│ Quêtes (liste groupée)   │    │                          │
├──────────────────────────┤    ├──────────────────────────┤
│ Accueil Aventure Mots Prof Profil (5 onglets)          │
└──────────────────────────┘    └──────────────────────────┘
```

## Principes

1. Une action principale par écran, en bas, à portée du pouce.
2. Cibles tactiles ≥ 44 px, zones de sécurité iPhone respectées.
3. Rythme d'espacement de 4/8 px ; marges latérales de 20 px.
4. Mouvement discret (entrées de 150–250 ms), désactivé avec « Réduire les animations ».
5. Une seule famille d'icônes au trait (2 px), jamais d'emoji comme icône.
6. La navigation tient en 5 onglets ; la collection est accessible depuis le compagnon et le profil.

## Thème et écrans

- **Thème** : Profil > Thème (Auto, Clair, Sombre). Le mode sombre passe le papier en brun-noir chaud (`#1B1A17`, cartes `#24221E`) avec une encre claire (`#F1EADC`). En thème clair, le papier crème se réchauffe un peu le soir.
- **iPad** : à partir de 768 px (`md`), la colonne s'élargit de 560 à 820 px.

## Lumière des paysages (`src/components/SceneLight.tsx`)

Chaque étape est éclairée par **un soleil bas**, avec un halo doux, placé dans la scène (`LIGHT_RIGS`).

- **Position** : le soleil est à x 100–220 et y ≤ 66 dans la scène 320 × 160. Ainsi il reste visible sur un héros d'iPhone et ne passe pas sous le titre.
- **Heure** : la couleur et la hauteur suivent l'heure (aube, jour, soir, nuit).
  - Le soir, le soleil descend et rougit.
  - La nuit, la lune le remplace.
  - Le mode sombre affiche la lumière du soir.
  - Les étapes peintes au couchant (`evening` : Belfast, Londres, Louisiane, Californie) restent au soir en journée.
- **Ombres** : toutes les ombres portées (`CastShadow`) partent à l'opposé du soleil, plus longues quand il est bas. L'ombre des plans découpés suit le même sens.
- **Bord éclairé** : un liseré chaud borde les plans, du côté tourné vers le soleil. Le premier plan, à contre-jour, s'assombrit.
- **Eau** : un chemin de reflets scintillants (`Glitter`) part sous le soleil.
- **Couleur de l'heure** : un voile sur le ciel (`SkyWash`), une teinte sur la terre (`Grade`, en multiplication) et un halo sur toute l'image (`Bloom`, en écran).

## Paysages des étapes (`src/components/scenes/`)

Chaque étape a son fichier (`Brittany.tsx`, `Gilford.tsx`, `Belfast.tsx`…). La boîte à outils commune est dans `scenes/kit.tsx` : plans (`L`, `Far`), dégradés, soleil, nuages, eau, arbres, sapins, fenêtres, murets de pierre sèche, moutons, silhouettes.

- **Ressemblance** : chaque scène montre des repères réels et reconnaissables, dessinés à plat, dans le style affiche de voyage. Exemples :
  - Belfast : Samson et Goliath, Titanic Belfast, le City Hall, le Big Fish.
  - L'Ouest irlandais : les falaises de Moher, O'Brien's Tower, les îles d'Aran, Doolin.
  - Cork : Cobh, St Colman's Cathedral, le Deck of Cards.
  - Le Pembrokeshire : la cathédrale St Davids, le palais des évêques, Ramsey Island, des macareux.
  - Les Cornouailles : le port de St Ives, Smeaton's Pier, St Ia, le phare de Godrevy.
  - Londres : Tower Bridge, la Tour de Londres, la City.
  - Les Highlands : le Loch Ness, Urquhart Castle, une vache Highland.
  - La Louisiane : la cathédrale Saint-Louis, les Pontalba, les balcons de fonte, un bateau à aubes.
  - La Californie : le Golden Gate, les Marin Headlands dans le brouillard, un cyprès de Monterey.
- **Lieux privés** : rien n'invente l'écurie réelle de Lisa ni la maison de Come Back. La longère bretonne et l'écurie de Gilford sont génériques.
- **Cadrage** : sur iPhone, le héros d'étape (340 px de haut) montre la bande x ≈ 68–252 de la scène. Le titre en couvre le bas. Les monuments se placent donc dans cette bande, au-dessus de y ≈ 92, et l'horizon se situe vers y 78–104.
- **Lisibilité** : le dégradé derrière le titre est plus court (`h-44`), et un voile radial local reste derrière l'étiquette. Quand une scène est trop claire derrière le titre, on fonce la scène, par exemple le sable de St Ives, plutôt que le voile de toutes les étapes. Il faut au moins 4,5:1 pour l'étiquette et 3:1 pour le titre, vérifiés sur les 11 étapes et dans 5 ambiances.
- **Animation** : uniquement `transform` et `opacity`, avec les classes existantes (`sc-bob`, `sc-drive`, `sc-sway`, `sc-smoke`, `sc-spin-fast`…). Un véhicule qui roule est découpé (`clipPath`) sur sa route, par exemple le bus sur le tablier de Tower Bridge.

## Finitions vivantes

- **Boutons.** Les boutons pleins (`primary`, `sun`, `danger`, classe `btn-live`) ont un reflet en haut. Au toucher, un anneau de lumière part du doigt (`ripple`, dans `primitives.tsx`). Le grand bouton principal d'un écran (`lg`, vert ou jaune) est balayé par un éclat toutes les 6 s (`btn-shine`). Tout passe par transform et opacity, et rien ne bouge si les animations sont réduites.
- **Plongée vers une étape.** Quand Lisa ouvre une étape depuis la carte, la liste de l'Aventure, l'en-tête de l'accueil ou la fin d'un examen, un cercle s'ouvre depuis l'endroit touché et révèle le paysage de l'étape. La page de l'étape prend ensuite le relais en dessous, sans coupure (`StageDive.tsx`, `lib/dive.ts`). Le calque vit dans `AppShell`, hors de la transition de page. Avec les animations réduites, la page s'ouvre directement.
- **L'accueil à l'heure qu'il est.** L'en-tête de l'accueil suit l'heure réelle (`WorldScene clock`) : les étapes d'habitude montrées au couchant passent en plein jour la journée. À l'aube, des bancs de brume dérivent. La nuit, le ciel est plus profond et Come Back somnole, avec des « z ». La salutation suit la même heure que la lumière.
- **Carnet du jour.** Le bilan de séance (`SessionJournal.tsx`) montre le paysage de l'étape, la date tamponnée, les vrais chiffres du jour et les mots découverts aujourd'hui (avec l'audio). Il montre aussi la série sur 7 jours, et la carte postale seulement si un examen a été réussi aujourd'hui.

## La carte du voyage (`TravelMap`)

- Côtes dessinées à la main mais justes : l'Irlande, la Grande-Bretagne avec le Pays de Galles et la Cornouailles, et la côte nord de la France à sa vraie place, avec Cherbourg au bout du Cotentin. Les États-Unis sont dans un encadré en haut à gauche, de l'autre côté de l'Atlantique. Rose des vents en mer du Nord, noms des mers en italique.
- Le trajet suit les récits d'arrivée de chaque étape (`ROUTE`). Exemples : route jusqu'à Cherbourg, ferry par la mer jusqu'à Dublin, route jusqu'à Gilford, puis Cork → Rosslare par la route et ferry jusqu'à Fishguard, train par le tunnel sous la Severn. Le seul croisement est celui des deux ferries.
- Une ligne par moyen de transport, sans pastille au milieu des trajets : tirets bruns pour la route, pointillés bleus pour le ferry, rails sombres pour le train, tirets fins pour l'avion. Les trajets à venir ne sont pas dessinés : chaque trajet apparaît à l'encre une fois parcouru, et le chemin se dessine au fil du voyage. Seul le dernier trajet parcouru a son petit véhicule qui avance.
- Chaque étape est un médaillon dessiné (`StopPicture`), par exemple : maison en granit, écurie rouge, grues jaunes de Belfast, falaises, maisons colorées de Cork, tour galloise, cheminée de mine, tour à horloge, Highlands, cyprès du bayou, palmier. Bordure dorée pour une étape réussie, orange qui pulse pour l'étape en cours, verte si l'étape est ouverte, grise et pâle si elle est verrouillée. Chaque étape porte son nom dès le départ, en gris pâle tant qu'elle n'est pas atteinte.

## Exercices vivants

- **Le chemin** (`TrailProgress`, `src/components/run/RunDecor.tsx`) remplace la barre de progression des leçons, pratiques et révisions : un sentier sablé avec un drapeau à l'arrivée. Come Back y avance à chaque réponse. Il trotte, puis galope à partir de 3 bonnes réponses d'affilée, en soulevant un peu de poussière, et le sentier devient orange doré. En examen, le sentier est bleu nuit et sobre. Le chemin garde `role="progressbar"` avec sa valeur.
- **Le paysage de l'étape** (`RunSceneBand`) apparaît en fondu derrière l'en-tête : la scène de la leçon, ou de l'étape en cours pour les révisions. En examen, il est en gris.
- **Come Back observe** (`RunCoach`) : pendant une question (hors examen), il se penche au-dessus de la barre « Vérifier », l'air concentré. Il disparaît quand la correction monte, où il réagit déjà (content ou encourageant).
- Animations en `transform` et `opacity` seulement. Avec « Réduire les animations », Come Back glisse sans trotter et il n'y a pas de poussière.

## L'ouverture du box

- `StableDoors` (`src/components/StableDoors.tsx`) : la façade du box de Come Back, avec sa plaque, une lanterne qui respire et une porte coupée en deux. Les deux volets du haut s'ouvrent sur leurs gonds, puis Come Back passe la tête au-dessus de la porte du bas.
- Utilisé pour l'écran de lancement (`Splash`). Pendant le chargement, les portes restent fermées. Une fois le carnet prêt, elles s'ouvrent, Come Back passe la tête, et « Touche l'écran pour commencer » apparaît. Toute la page est un bouton. Il n'y a plus de code d'accès. L'écran revient à chaque ouverture de l'appli, mais pas lors d'un simple rechargement pendant la même visite (`sessionStorage`).
- Avec « Réduire les animations », le box s'affiche directement ouvert.

## Le potager de Come Back (`/garden`)

- **Le principe.** Chaque mot des révisions est une carotte qui pousse avec sa vraie maîtrise, sur la même échelle que les plantes de la page Mots. Pousse = en apprentissage, feuilles = revu de temps en temps, belle carotte = presque maîtrisé, prête = maîtrisé (`lib/engine/garden.ts`).
- **La récolte.** Seule la carotte d'un mot maîtrisé se récolte, une seule fois. Elle rapporte 2 pièces et va dans le panier. Le mot reste dans les révisions. Lisa peut ensuite donner les carottes du panier à Come Back, qui les croque (`garden` dans l'état : mots récoltés et nombre de carottes mangées).
- **Le potager affiché.** Il montre les 24 carottes les plus avancées : d'abord celles qui sont prêtes. Toucher une carotte qui pousse encore ouvre la fiche du mot, avec l'audio, l'exemple et ce qu'il manque pour qu'elle soit prête.
- **Mouvement.** Les feuilles se balancent et les carottes prêtes scintillent (transform et opacity). La carotte récoltée sort de terre. Tout reste immobile si les animations sont réduites.

## Mini-jeu « Préparer Come Back » (`/yard/groom`)

- **Le principe.** Une consigne de cour d'écurie, en anglais (lue à voix haute si l'option est activée). Lisa choisit l'outil dans la boîte de pansage, puis touche la bonne partie du cheval. Elle peut aussi faire glisser l'outil sur le cheval. La traduction n'apparaît que sur demande (« Voir en français »).
- **La routine est réelle.** On attache le cheval, on cure les pieds, on passe l'étrille, le bouchon sur les jambes, puis la brosse douce. Ensuite viennent deux finitions tirées au hasard (tête, crinière, queue ou yeux). La séance se termine par le spray anti-mouches le jour, ou la couverture le soir. Après chaque étape, une phrase en français explique pourquoi on fait ainsi. Le contenu est dans `src/content/grooming.ts`.
- **Les erreurs.** Un mauvais outil ou une mauvaise partie donne un retour qui nomme ce qu'elle a touché, en anglais et en français. Après 2 erreurs, l'outil attendu est entouré. Après 3, la partie du cheval clignote (opacité seulement).
- **Le cheval.** `GroomHorse` dessine Come Back de profil avec `paints(look)` : sa robe, ses marques et ses balzanes. La boue, la poussière et les crins emmêlés disparaissent à chaque étape. Le cheval est posé sur un fond sable fixe pour rester lisible en mode sombre, même avec une robe noire.
- **Les révisions.** Chaque étape enregistre le mot de l'outil dans les révisions (`recordAnswer`, 3 XP). Elle ne compte comme réussie que du premier coup. L'écran de fin affiche les vrais comptes.

## Profondeur

Au moins quatre plans : **ciel**, **lointain**, **milieu** et **premier plan** sombre. Les herbes du bas forment un plan de plus.

- **Lointain** : plus un plan est loin, plus il est clair, légèrement flou et proche de la couleur du ciel. Le composant `Far` lui applique un voile de l'air de l'heure, découpé dans sa propre silhouette, et un flou fixe.
- **Brume** : des bancs de brume lents (`MistBank`) glissent entre les plans.
- **Défilement** : sur les héros, les plans glissent à des vitesses différentes au défilement (parallaxe).

## Voyages (`src/components/journey/`)

Chaque trajet est un paysage qui défile à plusieurs vitesses, à l'heure dorée :

- le **lointain** est lent et pâle ;
- le **milieu** est plus rapide ;
- le **premier plan** est sombre, rapide et flou.

| Trajet | Caméra | Come Back |
|---|---|---|
| Ferry | roulis avec la houle | sur le pont, crinière au vent, ombre sur le pont |
| Train | vibration des rails | dans un wagon à chevaux, crinière au vent, ombre sur la paroi |
| Avion | l'horizon penche dans le hublot | assis au hublot, ombre sur la cloison ; l'ombre de l'avion court sur les nuages |

Le trajet se termine par un **fondu blanc dans le soleil**, et l'étape suivante apparaît en sortant de cette lumière.

## Carte du voyage (`src/components/TravelMap.tsx`)

La carte reçoit la même lumière que les paysages, vue d'en haut.
- Le soleil se couche à l'ouest, sur l'Atlantique. La nuit, la lune se lève à l'est. La palette suit l'heure : en journée, une heure dorée douce (palette du soir, plus légère), le soir le couchant entier, la nuit le clair de lune.
- Les terres sont du papier découpé. Elles portent une ombre vers l'est-sud-est et un liseré chaud du côté du soleil. Les collines ont une pente éclairée et une pente à l'ombre.
- Le reflet du soleil scintille sur la mer. Des bancs de brume passent sur la mer d'Irlande et sur l'Atlantique. Le chemin déjà fait luit.
- Quand l'étape en cours change, Come Back marche le long de la route, de l'ancienne étape à la nouvelle, une seule fois (en sautillant). Sa dernière étape vue est gardée dans `eo-map-here`. Avec « Réduire les animations », il est posé directement à la nouvelle étape.
- Seules les opacités et les transformations sont animées.

## Album souvenir (`/album`)

- Une carte postale par étape réussie. Come Back est dans le paysage, avec sa tenue du moment. Les étapes à venir sont des emplacements en pointillés.
- Un voile sombre en dégradé rond passe sous le nom du lieu. Il garde le contraste à 4,5:1 même sur les ciels les plus clairs.
- « Partager la carte » (si l'appareil le permet) et « Enregistrer l'image » fabriquent une image PNG de 1080 × 1350 dans le navigateur. Elle reprend les dessins affichés à l'écran et les polices de l'application. L'image ne passe par aucun serveur et fonctionne hors ligne. Un nom trop long passe sur deux lignes.

## Anglais de l'écurie (`/yard`)

- Six thèmes : le matin à la cour, au pré, le pansage, la sellerie, la santé, à cheval. Pour chaque thème : les mots à écouter, les consignes avec leur traduction et une note quand c'est utile (registre, anglais d'Irlande, faux amis), puis une séance d'entraînement.
- C'est l'anglais courant des écuries d'Irlande et du Royaume-Uni. Rien n'y décrit une écurie réelle.
- Les mots font partie du vocabulaire commun (`src/content/vocab/yard.ts`). Ils rejoignent donc les révisions espacées.

## Performance et accessibilité des scènes

- **Fluidité** : on n'anime que `transform` et `opacity`.
  - Aucun filtre SVG animé, et aucun élément animé à l'intérieur d'un groupe filtré : `L` place les détails mobiles dans `over` (au-dessus) ou `under` (dessous, comme l'eau).
  - Les flous sont fixes. Dans les voyages, chaque plan est un calque qui ne fait que se translater.
- **Réduire les animations** : toutes les boucles s'arrêtent (`.scene-live`, règles globales) et le voyage passe directement à l'arrivée.
- **Hors ligne** : tout est dessiné en SVG et en CSS. Aucune image ni police externe, aucune dépendance.
- **Contraste** : un texte posé sur un paysage atteint 4,5:1 (3:1 au-delà de 24 px), mesuré sous chaque éclairage. Il repose sur un dégradé bas et une ombre douce, placée juste derrière les petits textes.

## Corrections : défilement, dialogues, personnages, boutons

- **Défilement sur téléphone.** Sur les écrans tactiles (`(hover: none)`), les décors ne bougent plus pendant le défilement : plus de parallaxe dans `WorldScene`, `ParallaxMedia` et `ScrollCard` (hook `useTouch`), et l'image d'accueil ne s'enfonce plus. Chaque image de défilement forçait iPhone à redessiner des scènes entières avec leurs ombres et leur brume, d'où le décor qui « avait du mal à se remettre ». Les ordinateurs gardent l'effet.
- **Dialogues verrouillés.** Un dialogue ne s'ouvre qu'une fois son étape atteinte (`isWorldUnlocked`) : liste grisée avec un cadenas et « Se débloque à l'étape N », jeu de rôle IA limité aux dialogues ouverts, et l'adresse directe affiche « Dialogue pas encore ouvert ».
- **Personnages.** `GuidePortrait` dessine chaque interlocuteur à la main : coiffure, tenue et accessoire liés à son métier (casquette et barbe du skipper, bonnet de randonnée, tablier rayé du fromager, gilet de l'écurie, chignon gris et lunettes de la voisine…). Les noms inconnus gardent un portrait stable tiré du nom.
- **Boutons.** Les libellés de `Button` peuvent passer à la ligne (hauteur minimale au lieu d'une hauteur fixe, texte équilibré) ; le pied de l'accueil place les points au-dessus et le bouton principal prend toute la largeur. Vérifié à 340, 375 et 390 px sur tous les écrans.

## Pas de son de jeu

La musique, les ambiances d'étape et les bruitages (bonnes réponses, sabots, ferry…) ont été retirés à la demande : l'app est silencieuse. Seule reste la voix anglaise (synthèse vocale du téléphone) des exercices d'écoute, des mots et des dialogues, qui s'arrête aussi quand l'app quitte l'écran. Les réglages `sound` et `music` restent dans la sauvegarde pour compatibilité mais ne servent plus.

## Rapidité

Mesures faites sur un iPhone simulé, processeur ralenti 4 fois pour imiter un téléphone moyen. Ce sont des ordres de grandeur, pas des chiffres d'iPhone réel.

| Onglet ouvert | Avant | Après |
|---|---|---|
| Aventure | 2,0 s | 0,6 à 1,2 s |
| Accueil | 1,2 s | 0,4 à 0,9 s |
| Mots | 1,0 s | 0,6 s |
| Professeur | 0,5 s | 0,2 s |

- **Paysages à la demande** (`WorldScene lazy`) : dans les listes (Aventure, Professeur, album, cartes postales), un paysage n'est dessiné qu'à l'approche de l'écran ; un ciel uni le remplace jusque-là.
- **Animations au repos hors écran** (`usePauseOffscreen`, classe `anim-off`) : les paysages, la neige et les étoiles qui ne sont pas visibles ne bougent plus.
- **Reflets sur l'eau regroupés** : quatre groupes qui scintillent à tour de rôle au lieu de 132 animations séparées (scènes et carte).
- **Liste des mots** : 40 mots affichés d'abord, et les lignes hors écran ne sont pas mises en page (`content-visibility`).

## Finitions : hors ligne, lisibilité, mode sombre

- **Hors ligne** : le service worker garde aussi l'album, le box, la cour, le pansage, le jeu, le potager et la page d'événement. Le test `e2e/offline.spec.ts` ouvre maintenant chaque écran sans réseau.
- **Contraste** : audit axe-core sur 20 écrans, en clair et en sombre ; plus aucune alerte. Texte secondaire plus foncé (`--color-muted` #58534a), vert #256b41 et rouge #a8372f plus soutenus. En sombre, le vert des boutons est plus profond et le vert du texte plus clair (#5cbf84).
- **Mode sombre** : les bulles de dialogue et le bandeau du potager suivaient un fond clair codé en dur ; ils suivent maintenant le thème. Le timbre des cartes postales et les numéros d'étape de la carte gardent des couleurs fixes lisibles dans les deux thèmes.
- **Lecteurs d'écran** : chaque écran a un titre principal (masqué visuellement quand l'écran n'en montre pas), les barres de progression sont nommées, et les dessins purement décoratifs sont ignorés.
- **Nettoyage** : deux fonctions inutilisées et deux paquets inutiles retirés.

## Ajouts graphiques : Come Back, décors, récompenses, fin du voyage

- **Come Back vivant** : pendant les exercices, il hoche la tête sur une bonne réponse, saute avec des étincelles sur une série, secoue doucement la tête sur une erreur, et s'assoupit si une question attend plus de 25 secondes. Sur l'accueil, le toucher fait monter des cœurs ; une fois sur trois il secoue sa crinière. La nuit, il dort dans le box sous une lanterne.
- **Décors** : un arc-en-ciel se lève sur le paysage de l'étape le jour où son examen est réussi ; la nuit, la Grande Ourse et des étoiles filantes. Sur la carte, les pays atteints sont peints à l'aquarelle, les autres restent au crayon gris.
- **Animaux des étapes** : un animal typique et réel caché dans chaque paysage (hérisson, cygne, phoque, mouton, vache, macareux, crave à bec rouge, écureuil, cerf, pélican, otarie). Touché, il saute et la voix anglaise dit son nom.
- **Récompenses** : un nouveau tampon du passeport est imprimé d'un coup de tampon (une seule fois par appareil). Les flots de concours (jaune 3 jours, bleu 7, rouge 14, tricolore 30, couleurs des concours britanniques et irlandais) se gagnent avec la série et sont épinglés dans le box. L'album devient un carnet dont on tourne les pages (glisser ou boutons).
- **Leçons** : mouettes, moutons, ferry, bus rouge, train à vapeur, bateau à aubes ou cable car traversent lentement le haut de l'écran, selon l'étape. Rien en examen, rien avec « Réduire les animations ».
- **Fin du voyage** (`/finale`) : après l'examen de Californie, le Pacifique au couchant, Come Back et les onze cartes en éventail, avec les vrais chiffres (étapes, mots rencontrés, temps d'anglais). Accessible aussi depuis l'album.
- Tout reste en SVG, transform et opacité, hors ligne (cache `eo-v9`) ; audit axe : 0 alerte en clair et en sombre sur 22 écrans.
