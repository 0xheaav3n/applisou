# Graph Report - english-odyssey  (2026-12-28)

## Corpus Check
- 184 files · ~387,852 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1387 nodes · 5347 edges · 48 communities (43 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `541a6e02`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vocabulary/page.tsx
- album/page.tsx
- professor/page.tsx
- Companion
- sync.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- Le voyage de Lisa (anciennement The English Odyssey)
- schema.ts
- package.json
- compilerOptions
- runs.ts
- WorldScene.tsx
- AppShell.tsx
- garden/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- Button
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- RecognitionLike
- postcss.config.mjs
- vitest
- CompanionStage
- Ambience.tsx
- types.ts
- event/page.tsx
- actions.ts
- RunPlayer.tsx
- gamification.ts
- useAppState
- audio.tsx
- world/page.tsx
- stable/page.tsx
- AppState
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- profile/page.tsx
- scenario/page.tsx
- todayKey
- LookEditor.tsx
- answer.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 105 edges
2. `cx()` - 98 edges
3. `useAppState()` - 94 edges
4. `Button()` - 76 edges
5. `Companion()` - 75 edges
6. `react` - 71 edges
7. `Card()` - 54 edges
8. `update()` - 51 edges
9. `framer-motion` - 48 edges
10. `LinkButton()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (48 total, 5 thin omitted)

### Community 0 - "vocabulary/page.tsx"
Cohesion: 0.20
Nodes (16): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, discoverableWords() (+8 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.16
Nodes (23): AlbumPage(), Cover(), Detail(), go(), noop(), FlipBook(), go(), onDragEnd() (+15 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.14
Nodes (35): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+27 more)

### Community 3 - "Companion"
Cohesion: 0.15
Nodes (16): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+8 more)

### Community 4 - "sync.ts"
Cohesion: 0.22
Nodes (14): @supabase/supabase-js, Sync(), onAfterSave(), getClient(), listeners, push(), signIn(), signOut() (+6 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.07
Nodes (36): FinalePage(), Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB (+28 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (33): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+25 more)

### Community 8 - "Le voyage de Lisa (anciennement The English Odyssey)"
Cohesion: 0.14
Nodes (12): 1. Lancer l'application en local, 2. Accès, 3. Synchronisation Supabase (optionnelle, offre gratuite), 4. Professeur IA (optionnel), 5. Déployer sur Vercel (offre gratuite, HTTPS automatique), 6. Installer sur iPhone, 7. Sauvegarder sa progression, 8. Pédagogie et honnêteté (+4 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (88): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+80 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.07
Nodes (59): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+51 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (81): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+73 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.07
Nodes (37): L'ouverture du box, metadata, RootLayout(), viewport, next(), AppShell(), BottomNav(), Celebrations() (+29 more)

### Community 15 - "garden/page.tsx"
Cohesion: 0.17
Nodes (23): Basket(), GardenPage(), feed(), pull(), Carrot(), WholeCarrot(), tap(), CARROT_STAGES (+15 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.09
Nodes (22): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+14 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "Button"
Cohesion: 0.17
Nodes (29): Passport(), BossNode(), ChapterBanner(), LessonPopover(), PathNode(), World(), Onboarding(), ActionBar() (+21 more)

### Community 21 - "store.ts"
Cohesion: 0.14
Nodes (28): importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs(), requestPersistentStorage() (+20 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (20): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+12 more)

### Community 29 - "Ambience.tsx"
Cohesion: 0.18
Nodes (14): Rapidité, PLOUGH, RAINBOW, Rainbow(), rnd(), Stars(), TINT, Weather() (+6 more)

### Community 32 - "types.ts"
Cohesion: 0.18
Nodes (10): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, dayStatsSchema, runSchema (+2 more)

### Community 33 - "event/page.tsx"
Cohesion: 0.20
Nodes (25): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+17 more)

### Community 34 - "actions.ts"
Cohesion: 0.19
Nodes (26): Skill, starsFor(), daysBetween(), isGraded(), runScore(), newCard(), ReviewKind, addXp() (+18 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.12
Nodes (30): Exercices vivants, setQuietFeedback(), DRIFT, Drifter, DrifterArt(), RunCoach(), RunDrifters(), RunSceneBand() (+22 more)

### Community 36 - "gamification.ts"
Cohesion: 0.08
Nodes (44): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+36 more)

### Community 37 - "useAppState"
Cohesion: 0.07
Nodes (65): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+57 more)

### Community 39 - "audio.tsx"
Cohesion: 0.14
Nodes (22): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), WordCard(), Animal (+14 more)

### Community 40 - "world/page.tsx"
Cohesion: 0.05
Nodes (88): Corrections : défilement, dialogues, personnages, boutons, framer-motion, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), greeting(), HomePage() (+80 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.26
Nodes (11): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), Kicker() (+3 more)

### Community 43 - "AppState"
Cohesion: 0.33
Nodes (9): exportJson(), BackupNudge(), BACKUP_EVERY_DAYS, backupDue(), exportBackup(), snoozeBackup(), Achievement, AppState (+1 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.11
Nodes (27): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+19 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 48 - "profile/page.tsx"
Cohesion: 0.20
Nodes (19): Data(), Install(), LastExport(), NameField(), ProfilePage(), Settings(), set(), Stamps() (+11 more)

### Community 50 - "scenario/page.tsx"
Cohesion: 0.14
Nodes (17): Preface(), Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), start(), Scenario (+9 more)

### Community 56 - "todayKey"
Cohesion: 0.13
Nodes (21): META, SessionPage(), finish(), ChestArt(), ChestNode(), open(), METRIC_ICON, METRIC_TONE (+13 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 60 - "answer.ts"
Cohesion: 0.18
Nodes (15): submitFree(), feedbackFx(), submit(), fillBlank(), submit(), submit(), submit(), checkAnswer() (+7 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `vocabulary/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `Companion`, `sync.ts`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `store.ts`, `CompanionStage`, `Ambience.tsx`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `audio.tsx`, `world/page.tsx`, `stable/page.tsx`, `AppState`, `groom/page.tsx`, `PathScenery.tsx`, `profile/page.tsx`, `scenario/page.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13765182186234817 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `vocabulary/page.tsx`, `event/page.tsx`, `professor/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `professor/route.ts`, `world/page.tsx`, `package.json`, `groom/page.tsx`, `AppShell.tsx`, `dependencies`, `scenario/page.tsx`, `todayKey`, `CompanionStage`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06951219512195123 - nodes in this community are weakly interconnected._
- **Why does `useAppState()` connect `useAppState` to `vocabulary/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `TravelMap.tsx`, `AppShell.tsx`, `garden/page.tsx`, `Button`, `store.ts`, `Ambience.tsx`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `audio.tsx`, `world/page.tsx`, `stable/page.tsx`, `groom/page.tsx`, `profile/page.tsx`, `scenario/page.tsx`, `todayKey`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._