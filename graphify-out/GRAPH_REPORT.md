# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 175 files · ~364,251 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1328 nodes · 5171 edges · 49 communities (45 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c5f41ad`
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
- garden/page.tsx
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
- actions.ts
- postcss.config.mjs
- RunPlayer.tsx
- Icon
- PathScenery.tsx
- react
- gamification.ts
- ambient.ts
- vocabulary/page.tsx
- event/page.tsx
- sync.ts
- framer-motion
- next
- vitest
- scenario/page.tsx
- StageDive.tsx
- types.ts
- WeekStrip.tsx
- ambience.ts
- eslint
- useAmbience
- hooks.ts
- content/yard.ts
- SessionPage

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 102 edges
2. `cx()` - 93 edges
3. `useAppState()` - 87 edges
4. `Button()` - 76 edges
5. `Companion()` - 69 edges
6. `react` - 66 edges
7. `Card()` - 51 edges
8. `update()` - 50 edges
9. `LinkButton()` - 42 edges
10. `HomePage()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (49 total, 4 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.12
Nodes (31): Boss(), BossPage(), Lesson(), LessonPage(), NodeKind, Tone, TONES, WIND (+23 more)

### Community 1 - "useAppState"
Cohesion: 0.12
Nodes (38): Preface(), ScenarioView(), Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats() (+30 more)

### Community 2 - "update"
Cohesion: 0.15
Nodes (28): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Tab, TABS, Writing() (+20 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.21
Nodes (19): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+11 more)

### Community 4 - "store.ts"
Cohesion: 0.14
Nodes (28): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+20 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.13
Nodes (20): Palette, PALETTES, blob(), GB, GLINTS, HOPS, IE, leg() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.06
Nodes (53): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+45 more)

### Community 8 - "garden/page.tsx"
Cohesion: 0.06
Nodes (63): Basket(), GardenPage(), feed(), pull(), choose(), submitFree(), ChestArt(), ChestNode() (+55 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (82): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+74 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.17
Nodes (32): wordIdsForWorld(), Exercise, VOCAB, dailyQuests(), weeklyQuests(), hashString(), rng(), sample() (+24 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (70): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter() (+62 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (24): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+16 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.10
Nodes (30): cap(), End(), Game(), apply(), next(), onUp(), pickTool(), say() (+22 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (29): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, Le moment fort (un seul par écran), Le potager de Come Back (`/garden`) (+21 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "ambience.ts"
Cohesion: 0.24
Nodes (10): rnd(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, LIGHT_RIGS, Ambience (+2 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "actions.ts"
Cohesion: 0.12
Nodes (39): META, finish(), answer(), Skill, starsFor(), daysBetween(), isGraded(), runScore() (+31 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (27): AudioButton(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), setQuietFeedback(), defaultSkill(), describeExercise() (+19 more)

### Community 28 - "Icon"
Cohesion: 0.13
Nodes (43): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), AlbumPage(), BossResultView(), Scenarios(), SKY (+35 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 30 - "react"
Cohesion: 0.20
Nodes (23): react, Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review() (+15 more)

### Community 31 - "gamification.ts"
Cohesion: 0.07
Nodes (47): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+39 more)

### Community 32 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.14
Nodes (25): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), Hub(), seen(), ThemeSheet() (+17 more)

### Community 34 - "event/page.tsx"
Cohesion: 0.21
Nodes (24): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+16 more)

### Community 35 - "sync.ts"
Cohesion: 0.23
Nodes (13): @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), signOut(), startSync() (+5 more)

### Community 36 - "framer-motion"
Cohesion: 0.10
Nodes (41): framer-motion, Detail(), go(), noop(), STOPS, ArrivalPostcard(), Ferry(), FerryVoyage() (+33 more)

### Community 37 - "next"
Cohesion: 0.14
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 39 - "scenario/page.tsx"
Cohesion: 0.06
Nodes (36): Bubble(), Said, ScenarioPage(), dictate(), GuidePortrait(), HAIR, SKIN, start() (+28 more)

### Community 40 - "StageDive.tsx"
Cohesion: 0.26
Nodes (14): Hero(), SkyTint(), DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive (+6 more)

### Community 41 - "types.ts"
Cohesion: 0.17
Nodes (12): SKILLS, appStateSchema, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, emptyCounters() (+4 more)

### Community 42 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 43 - "ambience.ts"
Cohesion: 0.33
Nodes (8): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience()

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "useAmbience"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 46 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 47 - "content/yard.ts"
Cohesion: 0.40
Nodes (4): YARD_THEME_BY_ID, YARD_THEMES, YardPhrase, YardTheme

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Icon`, `useAppState`, `update`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `garden/page.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `ambience.ts`, `BigCelebration.tsx`, `RunPlayer.tsx`, `Icon`, `PathScenery.tsx`, `gamification.ts`, `vocabulary/page.tsx`, `event/page.tsx`, `sync.ts`, `framer-motion`, `scenario/page.tsx`, `StageDive.tsx`, `ambience.ts`, `useAmbience`, `hooks.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.11861861861861862 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Icon`, `useAppState`, `update`, `app/page.tsx`, `unlock/route.ts`, `package.json`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `actions.ts`, `RunPlayer.tsx`, `Icon`, `react`, `gamification.ts`, `vocabulary/page.tsx`, `event/page.tsx`, `framer-motion`, `scenario/page.tsx`, `StageDive.tsx`, `WeekStrip.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `useAppState` be split into smaller, more focused modules?**
  _Cohesion score 0.12367864693446089 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `Icon`, `useAppState`, `update`, `app/page.tsx`, `TravelMap.tsx`, `garden/page.tsx`, `AppShell.tsx`, `groom/page.tsx`, `BigCelebration.tsx`, `actions.ts`, `RunPlayer.tsx`, `react`, `gamification.ts`, `vocabulary/page.tsx`, `event/page.tsx`, `framer-motion`, `scenario/page.tsx`, `WeekStrip.tsx`, `SessionPage`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14022988505747128 - nodes in this community are weakly interconnected._