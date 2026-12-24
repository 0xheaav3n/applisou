# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 172 files · ~361,571 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1306 nodes · 5056 edges · 51 communities (47 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5f149f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- world/page.tsx
- actions.ts
- update
- app/page.tsx
- store.ts
- unlock/route.ts
- TravelMap.tsx
- Companion.tsx
- Icon
- schema.ts
- package.json
- compilerOptions
- LookEditor.tsx
- WorldScene.tsx
- AppShell.tsx
- groom/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- primitives.tsx
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- runs.ts
- postcss.config.mjs
- RunPlayer.tsx
- adventure/page.tsx
- speech.ts
- useAppState
- gamification.ts
- app/page.tsx
- vocabulary/page.tsx
- garden/page.tsx
- RecognitionLike
- album/page.tsx
- ambient.ts
- answer.ts
- scenario/page.tsx
- framer-motion
- sync.ts
- useMat
- progression.ts
- eslint
- todayKey
- session/page.tsx
- types.ts
- hooks.ts
- evening.ts
- CoinFlight.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 100 edges
2. `cx()` - 91 edges
3. `useAppState()` - 87 edges
4. `Button()` - 72 edges
5. `Companion()` - 69 edges
6. `react` - 63 edges
7. `Card()` - 53 edges
8. `update()` - 50 edges
9. `LinkButton()` - 43 edges
10. `HomePage()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `SkyWash()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (51 total, 4 thin omitted)

### Community 0 - "world/page.tsx"
Cohesion: 0.17
Nodes (18): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), open(), NodeKind, Tone, TONES (+10 more)

### Community 1 - "actions.ts"
Cohesion: 0.17
Nodes (29): defaultSkill(), reviewKindOf(), advance(), answer(), Skill, starsFor(), daysBetween(), isGraded() (+21 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (31): AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing() (+23 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.08
Nodes (34): Hero(), rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind (+26 more)

### Community 4 - "store.ts"
Cohesion: 0.12
Nodes (32): Data(), exportJson(), importJson(), StorageError(), clearPending(), getBackup(), getDb(), listBackups() (+24 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.13
Nodes (20): Palette, PALETTES, blob(), GB, GLINTS, HOPS, IE, leg() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.10
Nodes (26): ACCESSORY_AT, Body(), Coat, Companion(), Ears(), Face(), FaceMark(), Forelock() (+18 more)

### Community 8 - "Icon"
Cohesion: 0.17
Nodes (28): Reveal(), Shop(), action(), HubCard(), UnlockPage(), LessonPopover(), PathNode(), ActionBar() (+20 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (80): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+72 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+14 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (22): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+14 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.11
Nodes (28): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+20 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.07
Nodes (28): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Le potager de Come Back (`/garden`), Mini-jeu « Préparer Come Back » (`/yard/groom`) (+20 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "primitives.tsx"
Cohesion: 0.09
Nodes (43): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+35 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.43
Nodes (7): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "runs.ts"
Cohesion: 0.07
Nodes (68): vitest, Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles() (+60 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.24
Nodes (17): setQuietFeedback(), describeExercise(), Explain(), FeedbackBar(), pickPraise(), PRAISE, REVIEW_KINDS, RunPlayer() (+9 more)

### Community 28 - "adventure/page.tsx"
Cohesion: 0.19
Nodes (22): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), AlbumPage(), SKY, SLOTS, StableArt() (+14 more)

### Community 29 - "speech.ts"
Cohesion: 0.16
Nodes (22): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), WordCard(), PATHS (+14 more)

### Community 30 - "useAppState"
Cohesion: 0.23
Nodes (21): Preface(), Hub(), Grammar(), Install(), NameField(), ProfilePage(), Settings(), set() (+13 more)

### Community 31 - "gamification.ts"
Cohesion: 0.08
Nodes (34): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), ShopProps, SLOT_ICONS, SLOTS, Source (+26 more)

### Community 32 - "app/page.tsx"
Cohesion: 0.18
Nodes (22): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HudPill() (+14 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.14
Nodes (24): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), Hub(), seen(), ThemeSheet() (+16 more)

### Community 34 - "garden/page.tsx"
Cohesion: 0.18
Nodes (22): Basket(), GardenPage(), feed(), pull(), Carrot(), WholeCarrot(), CARROT_STAGES, CarrotStage (+14 more)

### Community 36 - "album/page.tsx"
Cohesion: 0.15
Nodes (19): Detail(), go(), noop(), STOPS, ArrivalPostcard(), Postcard(), SouvenirCard, souvenirDate() (+11 more)

### Community 37 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 38 - "answer.ts"
Cohesion: 0.16
Nodes (17): submitFree(), feedbackFx(), submit(), fillBlank(), submit(), submit(), submit(), start() (+9 more)

### Community 39 - "scenario/page.tsx"
Cohesion: 0.14
Nodes (18): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), GuidePortrait(), HAIR, SKIN (+10 more)

### Community 40 - "framer-motion"
Cohesion: 0.20
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 41 - "sync.ts"
Cohesion: 0.23
Nodes (13): @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), signOut(), startSync() (+5 more)

### Community 42 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 43 - "progression.ts"
Cohesion: 0.18
Nodes (16): LESSON_BY_ID, worldLessons(), BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN, currentWorld(), isLessonUnlocked(), LESSON_PASS (+8 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "todayKey"
Cohesion: 0.23
Nodes (15): METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), IconName, dailyQuests(), QuestDef, questKey() (+7 more)

### Community 46 - "session/page.tsx"
Cohesion: 0.13
Nodes (17): choose(), META, Mini(), SessionPage(), finish(), next(), tap(), ac() (+9 more)

### Community 47 - "types.ts"
Cohesion: 0.18
Nodes (10): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, dayStatsSchema, runSchema (+2 more)

### Community 48 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 49 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `primitives.tsx` to `world/page.tsx`, `update`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `Icon`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `runs.ts`, `RunPlayer.tsx`, `adventure/page.tsx`, `speech.ts`, `useAppState`, `gamification.ts`, `app/page.tsx`, `vocabulary/page.tsx`, `garden/page.tsx`, `album/page.tsx`, `scenario/page.tsx`, `framer-motion`, `sync.ts`, `hooks.ts`, `evening.ts`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.1411764705882353 - nodes in this community are weakly interconnected._
- **Why does `next` connect `primitives.tsx` to `app/page.tsx`, `vocabulary/page.tsx`, `update`, `world/page.tsx`, `unlock/route.ts`, `scenario/page.tsx`, `framer-motion`, `package.json`, `AppShell.tsx`, `session/page.tsx`, `groom/page.tsx`, `dependencies`, `runs.ts`, `RunPlayer.tsx`, `adventure/page.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08205128205128205 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `world/page.tsx`, `update`, `TravelMap.tsx`, `AppShell.tsx`, `groom/page.tsx`, `primitives.tsx`, `BigCelebration.tsx`, `runs.ts`, `RunPlayer.tsx`, `adventure/page.tsx`, `speech.ts`, `useAppState`, `gamification.ts`, `app/page.tsx`, `vocabulary/page.tsx`, `garden/page.tsx`, `scenario/page.tsx`, `todayKey`, `session/page.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12299465240641712 - nodes in this community are weakly interconnected._