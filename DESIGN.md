# The English Odyssey — système de design

Direction : **carnet de voyage**. L'app est un carnet qu'on emporte d'Irlande jusqu'en Californie : papier crème, encre verte, tampons de passeport. Le style de base du projet (cosy, crème, vert forêt, sarcelle, orange, soleil) est conservé : on le rend plus précis, plus calme et plus cohérent.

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
- **Plus Jakarta Sans** (texte) : 16 px corps, 15 px listes, 13 px aides, 12 px minimum.
- Casse de phrase partout. Plus de petites étiquettes en capitales espacées : un intitulé de section est une phrase courte, en couleur, sans majuscules forcées.

## Formes et profondeur

- Rayons : 28 px (feuilles, héros), 20 px (cartes), 14 px (boutons, champs, lignes), pilule (puces).
- Trois niveaux : **à plat** (fond crème), **posé** (papier + filet `#E8DCC6`), **levé** (ombre douce, uniquement pour l'élément principal d'un écran ou ce qui flotte).
- Boutons : aplat sans faux relief 3D. Au toucher : légère réduction (98 %) et teinte plus sombre — aucun décalage de mise en page.

## Le moment fort (un seul par écran)

1. **Le billet du jour** (accueil) : la séance de 30 min est un billet de train vert forêt, avec talon détachable perforé où s'affichent les minutes.
2. **L'itinéraire** (aventure) : les cinq mondes sont des étapes reliées par une route en pointillés ; un examen réussi pose un **tampon** de passeport sur la carte postale du monde.

Tout le reste reste sobre : listes groupées, filets fins, beaucoup d'air.

## Mise en page (iPhone, 390 px)

```
Accueil                         Aventure
┌──────────────────────────┐    ┌──────────────────────────┐
│ Bonsoir,          🔥3 ◎40│    │ Aventure                 │
│ Clément                  │    │ Cinq étapes, de A2 à C1  │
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

Hors périmètre pour l'instant : mode sombre.
