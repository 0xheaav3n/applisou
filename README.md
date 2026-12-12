# The English Odyssey

Application privée d'apprentissage de l'anglais sous forme de jeu de rôle (RPG), pensée pour **une seule apprenante francophone**, du niveau **A2 au C1**, à raison de **30 minutes par jour**. C'est une PWA (application web installable) conçue d'abord pour l'iPhone, qui fonctionne **hors ligne**, **sans abonnement** et **sans service payant**.

- Un seul voyage cohérent : **6 pays, 9 régions** à la même échelle (un monde = une région, un chapitre = un vrai lieu), reliées par de vrais trajets. Tout commence à l'écurie de Gilford, avec le poney Come Back
  - Étape 1 · A2 — **Irlande du Nord, Gilford** (l'écurie, les bords de la Bann, le village) : le point de départ
  - Étape 2 · A2 — **Irlande du Nord, Belfast** (Titanic Quarter, marché St George, centre-ville), train via Portadown
  - Étape 3 · A2 — **Irlande, l'Ouest irlandais** (Doolin, Galway, la Wild Atlantic Way), train Enterprise jusqu'à Dublin
  - Étape 4 · A2+/B1 — **Pays de Galles, le Pembrokeshire** (Fishguard, St Davids, le sentier côtier), ferry Rosslare–Fishguard
  - Étape 5 · B1 — **Angleterre, les Cornouailles** (St Ives, le pub du port, le phare de Godrevy), train par le tunnel de la Severn
  - Étape 6 · B1 — **Angleterre, Londres** (Richmond Park, l'East End, la Tour de Londres), train de nuit Night Riviera
  - Étape 7 · B1+ — **Écosse, les Highlands** (Inverness, le Loch Ness, l'île de Skye), train de nuit Caledonian Sleeper
  - Étape 8 · B2 — **États-Unis, la Louisiane** (Quartier français, club de jazz, bayous), vol via Londres
  - Étape 9 · C1 — **États-Unis, la Californie** (Yosemite, San Francisco, Big Sur), train Sunset Limited ; puis retour à Gilford
  - Chaque étape a son guide local, un « Le savais-tu ? » (faits réels), son souvenir pour le compagnon et son tampon de passeport ; les 14 jeux de rôle se déroulent eux aussi dans ces lieux
- 54 leçons, 27 chapitres et 9 examens finaux (« boss »)
- Environ 1 200 mots de vocabulaire avec traduction, exemple, synonymes, contraires et collocations
- Révision espacée (SM‑2 adapté), qui suit séparément la reconnaissance et le rappel
- Séance quotidienne de 30 minutes qu'on peut reprendre à tout moment
- 10 jeux de rôle **scriptés** (clairement indiqués comme n'étant pas une IA), un correcteur d'écriture par règles et des fiches de grammaire
- Professeur IA **optionnel**, avec une clé gardée côté serveur et une limite quotidienne
- Compagnon « Come Back » (un poney bai) personnalisable, XP, niveaux, quêtes, succès, trophées et garde‑robe
- Sauvegarde locale (IndexedDB), copie automatique quotidienne, export et import, synchronisation Supabase optionnelle

---

## 1. Lancer l'application en local

Prérequis : **Node.js 20 ou plus récent** (testé avec Node 22).

```bash
npm install
npm run dev
```

Ouvre ensuite <http://localhost:3000>. **Aucune variable d'environnement n'est nécessaire en local** : toute l'application fonctionne (leçons, révisions, examens, jeux de rôle, sauvegarde locale). Le code d'accès, Supabase et l'IA restent désactivés tant qu'ils ne sont pas configurés.

Commandes utiles :

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` puis `npm start` | build de production et serveur de production |
| `npm run typecheck` | vérification TypeScript |
| `npm run lint` | ESLint |
| `npm test` | tests unitaires (Vitest) |
| `npm run test:e2e` | tests de bout en bout (Playwright, avec un mobile émulé) |
| `npm run check` | typecheck, lint, tests et build en une fois |
| `npm run icons` | régénère les icônes de l'application |

> Le service worker (mode hors ligne) n'est actif qu'en production (`npm run build && npm start`), pas avec `npm run dev`.

Pour tester l'accès privé en local, crée un fichier `.env.local` à partir de `.env.example` et renseigne `APP_ACCESS_CODE`.

---

## 2. Accès privé

L'application n'a **pas d'inscription publique**. En production :

- `APP_ACCESS_CODE` est le code demandé une fois sur chaque appareil. Le serveur pose ensuite un cookie `httpOnly` signé (HMAC), valable 180 jours.
- Sans `APP_ACCESS_CODE`, la production **refuse l'accès** et affiche un message de configuration, sauf si `ALLOW_PUBLIC=true`, ce qui est déconseillé.
- Pour déconnecter tous les appareils, change le code (ou `ACCESS_SECRET`), puis redéploie.
- Les essais de code sont limités (8 par tranche de 15 minutes et par adresse IP).
- Les pages ne sont pas indexées (`X-Robots-Tag: noindex`), et des en-têtes de sécurité sont envoyés (anti‑iframe, `nosniff`…).

Choisis un code long, par exemple 4 mots aléatoires.

---

## 3. Synchronisation Supabase (optionnelle, offre gratuite)

Sans Supabase, la progression reste sur l'appareil. Pense alors aux exports réguliers (section 7). Avec Supabase, une copie est synchronisée entre appareils.

1. Crée un projet gratuit sur <https://supabase.com>.
2. **SQL Editor → New query** : colle le contenu de [`supabase/schema.sql`](supabase/schema.sql), puis clique sur **Run**. Le script crée la table `progress` et active la **Row Level Security** : chaque utilisateur ne peut lire et écrire que sa propre ligne.
3. **Authentication → Sign In / Providers** : **désactive « Allow new users to sign up »**. Plus personne ne peut créer de compte.
4. **Authentication → Users → Add user** : crée le compte de l'apprenante (e‑mail et mot de passe).
5. **Project Settings → API** : copie l'**URL** et la clé **anon public** dans :
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
   La clé *anon* est publique par nature : ce sont les règles RLS qui protègent les données. **N'utilise jamais la clé `service_role` dans ce projet.**
6. Dans l'application : **Profil → Synchronisation cloud → Se connecter**.

Fonctionnement : l'appareil reste la source de vérité. Les données sont envoyées quelques secondes après chaque modification. À la connexion, la version la plus récente l'emporte, et une copie locale est faite avant tout remplacement. Hors ligne, rien n'est bloqué : la synchronisation reprend au retour du réseau.

---

## 4. Professeur IA (optionnel)

L'application est **entièrement utilisable sans IA**. Les jeux de rôle sont scriptés et étiquetés « pas une IA », et le correcteur d'écriture fonctionne par règles.

Si tu veux un professeur IA, branche un fournisseur qui propose une **offre gratuite**, sur un compte **sans moyen de paiement enregistré** :

| Fournisseur | `AI_PROVIDER` | Où obtenir une clé |
| --- | --- | --- |
| Groq (gratuit, rapide) | `groq` | <https://console.groq.com/keys> |
| Google Gemini (offre gratuite) | `gemini` | <https://aistudio.google.com/apikey> |
| OpenRouter (modèles `:free`) | `openrouter` | <https://openrouter.ai/keys> |
| Mistral (offre gratuite « Experiment ») | `mistral` | <https://console.mistral.ai> |
| Serveur compatible OpenAI (par ex. Ollama local) | `openai-compatible` | renseigner `AI_BASE_URL` et `AI_MODEL` |

```
AI_PROVIDER=groq
AI_API_KEY=ta_cle
AI_DAILY_LIMIT=30        # nombre maximum de demandes par jour (0 = IA désactivée)
# AI_MODEL=...           # facultatif, une valeur par défaut existe pour chaque fournisseur
```

Garanties :

- La clé reste **côté serveur** (route `/api/professor`) et n'est jamais envoyée au navigateur.
- **Aucune requête automatique** : une requête part uniquement quand l'apprenante appuie sur un bouton (« Envoyer », « Correction détaillée par l'IA », « Demander au professeur IA »).
- Il y a une limite quotidienne côté appareil, une limite par adresse IP côté serveur et une limite de 6 requêtes par minute. Sur un hébergement serverless, chaque instance a ses propres compteurs : la limite serveur est une protection de plus, la limite de l'appareil reste la principale.
- Les réponses IA sont toujours signalées par « Réponse générée par IA ».

---

## 5. Déployer sur Vercel (offre gratuite, HTTPS automatique)

1. Pousse le projet sur un dépôt GitHub **privé**.
2. Sur <https://vercel.com> : **Add New → Project**, puis importe le dépôt. Le framework Next.js est détecté automatiquement.
3. **Settings → Environment Variables** : ajoute au minimum `APP_ACCESS_CODE`, puis si tu le souhaites les variables Supabase et IA (voir `.env.example`).
4. Clique sur **Deploy**. Vercel fournit une URL en `https://…vercel.app` (HTTPS obligatoire pour la PWA et le micro).
5. Après chaque changement de variable : **Deployments → Redeploy**.

N'importe quel hébergeur Node.js convient aussi (`npm run build && npm start`), à condition de servir le site en HTTPS.

---

## 6. Installer sur iPhone

1. Ouvre l'URL de l'application dans **Safari**.
2. Saisis le code d'accès.
3. Touche le bouton **Partager** (carré avec une flèche vers le haut), puis **« Sur l'écran d'accueil »**, puis **Ajouter**.
4. Lance l'application depuis l'icône : elle s'ouvre en plein écran et **fonctionne hors ligne** une fois les pages mises en cache. Ouvre-la une première fois en ligne pendant quelques secondes.

Astuces :

- Voix plus naturelles : **Réglages → Accessibilité → Contenu énoncé → Voix → Anglais**, puis télécharge une voix « améliorée ». Choisis-la ensuite dans **Profil → Réglages → Voix**.
- La reconnaissance vocale n'est pas disponible partout, notamment dans certaines versions de l'application installée sur iOS. Dans ce cas, l'exercice oral propose de s'enregistrer et de se réécouter (non noté) ou de simplement répéter à voix haute. **L'application ne prétend jamais évaluer la prononciation** : elle indique seulement quels mots le navigateur a reconnus.

---

## 7. Sauvegarder sa progression

- **Automatique** : la progression est enregistrée en continu dans IndexedDB, et une copie est conservée chaque jour pendant 14 jours. Pour en restaurer une : **Profil → Sauvegarde → Copies automatiques**.
- **Export** : **Profil → Sauvegarde → Exporter** télécharge un fichier JSON. Sur iPhone, enregistre-le dans *Fichiers* ou *iCloud Drive*.
- **Import** : **Profil → Sauvegarde → Importer** remplace la progression actuelle après confirmation. Le fichier est validé avant d'être importé.
- **Cloud** : avec Supabase configuré (section 3).

> Sur iPhone, Safari peut effacer les données d'un site qu'on n'a pas ouvert depuis plusieurs semaines. L'application demande un stockage persistant, mais exporte quand même régulièrement ta progression (ou active Supabase).

---

## 8. Fiches de révision

Onglet Mots, puis « Fiches de révision » (aussi depuis Entraînement et la fin de chaque leçon).

- **Une fiche par leçon commencée** : la règle, les exemples, le piège, les mots de la leçon et le taux de réussite réel sur ce point.
- **Lignes personnelles** sur n'importe quelle fiche : un exemple, une phrase entendue (au travail, dans la rue) ou une note, avec sa traduction.
- **Fiches libres** créées par l'apprenante (par exemple « Phrases de l'écurie »), renommables et supprimables.
- **Mes erreurs** : chaque réponse ratée y est gardée avec la bonne réponse et l'explication. Elle se ferme d'elle-même quand le même exercice est réussi plus tard, ou à la main (« Compris »). « Dans ma fiche » la copie, sous forme de phrase complète corrigée, dans la fiche de la leçon.
- **Réviser mes phrases** : les lignes personnelles reviennent par paliers (1, 3, 7, 16 puis 35 jours ; dix minutes si elle ne savait pas). On voit la traduction ou la note, on retrouve la phrase en anglais, à l'écrit ou à voix haute, puis on s'auto-évalue.
- **Impression ou PDF** depuis chaque fiche.

Tout est stocké localement avec le reste de la progression (et inclus dans la sauvegarde et la synchronisation).

## 9. Pédagogie et honnêteté

- **Débloquer les mondes** : seul l'examen final du monde précédent ouvre le monde suivant, jamais l'XP. Les leçons s'ouvrent dans l'ordre, et une leçon est validée à partir de 70 %.
- **Examens** : il faut 70 % au total et au moins 50 % dans chaque compétence évaluée. Si on tente l'examen avant d'avoir fini toutes les leçons, il faut 80 %. Aucune correction n'est donnée pendant l'examen ; le résultat détaille ensuite les compétences, les points forts et faibles, la grammaire et les mots manqués (ces mots reviennent en révision). Le niveau CECRL affiché est une **estimation provisoire**, **pas une certification**.
- **Révision espacée** : un mot n'est « maîtrisé » qu'après au moins 21 jours d'intervalle et au moins 3 rappels réussis (production, pas seulement reconnaissance). Il ne peut donc jamais être maîtrisé après une seule bonne réponse.
- **Écriture** : l'analyse se fait par règles (erreurs fréquentes des francophones, longueur, structure cible). C'est une aide, pas une correction humaine.
- **Statistiques** : toutes viennent de l'activité réelle. Rien n'est inventé.

---

## 10. Architecture

```
src/
  app/                 pages (App Router), API (/api/unlock, /api/professor, /api/health), manifest
  proxy.ts             contrôle d'accès (code + cookie signé)
  components/          interface (shell, compagnon, scènes, lecteur d'exercices…)
  content/             programme : mondes, leçons, vocabulaire, scénarios (validés par Zod)
  lib/engine/          moteurs purs : SRS, correction des réponses, écriture, progression, gamification
  lib/state/           état (Zod), actions, store, persistance IndexedDB
  lib/server/          code serveur uniquement : accès, IA, limitation de débit
  lib/sync.ts          synchronisation Supabase optionnelle
public/sw.js           service worker (hors ligne)
supabase/schema.sql    table et règles RLS
tests/                 tests unitaires (Vitest)
e2e/                   tests de bout en bout (Playwright)
```

Technologies : Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Zod, idb, Supabase JS. Polices auto‑hébergées (aucun appel externe).

Les URL de contenu utilisent des paramètres (`/lesson?id=…`, `/world?id=…`) : chaque page est donc un fichier statique unique, que le service worker peut mettre en cache pour un fonctionnement hors ligne complet.

## Système de design

La direction visuelle (« carnet de voyage »), la palette, la typographie et les règles d'interface sont décrites dans [`DESIGN.md`](DESIGN.md). Des captures se trouvent dans `docs/captures/`, et la fiche du compagnon Come Back dans `docs/compagnon/`.

## Outils de conception

Le skill Claude Code [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (licence MIT) est installé dans `.claude/skills/ui-ux-pro-max/`. Il fonctionne hors ligne (recherche dans des fichiers CSV locaux) et sert de référence pour les choix d'interface (accessibilité, zones tactiles, typographie). Il n'est pas utilisé par l'application elle-même.

Le CLI [Graphify](https://github.com/Graphify-Labs/graphify) (licence Apache-2.0) est installé au niveau du projet : skill dans `.claude/skills/graphify/`, hooks dans `.claude/settings.json`, règles dans `AGENTS.md`. Il transforme le code en graphe de connaissances interrogeable (`graphify query "…"`, `graphify explain …`), généré localement par analyse syntaxique, sans IA ni service externe. Le graphe est dans `graphify-out/` (`graph.html` s'ouvre dans un navigateur) ; `.graphifyignore` exclut les outils de `.claude/`.

Sur une nouvelle machine, installer le CLI (Python 3.11+ et [uv](https://docs.astral.sh/uv/)) puis reconstruire le graphe :

```bash
uv tool install "graphifyy[mcp]==0.9.129"
graphify update .
```

Sans le CLI, les hooks ne font rien (ils vérifient sa présence avant de s'exécuter).

Skills officiels d'Anthropic ([anthropics/skills](https://github.com/anthropics/skills), licence Apache-2.0), installés dans `.claude/skills/` : academy-guide, algorithmic-art, brand-guidelines, canvas-design, discernment-nudge, doc-coauthoring, frontend-design, internal-comms, mcp-builder, slack-gif-creator, theme-factory, web-artifacts-builder, webapp-testing. Les skills docx, pdf, pptx, xlsx, skill-creator et claude-api ne sont pas copiés : ils sont déjà fournis par Claude Code.

