# Graph Report - english-odyssey  (2026-12-28)

## Corpus Check
- 182 files · ~387,035 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1375 nodes · 5295 edges · 63 communities (59 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fbb4329b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session/page.tsx
- album/page.tsx
- professor/page.tsx
- levelInfo
- sync.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- boss/page.tsx
- schema.ts
- package.json
- compilerOptions
- runs.ts
- WorldScene.tsx
- AppShell.tsx
- vocabulary/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- Button
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- levelInfo
- postcss.config.mjs
- vitest
- CompanionStage
- Ambience.tsx
- world/page.tsx
- GuidePortrait.tsx
- types.ts
- event/page.tsx
- actions.ts
- RunPlayer.tsx
- gamification.ts
- useAppState
- WorldScene
- audio.tsx
- app/page.tsx
- evening.ts
- stable/page.tsx
- LinkButton
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- next
- profile/page.tsx
- react
- scenario/page.tsx
- useMat
- GroomHorse.tsx
- WeekStrip.tsx
- adventure/page.tsx
- ambience.ts
- gamification.ts
- LookEditor.tsx
- haptic
- Game
- answer.ts
- primitives.tsx
- CoinFlight.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 103 edges
2. `cx()` - 97 edges
3. `useAppState()` - 93 edges
4. `Companion()` - 75 edges
5. `Button()` - 74 edges
6. `react` - 70 edges
7. `Card()` - 54 edges
8. `update()` - 48 edges
9. `framer-motion` - 48 edges
10. `LinkButton()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (63 total, 4 thin omitted)

### Community 0 - "session/page.tsx"
Cohesion: 0.31
Nodes (5): META, SessionPage(), finish(), QuestList(), markSessionBlock()

### Community 1 - "album/page.tsx"
Cohesion: 0.16
Nodes (23): AlbumPage(), Cover(), Detail(), go(), noop(), FlipBook(), go(), onDragEnd() (+15 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.15
Nodes (32): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+24 more)

### Community 3 - "levelInfo"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 4 - "sync.ts"
Cohesion: 0.20
Nodes (14): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), appStateSchema, getClient(), listeners, push(), signIn() (+6 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (25): ACCESSORY_AT, Body(), Coat, Ears(), Face(), FaceMark(), Forelock(), HAT_AT (+17 more)

### Community 8 - "boss/page.tsx"
Cohesion: 0.19
Nodes (17): Boss(), BossPage(), Preface(), TAG_LABELS, WORLD_BY_ID, sttSupported(), BOSS_EARLY_PASS, BOSS_PASS (+9 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (72): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+64 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.07
Nodes (55): EXERCISE_BY_ID, wordIdsForWorld(), worldLessons(), Exercise, POS, Pos, Topic, TOPICS (+47 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (81): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+73 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.12
Nodes (23): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+15 more)

### Community 15 - "vocabulary/page.tsx"
Cohesion: 0.08
Nodes (52): EverydayPage(), ICONS, Basket(), GardenPage(), feed(), pull(), Chip(), GROWTH (+44 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.05
Nodes (36): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+28 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "Button"
Cohesion: 0.14
Nodes (29): AudioButton(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill(), submit(), fillBlank() (+21 more)

### Community 21 - "store.ts"
Cohesion: 0.19
Nodes (19): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+11 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "levelInfo"
Cohesion: 0.18
Nodes (16): FinalePage(), ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), StopPicture() (+8 more)

### Community 28 - "CompanionStage"
Cohesion: 0.23
Nodes (22): framer-motion, Companion(), Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage() (+14 more)

### Community 29 - "Ambience.tsx"
Cohesion: 0.21
Nodes (14): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+6 more)

### Community 30 - "world/page.tsx"
Cohesion: 0.17
Nodes (27): BossResultView(), Passport(), BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), LessonPopover() (+19 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "types.ts"
Cohesion: 0.18
Nodes (11): SKILLS, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, emptyCounters(), initialState() (+3 more)

### Community 33 - "event/page.tsx"
Cohesion: 0.23
Nodes (21): Preface(), countdown(), EventBanner(), EventSparkles(), Draft, activeEvent(), buildEventRun(), completeEvent() (+13 more)

### Community 34 - "actions.ts"
Cohesion: 0.18
Nodes (26): LESSONS, Skill, xpForLevel(), daysBetween(), isGraded(), newCard(), review(), ReviewKind (+18 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.11
Nodes (37): Exercices vivants, SpeakInline(), useTts(), setQuietFeedback(), DRIFT, Drifter, DrifterArt(), RunCoach() (+29 more)

### Community 36 - "gamification.ts"
Cohesion: 0.12
Nodes (26): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Shop(), action(), SLOT_ICONS, SLOTS (+18 more)

### Community 37 - "useAppState"
Cohesion: 0.19
Nodes (20): Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review(), ReviewPage() (+12 more)

### Community 38 - "WorldScene"
Cohesion: 0.30
Nodes (12): DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive, diveAllowed(), emit() (+4 more)

### Community 39 - "audio.tsx"
Cohesion: 0.13
Nodes (20): Settings(), set(), play(), useDialoguePlayer(), useSpeechOptions(), Toggle(), englishVoices(), onVoicesChanged() (+12 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.18
Nodes (21): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+13 more)

### Community 41 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 42 - "stable/page.tsx"
Cohesion: 0.17
Nodes (16): Reveal(), NightLantern(), SKY, SLOTS, StableArt(), StablePage(), ItemDefs(), ItemThumb() (+8 more)

### Community 43 - "LinkButton"
Cohesion: 0.26
Nodes (14): Challenge(), EventPage(), EventPageRoute(), BOX, Box(), Mistakes(), promptOf(), ResultScreen() (+6 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.24
Nodes (13): End(), Result, SHAPES, ToolIcon(), Effect, groomingSession(), GroomStep, PartId (+5 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.13
Nodes (15): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+7 more)

### Community 47 - "next"
Cohesion: 0.12
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 48 - "profile/page.tsx"
Cohesion: 0.33
Nodes (12): Install(), NameField(), ProfilePage(), Stamps(), Stats(), Sync(), SectionTitle(), Stat() (+4 more)

### Community 49 - "react"
Cohesion: 0.36
Nodes (8): react, Lesson(), LessonPage(), LessonBackdrop(), PortalIn(), takeOrigin(), isBonusLesson(), isLessonUnlocked()

### Community 50 - "scenario/page.tsx"
Cohesion: 0.09
Nodes (25): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), start(), Scenario, SCENARIO_BY_ID (+17 more)

### Community 51 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 52 - "GroomHorse.tsx"
Cohesion: 0.17
Nodes (10): LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+2 more)

### Community 53 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 54 - "adventure/page.tsx"
Cohesion: 0.34
Nodes (12): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ParallaxMedia(), ScrollCard(), useTouch() (+4 more)

### Community 55 - "ambience.ts"
Cohesion: 0.33
Nodes (8): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience()

### Community 56 - "gamification.ts"
Cohesion: 0.12
Nodes (23): METRIC_ICON, METRIC_TONE, QuestRow(), Achievement, ACHIEVEMENT_BY_ID, DAILY_POOL, ensureDailyShop(), Item (+15 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.21
Nodes (12): Group(), CoatId, COATS, DEFAULT_LOOK, FaceId, FACES, Look, MANE_PAINT (+4 more)

### Community 58 - "haptic"
Cohesion: 0.27
Nodes (7): open(), PetCompanion(), tap(), Animal, ANIMALS, tap(), haptic()

### Community 59 - "Game"
Cohesion: 0.31
Nodes (8): cap(), Game(), apply(), next(), onUp(), pickTool(), say(), GroomPage()

### Community 60 - "answer.ts"
Cohesion: 0.36
Nodes (8): checkAnswer(), CheckResult, CONTRACTIONS, levenshtein(), normalize(), SPELLING_VARIANTS, tolerance(), wordOverlap()

### Community 61 - "primitives.tsx"
Cohesion: 0.33
Nodes (5): shine(), Size, SIZES, Variant, VARIANTS

### Community 62 - "CoinFlight.tsx"
Cohesion: 0.50
Nodes (3): Burst, CoinFlight(), CoinFlightDetail

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `album/page.tsx`, `professor/page.tsx`, `levelInfo`, `sync.ts`, `TravelMap.tsx`, `Companion.tsx`, `boss/page.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `vocabulary/page.tsx`, `dependencies`, `Button`, `levelInfo`, `CompanionStage`, `Ambience.tsx`, `world/page.tsx`, `GuidePortrait.tsx`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `WorldScene`, `audio.tsx`, `app/page.tsx`, `evening.ts`, `stable/page.tsx`, `LinkButton`, `groom/page.tsx`, `PathScenery.tsx`, `profile/page.tsx`, `scenario/page.tsx`, `GroomHorse.tsx`, `adventure/page.tsx`, `ambience.ts`, `haptic`, `primitives.tsx`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `session/page.tsx`, `professor/page.tsx`, `professor/route.ts`, `boss/page.tsx`, `package.json`, `AppShell.tsx`, `vocabulary/page.tsx`, `dependencies`, `CompanionStage`, `world/page.tsx`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `WorldScene`, `app/page.tsx`, `groom/page.tsx`, `react`, `scenario/page.tsx`, `WeekStrip.tsx`, `adventure/page.tsx`, `primitives.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08547008547008547 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `world/page.tsx` to `session/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `levelInfo`, `TravelMap.tsx`, `boss/page.tsx`, `AppShell.tsx`, `vocabulary/page.tsx`, `Button`, `levelInfo`, `event/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `audio.tsx`, `app/page.tsx`, `stable/page.tsx`, `LinkButton`, `groom/page.tsx`, `profile/page.tsx`, `scenario/page.tsx`, `WeekStrip.tsx`, `adventure/page.tsx`, `gamification.ts`, `Game`, `primitives.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07575757575757576 - nodes in this community are weakly interconnected._