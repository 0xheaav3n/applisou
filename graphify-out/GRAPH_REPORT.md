# Graph Report - english-odyssey  (2026-12-25)

## Corpus Check
- 172 files · ~366,892 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1315 nodes · 5087 edges · 48 communities (41 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9ce37834`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- LookEditor.tsx
- RunPlayer.tsx
- useAppState
- store.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- world/page.tsx
- schema.ts
- package.json
- compilerOptions
- runs.ts
- WorldScene.tsx
- AppShell.tsx
- GroomHorse.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- actions.ts
- boss/page.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- Icon
- postcss.config.mjs
- sync.ts
- db.ts
- app/page.tsx
- vitest
- health/route.ts
- offline/page.tsx
- garden/page.tsx
- useAppState
- groom/page.tsx
- framer-motion
- gamification.ts
- Companion
- profile/page.tsx
- SessionJournal.tsx
- evening.ts
- vocabulary/page.tsx
- types.ts
- souvenirImage.ts
- next.config.ts
- scenario/page.tsx
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 99 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 74 edges
5. `Companion()` - 71 edges
6. `react` - 66 edges
7. `Card()` - 51 edges
8. `update()` - 48 edges
9. `framer-motion` - 43 edges
10. `LinkButton()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (48 total, 7 thin omitted)

### Community 0 - "react"
Cohesion: 0.21
Nodes (15): Lesson(), LessonPage(), finish(), expectedAnswer(), BOX, Box(), Mistakes(), promptOf() (+7 more)

### Community 1 - "LookEditor.tsx"
Cohesion: 0.15
Nodes (17): Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken(), DEFAULT_LOOK (+9 more)

### Community 2 - "RunPlayer.tsx"
Cohesion: 0.05
Nodes (84): Exercices vivants, AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+76 more)

### Community 3 - "useAppState"
Cohesion: 0.22
Nodes (17): Hub(), seen(), ThemeSheet(), Yard(), YardPage(), BlurWords(), IconBadge(), ListGroup() (+9 more)

### Community 4 - "store.ts"
Cohesion: 0.15
Nodes (22): importJson(), StorageError(), requestPersistentStorage(), saveStateSync(), afterSaveHooks, emit(), flush(), getServerSnapshot() (+14 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.06
Nodes (46): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ArrivalPostcard(), Postcard(), Palette (+38 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (41): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Companion() (+33 more)

### Community 8 - "world/page.tsx"
Cohesion: 0.10
Nodes (27): NodeKind, Tone, TONES, WIND, WorldPage(), TrotIn(), LESSON_BY_ID, TAG_LABELS (+19 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (85): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+77 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+18 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.08
Nodes (56): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+48 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (70): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter() (+62 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.10
Nodes (24): L'ouverture du box, metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss() (+16 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.14
Nodes (16): LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+8 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+9 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (31): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, La carte du voyage (`TravelMap`), Le moment fort (un seul par écran) (+23 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "actions.ts"
Cohesion: 0.16
Nodes (29): advance(), answer(), Skill, starsFor(), daysBetween(), isGraded(), runScore(), newCard() (+21 more)

### Community 21 - "boss/page.tsx"
Cohesion: 0.36
Nodes (9): Boss(), BossPage(), BossResultView(), PortalIn(), takeOrigin(), bossAccess(), provisionalLevel(), worldProgress() (+1 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "Icon"
Cohesion: 0.16
Nodes (28): Hub(), HubCard(), Grammar(), SKY, SLOTS, StableArt(), StablePage(), BossNode() (+20 more)

### Community 27 - "sync.ts"
Cohesion: 0.23
Nodes (13): @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), signOut(), startSync() (+5 more)

### Community 28 - "db.ts"
Cohesion: 0.44
Nodes (8): clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs(), saveState(), snapshot()

### Community 29 - "app/page.tsx"
Cohesion: 0.05
Nodes (70): greeting(), HomePage(), STOP_ICON, STOP_LABEL, Hero(), rnd(), SkyTint(), Stars() (+62 more)

### Community 33 - "garden/page.tsx"
Cohesion: 0.18
Nodes (21): Basket(), GardenPage(), feed(), pull(), Carrot(), WholeCarrot(), getWord(), CARROT_STAGES (+13 more)

### Community 34 - "useAppState"
Cohesion: 0.22
Nodes (14): next, react, Practice(), PracticePage(), Discover(), DiscoverPage(), Review(), ReviewPage() (+6 more)

### Community 35 - "groom/page.tsx"
Cohesion: 0.13
Nodes (24): cap(), End(), Game(), apply(), next(), onUp(), pickTool(), say() (+16 more)

### Community 36 - "framer-motion"
Cohesion: 0.20
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 37 - "gamification.ts"
Cohesion: 0.06
Nodes (73): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+65 more)

### Community 38 - "Companion"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 39 - "profile/page.tsx"
Cohesion: 0.18
Nodes (25): Data(), Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats(), Sync() (+17 more)

### Community 42 - "SessionJournal.tsx"
Cohesion: 0.14
Nodes (13): META, SessionPage(), Fig(), LETTERS, MONTHS, SessionJournal(), IconName, PATHS (+5 more)

### Community 43 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 45 - "vocabulary/page.tsx"
Cohesion: 0.18
Nodes (20): set(), Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER (+12 more)

### Community 46 - "types.ts"
Cohesion: 0.18
Nodes (10): SKILLS, appStateSchema, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, runSchema (+2 more)

### Community 47 - "souvenirImage.ts"
Cohesion: 0.23
Nodes (17): AlbumPage(), Detail(), go(), noop(), SouvenirCard, souvenirDate(), SouvenirInfo, shortPlace() (+9 more)

### Community 50 - "scenario/page.tsx"
Cohesion: 0.13
Nodes (20): Preface(), Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), Mode, NonePanel() (+12 more)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `react`, `RunPlayer.tsx`, `useAppState`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `world/page.tsx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `boss/page.tsx`, `Icon`, `sync.ts`, `app/page.tsx`, `garden/page.tsx`, `groom/page.tsx`, `framer-motion`, `gamification.ts`, `Companion`, `profile/page.tsx`, `SessionJournal.tsx`, `evening.ts`, `vocabulary/page.tsx`, `souvenirImage.ts`, `scenario/page.tsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `LookEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `react`, `RunPlayer.tsx`, `useAppState`, `professor/route.ts`, `TravelMap.tsx`, `world/page.tsx`, `package.json`, `AppShell.tsx`, `dependencies`, `boss/page.tsx`, `app/page.tsx`, `health/route.ts`, `offline/page.tsx`, `groom/page.tsx`, `framer-motion`, `gamification.ts`, `SessionJournal.tsx`, `vocabulary/page.tsx`, `next.config.ts`, `scenario/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `RunPlayer.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05212716222533895 - nodes in this community are weakly interconnected._
- **Why does `Le voyage de Lisa — système de design` connect `The English Odyssey` to `RunPlayer.tsx`, `WorldScene.tsx`, `TravelMap.tsx`, `AppShell.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._