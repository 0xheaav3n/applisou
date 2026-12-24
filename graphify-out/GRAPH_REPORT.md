# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 177 files · ~365,945 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1338 nodes · 5215 edges · 63 communities (55 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `405af568`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- useAppState
- update
- app/page.tsx
- store.ts
- unlock/route.ts
- TravelMap.tsx
- Companion.tsx
- update
- schema.ts
- package.json
- compilerOptions
- runs.ts
- WorldScene.tsx
- AppShell.tsx
- groom/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- ambience.ts
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- world/page.tsx
- postcss.config.mjs
- RunPlayer.tsx
- Companion
- PathScenery.tsx
- react
- gamification.ts
- cx
- vocabulary/page.tsx
- event/page.tsx
- sync.ts
- JourneyCutscene.tsx
- next.config.ts
- curriculum.test.ts
- audio.tsx
- StageDive.tsx
- types.ts
- framer-motion
- ambience.ts
- eslint
- useAmbience
- hooks.ts
- yardRun.ts
- Icon
- ResultScreen.tsx
- vocab/index.ts
- LookEditor.tsx
- garden.test.ts
- GroomHorse.tsx
- db.ts
- Game
- engine.test.ts
- layout.tsx
- CoinFlight.tsx
- RecognitionLike
- health/route.ts
- offline/page.tsx
- GuidePortrait.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 102 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 76 edges
5. `Companion()` - 71 edges
6. `react` - 66 edges
7. `Card()` - 51 edges
8. `update()` - 50 edges
9. `framer-motion` - 43 edges
10. `LinkButton()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Exercices vivants` --references--> `TrailProgress()`  [INFERRED]
  DESIGN.md → src/components/run/RunDecor.tsx
- `Exercices vivants` --references--> `RunSceneBand()`  [INFERRED]
  DESIGN.md → src/components/run/RunDecor.tsx

## Import Cycles
- None detected.

## Communities (63 total, 8 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.16
Nodes (23): Boss(), BossPage(), JOURNEY, TAG_LABELS, WORLD_BY_ID, worldLessons(), WORLDS, Skill (+15 more)

