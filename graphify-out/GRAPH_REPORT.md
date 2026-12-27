# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 178 files · ~375,275 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1348 nodes · 5213 edges · 53 communities (50 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c443a299`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- boss/page.tsx
- scenario/page.tsx
- professor/page.tsx
- gamification.ts
- store.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- SessionJournal.tsx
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
- app/page.tsx
- cx
- generate-icons.mjs
- AGENTS.md
- sw.js
- Icon
- postcss.config.mjs
- actions.ts
- CompanionStage
- PathScenery.tsx
- next
- Companion
- primitives.tsx
- garden/page.tsx
- LinkButton
- RunPlayer.tsx
- answer.ts
- event/page.tsx
- shortPlace
- audio.tsx
- LookEditor.tsx
- vitest
- stable/page.tsx
- WorldScene
- react
- vocabulary/page.tsx
- types.ts
- Ambience.tsx
- BigCelebration.tsx
- ambience.ts
- SpeakStep.tsx
- todayKey
- evening.ts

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
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (53 total, 3 thin omitted)

### Community 0 - "boss/page.tsx"
Cohesion: 0.11
Nodes (29): Boss(), BossPage(), Preface(), Lesson(), LessonPage(), META, SessionPage(), finish() (+21 more)

### Community 1 - "scenario/page.tsx"
Cohesion: 0.16
Nodes (15): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), start(), Scenario, SCENARIO_BY_ID (+7 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.11
Nodes (40): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+32 more)

### Community 3 - "gamification.ts"
Cohesion: 0.06
Nodes (45): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Shop(), action(), ShopProps, SLOT_ICONS (+37 more)

### Community 4 - "store.ts"
Cohesion: 0.08
Nodes (54): @supabase/supabase-js, FinalePage(), Data(), exportJson(), importJson(), Install(), ProfilePage(), Stats() (+46 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (32): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+24 more)

### Community 8 - "SessionJournal.tsx"
Cohesion: 0.29
Nodes (7): ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), getWord()

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (66): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+58 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.06
Nodes (67): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+59 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (71): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+63 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (22): AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE, NAV, Splash(), StorageError() (+14 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.11
Nodes (28): cap(), End(), Game(), apply(), next(), onUp(), pickTool(), say() (+20 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+10 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.05
Nodes (35): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+27 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "app/page.tsx"
Cohesion: 0.20
Nodes (19): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HudPill(), LessonTrail() (+11 more)

### Community 21 - "cx"
Cohesion: 0.24
Nodes (22): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), Passport(), FeedbackBar() (+14 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "Icon"
Cohesion: 0.17
Nodes (21): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), open(), LessonPopover(), NodeKind, PathNode() (+13 more)

### Community 27 - "actions.ts"
Cohesion: 0.19
Nodes (25): Skill, starsFor(), daysBetween(), isGraded(), newCard(), review(), ReviewKind, addXp() (+17 more)

### Community 28 - "CompanionStage"
Cohesion: 0.21
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (13): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+5 more)

### Community 30 - "next"
Cohesion: 0.12
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 31 - "Companion"
Cohesion: 0.13
Nodes (18): Exercices vivants, Reveal(), Companion(), Ears(), Face(), Forelock(), ItemDefs(), ItemThumb() (+10 more)

### Community 32 - "primitives.tsx"
Cohesion: 0.18
Nodes (19): Hub(), seen(), ThemeSheet(), Yard(), YardPage(), Onboarding(), IconName, PATHS (+11 more)

### Community 33 - "garden/page.tsx"
Cohesion: 0.18
Nodes (21): Basket(), GardenPage(), feed(), pull(), Carrot(), CARROT_STAGES, CarrotStage, carrotStage() (+13 more)

