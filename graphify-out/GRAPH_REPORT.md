# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 178 files · ~374,211 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1350 nodes · 5218 edges · 49 communities (45 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `827d1db0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- update
- scenario/page.tsx
- professor/page.tsx
- levelInfo
- sync.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- LookEditor.tsx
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
- SessionJournal.tsx
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- Icon
- postcss.config.mjs
- gamification.ts
- CompanionStage
- app/page.tsx
- types.ts
- GuidePortrait.tsx
- RunDecor.tsx
- garden/page.tsx
- actions.ts
- RunPlayer.tsx
- db.ts
- event/page.tsx
- primitives.tsx
- audio.tsx
- useMat
- evening.ts
- stable/page.tsx
- Data
- ShopProps
- useAppState
- CoinFlight.tsx
- Button
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 103 edges
2. `cx()` - 97 edges
3. `useAppState()` - 91 edges
4. `Companion()` - 75 edges
5. `Button()` - 74 edges
6. `react` - 70 edges
7. `Card()` - 52 edges
8. `update()` - 48 edges
9. `framer-motion` - 48 edges
10. `LinkButton()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (49 total, 4 thin omitted)

### Community 0 - "update"
Cohesion: 0.13
Nodes (17): CollectionPage(), buy(), Reveal(), set(), META, SessionPage(), finish(), Celebrations() (+9 more)

### Community 1 - "scenario/page.tsx"
Cohesion: 0.19
Nodes (13): Bubble(), ScenarioPage(), ScenarioView(), dictate(), Recognition(), recognize(), sttSupported(), noopSubscribe() (+5 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.13
Nodes (31): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Tab, TABS, Writing() (+23 more)

### Community 3 - "levelInfo"
Cohesion: 0.17
Nodes (18): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, expectedAnswer() (+10 more)

### Community 4 - "sync.ts"
Cohesion: 0.21
Nodes (14): @supabase/supabase-js, onAfterSave(), appStateSchema, getClient(), listeners, push(), signIn(), signOut() (+6 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.07
Nodes (35): FinalePage(), Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB (+27 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.10
Nodes (27): ACCESSORY_AT, Body(), Coat, Companion(), Ears(), Face(), FaceMark(), Forelock() (+19 more)

### Community 8 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (83): ArrivalPostcard(), Postcard(), buildText(), dict(), DistributiveOmit, Extra, fill(), fix() (+75 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.08
Nodes (53): vitest, Said, Match(), cell(), tryPair(), COUNTRIES, EXERCISE_BY_ID, LESSONS (+45 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (72): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+64 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.14
Nodes (18): L'ouverture du box, metadata, RootLayout(), viewport, AppShell(), BottomNav(), IMMERSIVE, NAV (+10 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.15
Nodes (18): Result, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+10 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (34): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+26 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "SessionJournal.tsx"
Cohesion: 0.25
Nodes (12): Fig(), LETTERS, MONTHS, SessionJournal(), flameTier(), LOOK, StreakFlame(), LETTERS (+4 more)

### Community 21 - "store.ts"
Cohesion: 0.16
Nodes (17): StorageError(), requestPersistentStorage(), saveStateSync(), afterSaveHooks, emit(), flush(), getServerSnapshot(), getStatus() (+9 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "Icon"
Cohesion: 0.18
Nodes (31): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), Passport(), Shop() (+23 more)

### Community 27 - "gamification.ts"
Cohesion: 0.09
Nodes (33): CARD_IN, CollectionPageRoute(), SLOT_ICONS, SLOTS, Source, sourceOf(), Tab, useUntilMidnight() (+25 more)

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (21): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+13 more)

### Community 29 - "app/page.tsx"
Cohesion: 0.05
Nodes (72): greeting(), HomePage(), STOP_ICON, STOP_LABEL, Hero(), PLOUGH, RAINBOW, Rainbow() (+64 more)

### Community 30 - "types.ts"
Cohesion: 0.18
Nodes (11): bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, emptyCounters(), initialState(), Run (+3 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "RunDecor.tsx"
Cohesion: 0.33
Nodes (8): Exercices vivants, DRIFT, Drifter, DrifterArt(), RunCoach(), RunDrifters(), RunSceneBand(), TrailProgress()

### Community 33 - "garden/page.tsx"
Cohesion: 0.08
Nodes (43): Basket(), GardenPage(), feed(), pull(), ChestArt(), ChestNode(), open(), cap() (+35 more)

### Community 34 - "actions.ts"
Cohesion: 0.05
Nodes (87): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), Lesson() (+79 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (22): setQuietFeedback(), defaultSkill(), describeExercise(), Explain(), FeedbackBar(), pickPraise(), PRAISE, ReactingPony() (+14 more)

### Community 36 - "db.ts"
Cohesion: 0.44
Nodes (8): clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs(), saveState(), snapshot()

### Community 37 - "event/page.tsx"
Cohesion: 0.20
Nodes (25): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+17 more)

### Community 38 - "primitives.tsx"
Cohesion: 0.17
Nodes (22): AlbumPage(), Cover(), Detail(), go(), noop(), FlipBook(), go(), onDragEnd() (+14 more)

### Community 39 - "audio.tsx"
Cohesion: 0.14
Nodes (25): End(), Game(), next(), GroomPage(), ToolIcon(), AudioButton(), play(), SpeakInline() (+17 more)

### Community 40 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 41 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 42 - "stable/page.tsx"
Cohesion: 0.29
Nodes (10): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), ItemThumb(), HangingRosette(), Rosette() (+2 more)

### Community 43 - "Data"
Cohesion: 0.60
Nodes (5): Data(), exportJson(), importJson(), replaceState(), migrate()

### Community 45 - "useAppState"
Cohesion: 0.11
Nodes (42): Preface(), Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats(), Sync() (+34 more)

### Community 46 - "CoinFlight.tsx"
Cohesion: 0.50
Nodes (3): Burst, CoinFlight(), CoinFlightDetail

### Community 50 - "Button"
Cohesion: 0.11
Nodes (35): submitFree(), ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+27 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `actions.ts` to `update`, `scenario/page.tsx`, `professor/page.tsx`, `levelInfo`, `sync.ts`, `TravelMap.tsx`, `Companion.tsx`, `schema.ts`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `SessionJournal.tsx`, `store.ts`, `Icon`, `gamification.ts`, `CompanionStage`, `app/page.tsx`, `GuidePortrait.tsx`, `RunDecor.tsx`, `garden/page.tsx`, `RunPlayer.tsx`, `event/page.tsx`, `primitives.tsx`, `audio.tsx`, `evening.ts`, `stable/page.tsx`, `useAppState`, `CoinFlight.tsx`, `Button`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._
- **Why does `next` connect `actions.ts` to `update`, `scenario/page.tsx`, `professor/page.tsx`, `RunPlayer.tsx`, `professor/route.ts`, `event/page.tsx`, `package.json`, `useAppState`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `SessionJournal.tsx`, `Icon`, `gamification.ts`, `CompanionStage`, `app/page.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `update`, `scenario/page.tsx`, `professor/page.tsx`, `levelInfo`, `TravelMap.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `SessionJournal.tsx`, `gamification.ts`, `app/page.tsx`, `garden/page.tsx`, `actions.ts`, `RunPlayer.tsx`, `event/page.tsx`, `primitives.tsx`, `audio.tsx`, `stable/page.tsx`, `useAppState`, `Button`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07051282051282051 - nodes in this community are weakly interconnected._