### Community 1 - "useAppState"
Cohesion: 0.27
Nodes (19): Preface(), Grammar(), Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats() (+11 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (31): AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing() (+23 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.22
Nodes (18): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+10 more)

### Community 4 - "store.ts"
Cohesion: 0.19
Nodes (19): importJson(), requestPersistentStorage(), saveState(), afterSaveHooks, emit(), flush(), getServerSnapshot(), getStatusSnapshot() (+11 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.09
Nodes (38): AlbumPage(), Detail(), go(), noop(), Palette, PALETTES, SouvenirCard, souvenirDate() (+30 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (37): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+29 more)

### Community 8 - "update"
Cohesion: 0.09
Nodes (36): feed(), pull(), Bubble(), ScenarioPage(), ScenarioView(), choose(), dictate(), submitFree() (+28 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (69): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+61 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+14 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.17
Nodes (30): wordIdsForWorld(), Exercise, VocabEntry, VOCAB, dailyQuests(), weeklyQuests(), hashString(), rng() (+22 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (70): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter() (+62 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (23): L'ouverture du box, AppShell(), BottomNav(), IMMERSIVE, NAV, Splash(), STOPS, StorageError() (+15 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.28
Nodes (11): Result, SHAPES, Effect, groomingSession(), GroomStep, PartId, PARTS, STEPS (+3 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+5 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (29): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, Le moment fort (un seul par écran), Le potager de Come Back (`/garden`) (+21 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "ambience.ts"
Cohesion: 0.27
Nodes (9): rnd(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, LIGHT_RIGS, DayPhase (+1 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.27
Nodes (10): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+2 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "world/page.tsx"
Cohesion: 0.17
Nodes (19): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), LessonPopover(), NodeKind, PathNode() (+11 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.19
Nodes (24): Exercices vivants, SpeakInline(), useTts(), setQuietFeedback(), RunCoach(), RunSceneBand(), TrailProgress(), describeExercise() (+16 more)

### Community 28 - "Companion"
Cohesion: 0.19
Nodes (24): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), Basket(), GardenPage(), SKY (+16 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (13): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+5 more)

### Community 30 - "react"
Cohesion: 0.24
Nodes (15): next, react, Practice(), PracticePage(), Discover(), DiscoverPage(), Review(), ReviewPage() (+7 more)

### Community 31 - "gamification.ts"
Cohesion: 0.05
Nodes (78): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+70 more)

### Community 32 - "cx"
Cohesion: 0.16
Nodes (29): AudioButton(), ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+21 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.18
Nodes (19): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), WholeCarrot(), MasteryPlant(), PLANT_ORDER (+11 more)

### Community 34 - "event/page.tsx"
Cohesion: 0.18
Nodes (27): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+19 more)

### Community 35 - "sync.ts"
Cohesion: 0.22
Nodes (13): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), startSync() (+5 more)

### Community 36 - "JourneyCutscene.tsx"
Cohesion: 0.10
Nodes (40): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+32 more)

### Community 38 - "curriculum.test.ts"
Cohesion: 0.17
Nodes (10): vitest, Said, LESSONS, Scenario, SCENARIO_BY_ID, ScenarioReply, SCENARIOS, ScenarioTurn (+2 more)

### Community 39 - "audio.tsx"
Cohesion: 0.18
Nodes (17): play(), useDialoguePlayer(), useSpeechOptions(), englishVoices(), onVoicesChanged(), pickVoices(), PREFERRED, RecognitionHandle (+9 more)

### Community 40 - "StageDive.tsx"
Cohesion: 0.28
Nodes (13): SkyTint(), DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive, diveAllowed() (+5 more)

### Community 41 - "types.ts"
Cohesion: 0.15
Nodes (12): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+4 more)

### Community 42 - "framer-motion"
Cohesion: 0.20
Nodes (13): framer-motion, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), flameTier() (+5 more)

### Community 43 - "ambience.ts"
Cohesion: 0.29
Nodes (9): Ambience, compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe() (+1 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "useAmbience"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 46 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 47 - "yardRun.ts"
Cohesion: 0.31
Nodes (7): YARD_THEME_BY_ID, YARD_THEMES, YardPhrase, YardTheme, Step, phraseOrder(), tiles()

### Community 48 - "Icon"
Cohesion: 0.16
Nodes (22): Hub(), HubCard(), UnlockPage(), Hub(), seen(), ThemeSheet(), Yard(), YardPage() (+14 more)

### Community 49 - "ResultScreen.tsx"
Cohesion: 0.20
Nodes (15): Lesson(), LessonPage(), PortalIn(), takeOrigin(), expectedAnswer(), BOX, Box(), Mistakes() (+7 more)

### Community 50 - "vocab/index.ts"
Cohesion: 0.16
Nodes (11): POS, Pos, Topic, A2, B1, B2, C1, parseVocab() (+3 more)

### Community 51 - "LookEditor.tsx"
Cohesion: 0.17
Nodes (14): LookCtx, Choice(), Group(), CoatId, COATS, DEFAULT_LOOK, FaceId, FACES (+6 more)

### Community 52 - "garden.test.ts"
Cohesion: 0.24
Nodes (11): Carrot(), CARROT_STAGES, CarrotStage, carrotStage(), gardenCounts(), gardenPlots(), Plot, PLOTS (+3 more)

### Community 53 - "GroomHorse.tsx"
Cohesion: 0.19
Nodes (9): FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK, darken() (+1 more)

### Community 54 - "db.ts"
Cohesion: 0.31
Nodes (10): Data(), exportJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs() (+2 more)

### Community 55 - "Game"
Cohesion: 0.31
Nodes (9): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+1 more)

### Community 56 - "engine.test.ts"
Cohesion: 0.35
Nodes (9): checkAnswer(), CheckResult, CONTRACTIONS, diffWords(), levenshtein(), normalize(), SPELLING_VARIANTS, tolerance() (+1 more)

### Community 57 - "layout.tsx"
Cohesion: 0.33
Nodes (4): @fontsource-variable/fraunces, metadata, RootLayout(), viewport

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Icon`, `useAppState`, `update`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `update`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `ambience.ts`, `BigCelebration.tsx`, `world/page.tsx`, `RunPlayer.tsx`, `Companion`, `PathScenery.tsx`, `gamification.ts`, `cx`, `vocabulary/page.tsx`, `event/page.tsx`, `sync.ts`, `JourneyCutscene.tsx`, `audio.tsx`, `StageDive.tsx`, `framer-motion`, `ambience.ts`, `useAmbience`, `hooks.ts`, `Icon`, `ResultScreen.tsx`, `GroomHorse.tsx`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.13781512605042018 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `Icon`, `update`, `app/page.tsx`, `unlock/route.ts`, `update`, `package.json`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `world/page.tsx`, `RunPlayer.tsx`, `Companion`, `gamification.ts`, `vocabulary/page.tsx`, `event/page.tsx`, `JourneyCutscene.tsx`, `next.config.ts`, `StageDive.tsx`, `framer-motion`, `Icon`, `ResultScreen.tsx`, `layout.tsx`, `health/route.ts`, `offline/page.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `unlock/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1014799154334038 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `Icon`, `useAppState`, `update`, `app/page.tsx`, `TravelMap.tsx`, `update`, `AppShell.tsx`, `groom/page.tsx`, `BigCelebration.tsx`, `world/page.tsx`, `RunPlayer.tsx`, `Companion`, `react`, `gamification.ts`, `cx`, `vocabulary/page.tsx`, `event/page.tsx`, `audio.tsx`, `framer-motion`, `ResultScreen.tsx`, `Game`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08668076109936575 - nodes in this community are weakly interconnected._