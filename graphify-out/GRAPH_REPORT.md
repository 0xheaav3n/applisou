# Graph Report - english-odyssey  (2026-12-29)

## Corpus Check
- 185 files · ~392,945 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1392 nodes · 5389 edges · 62 communities (56 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `09622dbd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vocabulary/page.tsx
- album/page.tsx
- professor/page.tsx
- Companion
- adventure/page.tsx
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- framer-motion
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
- vocab/index.ts
- GuidePortrait.tsx
- levelInfo
- GroomHorse.tsx
- event/page.tsx
- types.ts
- RunPlayer.tsx
- gamification.ts
- actions.ts
- useAppState
- world/page.tsx
- app/page.tsx
- update
- stable/page.tsx
- StageDive.tsx
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- Game
- speech.ts
- ambience.ts
- scenario/page.tsx
- Icon
- random.ts
- sync.ts
- profile/page.tsx
- Settings
- session/page.tsx
- LookEditor.tsx
- AppState
- evening.ts
- FlipBook.tsx
- CoinFlight.tsx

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
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (62 total, 6 thin omitted)

### Community 0 - "vocabulary/page.tsx"
Cohesion: 0.17
Nodes (16): submitFree(), Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER (+8 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.21
Nodes (19): AlbumPage(), Cover(), Detail(), go(), noop(), SouvenirCard, souvenirDate(), SouvenirInfo (+11 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.23
Nodes (17): Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing(), Outcome (+9 more)

### Community 3 - "Companion"
Cohesion: 0.20
Nodes (9): Companion(), Ears(), Face(), Forelock(), ItemDefs(), Mood, ReactingPony(), DOOR (+1 more)

### Community 4 - "adventure/page.tsx"
Cohesion: 0.42
Nodes (10): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ParallaxMedia(), ScrollCard(), useTouch() (+2 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.07
Nodes (38): FinalePage(), Stats(), Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR (+30 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (33): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+25 more)

### Community 8 - "framer-motion"
Cohesion: 0.21
Nodes (13): framer-motion, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), flameTier() (+5 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (74): BRIDGE_CHAPTER, buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson() (+66 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.20
Nodes (23): wordIdsForWorld(), worldLessons(), Exercise, VocabEntry, sample(), shuffle(), buildBossRun(), buildDiscoverRun() (+15 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (81): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+73 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (23): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+15 more)

### Community 15 - "garden/page.tsx"
Cohesion: 0.11
Nodes (32): Basket(), GardenPage(), feed(), pull(), Carrot(), WholeCarrot(), PetCompanion(), tap() (+24 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (34): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Formes et profondeur, L'ouverture du box (+26 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "Button"
Cohesion: 0.12
Nodes (33): Finitions vivantes, ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+25 more)

### Community 21 - "store.ts"
Cohesion: 0.16
Nodes (23): clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs(), requestPersistentStorage(), saveState() (+15 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (20): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+12 more)

### Community 29 - "vocab/index.ts"
Cohesion: 0.11
Nodes (18): POS, Pos, Topic, TOPICS, vocabEntrySchema, A2, B1, B2 (+10 more)

### Community 30 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 31 - "levelInfo"
Cohesion: 0.19
Nodes (16): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, expectedAnswer() (+8 more)

### Community 32 - "GroomHorse.tsx"
Cohesion: 0.24
Nodes (7): FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK

### Community 33 - "event/page.tsx"
Cohesion: 0.19
Nodes (26): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+18 more)

### Community 34 - "types.ts"
Cohesion: 0.15
Nodes (13): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+5 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.13
Nodes (35): Exercices vivants, AudioButton(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), setQuietFeedback(), DRIFT (+27 more)

### Community 36 - "gamification.ts"
Cohesion: 0.09
Nodes (33): CARD_IN, buy(), CollectionPageRoute(), SLOT_ICONS, SLOTS, Source, sourceOf(), Tab (+25 more)

### Community 37 - "actions.ts"
Cohesion: 0.06
Nodes (66): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+58 more)

### Community 38 - "useAppState"
Cohesion: 0.20
Nodes (21): EverydayPage(), ICONS, Hub(), Hub(), seen(), ThemeSheet(), Yard(), YardPage() (+13 more)

### Community 39 - "world/page.tsx"
Cohesion: 0.14
Nodes (15): ANIMAL_SPOT, ChestArt(), ChestNode(), open(), NodeKind, Tone, TONES, WIND (+7 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.24
Nodes (17): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+9 more)

### Community 41 - "update"
Cohesion: 0.11
Nodes (35): AiChat(), send(), NameField(), finish(), METRIC_ICON, METRIC_TONE, QuestList(), QuestRow() (+27 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.29
Nodes (10): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), Kicker() (+2 more)

### Community 43 - "StageDive.tsx"
Cohesion: 0.30
Nodes (12): DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive, diveAllowed(), emit() (+4 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.28
Nodes (11): Result, SHAPES, Effect, groomingSession(), GroomStep, PartId, PARTS, STEPS (+3 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.09
Nodes (28): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+20 more)

### Community 47 - "Game"
Cohesion: 0.27
Nodes (10): cap(), End(), Game(), apply(), next(), onUp(), pickTool(), say() (+2 more)

### Community 48 - "speech.ts"
Cohesion: 0.13
Nodes (15): dictate(), start(), Accent, pickVoices(), PREFERRED, Recognition(), RecognitionHandle, recognize() (+7 more)

### Community 49 - "ambience.ts"
Cohesion: 0.33
Nodes (8): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience()

### Community 50 - "scenario/page.tsx"
Cohesion: 0.14
Nodes (15): Bubble(), Said, ScenarioPage(), ScenarioView(), WORLD_BY_ID, Scenario, SCENARIO_BY_ID, ScenarioReply (+7 more)

### Community 51 - "Icon"
Cohesion: 0.26
Nodes (19): CollectionPage(), Passport(), Reveal(), Shop(), action(), HubCard(), BossNode(), ChapterBanner() (+11 more)

### Community 52 - "random.ts"
Cohesion: 0.18
Nodes (17): Match(), cell(), tryPair(), YARD_THEME_BY_ID, YardPhrase, YardTheme, dailyQuests(), ensureDailyShop() (+9 more)

### Community 53 - "sync.ts"
Cohesion: 0.24
Nodes (12): @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), startSync(), onOnline() (+4 more)

### Community 54 - "profile/page.tsx"
Cohesion: 0.24
Nodes (14): Data(), exportJson(), importJson(), Install(), LastExport(), ProfilePage(), Stamps(), Sync() (+6 more)

### Community 55 - "Settings"
Cohesion: 0.19
Nodes (12): Settings(), set(), play(), Animal, ANIMALS, StopAnimal(), tap(), Toggle() (+4 more)

### Community 56 - "session/page.tsx"
Cohesion: 0.14
Nodes (16): META, SessionPage(), sessionBlockMinutes(), currentWorld(), fastTrack(), nextLesson(), worldStarted(), noopSubscribe() (+8 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 58 - "AppState"
Cohesion: 0.38
Nodes (8): BackupNudge(), BACKUP_EVERY_DAYS, backupDue(), exportBackup(), snoozeBackup(), Achievement, AppState, useSyncStatus()

### Community 59 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 60 - "FlipBook.tsx"
Cohesion: 0.60
Nodes (4): FlipBook(), go(), onDragEnd(), Page()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `actions.ts` to `vocabulary/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `adventure/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `framer-motion`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `store.ts`, `CompanionStage`, `GuidePortrait.tsx`, `levelInfo`, `GroomHorse.tsx`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `world/page.tsx`, `app/page.tsx`, `update`, `stable/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `PathScenery.tsx`, `ambience.ts`, `scenario/page.tsx`, `sync.ts`, `profile/page.tsx`, `Settings`, `session/page.tsx`, `AppState`, `evening.ts`, `FlipBook.tsx`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `next` connect `actions.ts` to `vocabulary/page.tsx`, `professor/page.tsx`, `adventure/page.tsx`, `professor/route.ts`, `framer-motion`, `package.json`, `AppShell.tsx`, `dependencies`, `CompanionStage`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `world/page.tsx`, `app/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `scenario/page.tsx`, `session/page.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `framer-motion` to `vocabulary/page.tsx`, `album/page.tsx`, `Companion`, `adventure/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `CompanionStage`, `levelInfo`, `GroomHorse.tsx`, `RunPlayer.tsx`, `gamification.ts`, `actions.ts`, `useAppState`, `world/page.tsx`, `app/page.tsx`, `stable/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `profile/page.tsx`, `Settings`, `LookEditor.tsx`, `FlipBook.tsx`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07545787545787545 - nodes in this community are weakly interconnected._