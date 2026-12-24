# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 171 files · ~361,257 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1304 nodes · 5046 edges · 47 communities (42 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5f149f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- profile/page.tsx
- update
- app/page.tsx
- profile/page.tsx
- unlock/route.ts
- TravelMap.tsx
- Companion.tsx
- exercises.tsx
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
- ambience.ts
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- actions.ts
- postcss.config.mjs
- RunPlayer.tsx
- Icon.tsx
- PathScenery.tsx
- useAppState
- gamification.ts
- GroomHorse.tsx
- vocabulary/page.tsx
- event/page.tsx
- RecognitionLike
- album/page.tsx
- Game
- vitest
- scenario/page.tsx
- StageDive.tsx
- SessionJournal.tsx
- WeekStrip.tsx
- adventure/page.tsx
- eslint
- useAmbience
- ShopProps

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 100 edges
2. `cx()` - 91 edges
3. `useAppState()` - 85 edges
4. `Button()` - 74 edges
5. `Companion()` - 67 edges
6. `react` - 65 edges
7. `Card()` - 51 edges
8. `update()` - 47 edges
9. `HomePage()` - 41 edges
10. `LinkButton()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `SkyWash()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (47 total, 5 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.12
Nodes (33): Preface(), BossNode(), ChapterBanner(), Hero(), LessonPopover(), NodeKind, PathNode(), Tone (+25 more)

### Community 1 - "profile/page.tsx"
Cohesion: 0.23
Nodes (18): Install(), NameField(), ProfilePage(), Settings(), set(), Stamps(), Stats(), Sync() (+10 more)

### Community 2 - "update"
Cohesion: 0.12
Nodes (35): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+27 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.20
Nodes (20): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+12 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.07
Nodes (54): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Data(), exportJson(), importJson(), SKILLS, clearPending(), getBackup() (+46 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.13
Nodes (20): Palette, PALETTES, blob(), GB, GLINTS, HOPS, IE, leg() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (37): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+29 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.09
Nodes (42): submitFree(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill(), submit(), fillBlank() (+34 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (85): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+77 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.16
Nodes (16): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, DEFAULT_LOOK (+8 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.06
Nodes (66): framer-motion, metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss() (+58 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.23
Nodes (14): cap(), End(), Result, SHAPES, ToolIcon(), Effect, groomingSession(), GroomStep (+6 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (29): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, Le moment fort (un seul par écran), Mini-jeu « Préparer Come Back » (`/yard/groom`) (+21 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "ambience.ts"
Cohesion: 0.15
Nodes (18): rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, LIGHT_RIGS (+10 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.21
Nodes (15): UnlockPage(), BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE (+7 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "actions.ts"
Cohesion: 0.06
Nodes (90): META, SessionPage(), finish(), METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), Match() (+82 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.11
Nodes (38): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), setQuietFeedback(), defaultSkill() (+30 more)

### Community 28 - "Icon.tsx"
Cohesion: 0.29
Nodes (8): SKY, SLOTS, StableArt(), StablePage(), PATHS, Kicker(), ProgressBar(), Sheet()

### Community 29 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (13): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+5 more)

### Community 30 - "useAppState"
Cohesion: 0.08
Nodes (52): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), EventPage() (+44 more)

### Community 31 - "gamification.ts"
Cohesion: 0.09
Nodes (39): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+31 more)

### Community 32 - "GroomHorse.tsx"
Cohesion: 0.19
Nodes (9): FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK, darken() (+1 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.17
Nodes (21): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), next(), Onboarding(), MasteryPlant() (+13 more)

### Community 34 - "event/page.tsx"
Cohesion: 0.22
Nodes (23): Challenge(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft, companionStage(), activeEvent() (+15 more)

### Community 36 - "album/page.tsx"
Cohesion: 0.21
Nodes (18): AlbumPage(), Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo (+10 more)

### Community 37 - "Game"
Cohesion: 0.22
Nodes (11): ChestArt(), ChestNode(), open(), Game(), apply(), onUp(), pickTool(), say() (+3 more)

### Community 39 - "scenario/page.tsx"
Cohesion: 0.13
Nodes (21): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), GuidePortrait(), HAIR (+13 more)

### Community 40 - "StageDive.tsx"
Cohesion: 0.35
Nodes (9): DiveOverlay(), EASE, StageDiveLayer(), Dive, emit(), endDive(), listeners, startDive() (+1 more)

### Community 41 - "SessionJournal.tsx"
Cohesion: 0.21
Nodes (10): ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), IconName, WORLDS (+2 more)

### Community 42 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 43 - "adventure/page.tsx"
Cohesion: 0.32
Nodes (13): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), StageLink(), useOpenStage(), Stamp() (+5 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "useAmbience"
Cohesion: 0.48
Nodes (5): useAmbience(), read(), subscribe(), useEveningPref(), useEveningTheme()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `Icon`, `profile/page.tsx`, `update`, `app/page.tsx`, `profile/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `exercises.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `ambience.ts`, `BigCelebration.tsx`, `RunPlayer.tsx`, `Icon.tsx`, `PathScenery.tsx`, `gamification.ts`, `GroomHorse.tsx`, `vocabulary/page.tsx`, `event/page.tsx`, `album/page.tsx`, `scenario/page.tsx`, `StageDive.tsx`, `SessionJournal.tsx`, `adventure/page.tsx`, `useAmbience`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.12012012012012012 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `Icon`, `event/page.tsx`, `app/page.tsx`, `update`, `unlock/route.ts`, `scenario/page.tsx`, `StageDive.tsx`, `package.json`, `adventure/page.tsx`, `WeekStrip.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `actions.ts`, `RunPlayer.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.12179487179487179 - nodes in this community are weakly interconnected._
- **Why does `The English Odyssey — système de design` connect `The English Odyssey` to `WorldScene.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `profile/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06610169491525424 - nodes in this community are weakly interconnected._