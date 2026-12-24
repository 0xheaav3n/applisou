# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 174 files · ~367,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1329 nodes · 5164 edges · 52 communities (47 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b65739d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useMat
- GroomHorse.tsx
- professor/page.tsx
- app/page.tsx
- store.ts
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
- groom/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- actions.ts
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- world/page.tsx
- postcss.config.mjs
- layout.tsx
- vitest
- PathScenery.tsx
- ShopProps
- event/page.tsx
- cx
- vocabulary/page.tsx
- actions.ts
- steps.tsx
- framer-motion
- gamification.ts
- Icon.tsx
- profile/page.tsx
- StageDive.tsx
- levelInfo
- progression.ts
- ambience.ts
- RunPlayer.tsx
- scenario/page.tsx
- writing.ts
- souvenirImage.ts
- RecognitionLike
- collection/page.tsx
- WeekStrip.tsx
- Game

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 100 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 74 edges
5. `Companion()` - 71 edges
6. `react` - 65 edges
7. `Card()` - 51 edges
8. `update()` - 50 edges
9. `framer-motion` - 43 edges
10. `LinkButton()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (52 total, 5 thin omitted)

### Community 0 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 1 - "GroomHorse.tsx"
Cohesion: 0.17
Nodes (10): LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+2 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.16
Nodes (28): AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing() (+20 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.20
Nodes (20): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+12 more)

### Community 4 - "store.ts"
Cohesion: 0.07
Nodes (54): @supabase/supabase-js, Data(), exportJson(), importJson(), SKILLS, clearPending(), getBackup(), getDb() (+46 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (32): Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS (+24 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (25): ACCESSORY_AT, Body(), Coat, Ears(), Face(), FaceMark(), Forelock(), HAT_AT (+17 more)

### Community 8 - "LookEditor.tsx"
Cohesion: 0.21
Nodes (12): Group(), CoatId, COATS, DEFAULT_LOOK, FaceId, FACES, Look, MANE_PAINT (+4 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (88): ArrivalPostcard(), Postcard(), buildText(), dict(), DistributiveOmit, Extra, fill(), fix() (+80 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+18 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.18
Nodes (29): wordIdsForWorld(), Exercise, weeklyQuests(), hashString(), rng(), sample(), shuffle(), weekKey() (+21 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.15
Nodes (25): next(), AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE, NAV, Onboarding() (+17 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.28
Nodes (11): Result, SHAPES, Effect, groomingSession(), GroomStep, PartId, PARTS, STEPS (+3 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1, @supabase/supabase-js@^2.120.0 (+5 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (32): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, L'ouverture du box, La carte du voyage (`TravelMap`) (+24 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "actions.ts"
Cohesion: 0.17
Nodes (26): advance(), answer(), Skill, daysBetween(), isGraded(), Step, newCard(), ReviewKind (+18 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.17
Nodes (18): Exercices vivants, BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE (+10 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "world/page.tsx"
Cohesion: 0.15
Nodes (31): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossNode(), ChapterBanner(), ChestArt(), ChestNode() (+23 more)

### Community 27 - "layout.tsx"
Cohesion: 0.22
Nodes (7): @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/fraunces, @fontsource-variable/nunito, metadata, RootLayout(), viewport

### Community 29 - "PathScenery.tsx"
Cohesion: 0.10
Nodes (22): rnd(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, BASE, DECOR (+14 more)

### Community 31 - "event/page.tsx"
Cohesion: 0.17
Nodes (29): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+21 more)

### Community 32 - "cx"
Cohesion: 0.18
Nodes (20): set(), PetCompanion(), tap(), ActionBar(), ExerciseView(), Fill(), FreeText(), Match() (+12 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.06
Nodes (54): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), WholeCarrot(), MasteryPlant(), PLANT_ORDER (+46 more)

### Community 34 - "actions.ts"
Cohesion: 0.06
Nodes (67): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+59 more)

### Community 35 - "steps.tsx"
Cohesion: 0.19
Nodes (21): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView(), WordCard() (+13 more)

### Community 36 - "framer-motion"
Cohesion: 0.10
Nodes (41): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+33 more)

### Community 37 - "gamification.ts"
Cohesion: 0.13
Nodes (22): Achievement, ACHIEVEMENT_BY_ID, DAILY_POOL, dailyQuests(), ensureDailyShop(), inTodayShop(), ITEMS, QuestDef (+14 more)

### Community 38 - "Icon.tsx"
Cohesion: 0.21
Nodes (8): pull(), Burst, METRIC_ICON, METRIC_TONE, IconName, PATHS, CoinFlightDetail, flyCoins()

### Community 39 - "profile/page.tsx"
Cohesion: 0.23
Nodes (18): Grammar(), Install(), ProfilePage(), Settings(), set(), Stamps(), Stats(), Sync() (+10 more)

### Community 40 - "StageDive.tsx"
Cohesion: 0.26
Nodes (14): Hero(), SkyTint(), DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive (+6 more)

### Community 41 - "levelInfo"
Cohesion: 0.17
Nodes (24): AlbumPage(), Detail(), noop(), Basket(), GardenPage(), feed(), SKY, SLOTS (+16 more)

### Community 42 - "progression.ts"
Cohesion: 0.14
Nodes (18): LESSONS, WORLD_BY_ID, worldLessons(), VOCAB, xpForLevel(), BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN (+10 more)

### Community 43 - "ambience.ts"
Cohesion: 0.22
Nodes (12): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience() (+4 more)

### Community 44 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (16): defaultSkill(), describeExercise(), pickPraise(), PRAISE, REVIEW_KINDS, reviewKindOf(), RunPlayerProps, StepBody() (+8 more)

### Community 45 - "scenario/page.tsx"
Cohesion: 0.27
Nodes (10): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), GuidePortrait(), HAIR, SKIN (+2 more)

### Community 46 - "writing.ts"
Cohesion: 0.20
Nodes (9): submitFree(), analyze(), submit(), SCENARIOS, analyzeWriting(), Rule, RULES, THIRD_PERSON_EXCEPTIONS (+1 more)

### Community 47 - "souvenirImage.ts"
Cohesion: 0.27
Nodes (11): go(), souvenirDate(), SouvenirInfo, css(), fit(), inlineStyles(), PHOTO, roundRect() (+3 more)

### Community 50 - "collection/page.tsx"
Cohesion: 0.10
Nodes (33): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+25 more)

### Community 51 - "WeekStrip.tsx"
Cohesion: 0.27
Nodes (10): Fig(), LETTERS, MONTHS, SessionJournal(), flameTier(), LOOK, StreakFlame(), LETTERS (+2 more)

### Community 55 - "Game"
Cohesion: 0.31
Nodes (9): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+1 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `actions.ts` to `GroomHorse.tsx`, `professor/page.tsx`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `schema.ts`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `BigCelebration.tsx`, `world/page.tsx`, `PathScenery.tsx`, `event/page.tsx`, `cx`, `vocabulary/page.tsx`, `steps.tsx`, `framer-motion`, `Icon.tsx`, `profile/page.tsx`, `StageDive.tsx`, `levelInfo`, `ambience.ts`, `RunPlayer.tsx`, `scenario/page.tsx`, `souvenirImage.ts`, `collection/page.tsx`, `WeekStrip.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `next` connect `actions.ts` to `vocabulary/page.tsx`, `professor/page.tsx`, `app/page.tsx`, `framer-motion`, `professor/route.ts`, `StageDive.tsx`, `package.json`, `RunPlayer.tsx`, `scenario/page.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `collection/page.tsx`, `WeekStrip.tsx`, `world/page.tsx`, `layout.tsx`, `event/page.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07899159663865546 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `framer-motion` to `GroomHorse.tsx`, `professor/page.tsx`, `app/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `LookEditor.tsx`, `schema.ts`, `package.json`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `BigCelebration.tsx`, `world/page.tsx`, `cx`, `vocabulary/page.tsx`, `actions.ts`, `Icon.tsx`, `profile/page.tsx`, `StageDive.tsx`, `levelInfo`, `RunPlayer.tsx`, `collection/page.tsx`, `WeekStrip.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08547008547008547 - nodes in this community are weakly interconnected._