### Community 34 - "LinkButton"
Cohesion: 0.15
Nodes (31): Challenge(), EventPage(), EventPageRoute(), Hub(), HubCard(), Practice(), PracticePage(), Stamps() (+23 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.16
Nodes (21): ExerciseView(), setQuietFeedback(), defaultSkill(), describeExercise(), Explain(), pickPraise(), PRAISE, ReactingPony() (+13 more)

### Community 36 - "answer.ts"
Cohesion: 0.13
Nodes (25): expectedAnswer(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText(), submit(), Match() (+17 more)

### Community 37 - "event/page.tsx"
Cohesion: 0.20
Nodes (24): Preface(), countdown(), EventBanner(), EventSparkles(), Draft, isSeasonActive(), ITEM_BY_ID, activeEvent() (+16 more)

### Community 38 - "shortPlace"
Cohesion: 0.20
Nodes (17): Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo, shortPlace() (+9 more)

### Community 39 - "audio.tsx"
Cohesion: 0.13
Nodes (24): Settings(), AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView(), LessonText (+16 more)

### Community 40 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.29
Nodes (10): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), Kicker() (+2 more)

### Community 43 - "WorldScene"
Cohesion: 0.24
Nodes (15): Hero(), SkyTint(), HomeHero(), HourLayer(), DiveOverlay(), EASE, StageDiveLayer(), WorldScene() (+7 more)

### Community 44 - "react"
Cohesion: 0.17
Nodes (12): react, AlbumPage(), Cover(), FlipBook(), go(), onDragEnd(), Page(), Animal (+4 more)

### Community 45 - "vocabulary/page.tsx"
Cohesion: 0.19
Nodes (17): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), WholeCarrot(), MasteryPlant(), PLANT_ORDER (+9 more)

### Community 46 - "types.ts"
Cohesion: 0.15
Nodes (13): saveRun(), BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, emptyCounters() (+5 more)

### Community 47 - "Ambience.tsx"
Cohesion: 0.22
Nodes (12): Rapidité, PLOUGH, RAINBOW, Rainbow(), rnd(), Stars(), TINT, Weather() (+4 more)

### Community 48 - "BigCelebration.tsx"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 49 - "ambience.ts"
Cohesion: 0.24
Nodes (9): Ambience, compute(), dayPhase(), NO_SNOW, PHASES, Season, seasonOf(), SEASONS (+1 more)

### Community 50 - "SpeakStep.tsx"
Cohesion: 0.14
Nodes (19): ActionBar(), Mode, NonePanel(), RecordPanel(), start(), SpeakStep(), SttPanel(), SpeakExercise (+11 more)

### Community 51 - "todayKey"
Cohesion: 0.46
Nodes (6): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip(), todayKey()

### Community 52 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `gamification.ts`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `SessionJournal.tsx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `app/page.tsx`, `cx`, `Icon`, `CompanionStage`, `PathScenery.tsx`, `Companion`, `primitives.tsx`, `garden/page.tsx`, `LinkButton`, `RunPlayer.tsx`, `answer.ts`, `event/page.tsx`, `shortPlace`, `audio.tsx`, `stable/page.tsx`, `WorldScene`, `vocabulary/page.tsx`, `types.ts`, `Ambience.tsx`, `BigCelebration.tsx`, `ambience.ts`, `SpeakStep.tsx`, `evening.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `boss/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `gamification.ts`, `professor/route.ts`, `package.json`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `app/page.tsx`, `cx`, `Icon`, `CompanionStage`, `primitives.tsx`, `LinkButton`, `RunPlayer.tsx`, `event/page.tsx`, `WorldScene`, `vocabulary/page.tsx`, `todayKey`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11416490486257928 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `gamification.ts`, `store.ts`, `TravelMap.tsx`, `SessionJournal.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `app/page.tsx`, `cx`, `Companion`, `primitives.tsx`, `garden/page.tsx`, `LinkButton`, `RunPlayer.tsx`, `answer.ts`, `event/page.tsx`, `audio.tsx`, `stable/page.tsx`, `react`, `vocabulary/page.tsx`, `BigCelebration.tsx`, `SpeakStep.tsx`, `todayKey`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `gamification.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._