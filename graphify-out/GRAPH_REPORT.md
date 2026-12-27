# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 178 files · ~374,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1351 nodes · 5219 edges · 55 communities (50 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba90bb7b`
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
- todayKey
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- react
- postcss.config.mjs
- gamification.ts
- CompanionStage
- Ambience.tsx
- world/page.tsx
- GuidePortrait.tsx
- RunDecor.tsx
- garden/page.tsx
- actions.ts
- RunPlayer.tsx
- collection/page.tsx
- event/page.tsx
- WorldScene
- audio.tsx
- app/page.tsx
- evening.ts
- stable/page.tsx
- getState
- ShopProps
- Icon
- PathScenery.tsx
- next
- profile/page.tsx
- framer-motion
- Button
- hooks.ts
- PortalIn.tsx
- PetCompanion.tsx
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
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx

## Import Cycles
- None detected.

## Communities (55 total, 5 thin omitted)

### Community 0 - "update"
Cohesion: 0.24
Nodes (8): META, SessionPage(), finish(), METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), useAppState()

### Community 1 - "scenario/page.tsx"
Cohesion: 0.23
Nodes (11): Boss(), Preface(), Bubble(), ScenarioPage(), ScenarioView(), dictate(), start(), Recognition() (+3 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.14
Nodes (31): AiChat(), send(), ProfessorPage(), PROMPTS, Tab, TABS, Writing(), Explain() (+23 more)

### Community 3 - "levelInfo"
Cohesion: 0.20
Nodes (14): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, flameTier() (+6 more)

### Community 4 - "sync.ts"
Cohesion: 0.21
Nodes (14): @supabase/supabase-js, onAfterSave(), appStateSchema, getClient(), listeners, push(), signIn(), signOut() (+6 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.05
Nodes (58): AlbumPage(), Cover(), Detail(), go(), noop(), FinalePage(), FlipBook(), go() (+50 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (33): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+25 more)

### Community 8 - "LookEditor.tsx"
Cohesion: 0.15
Nodes (17): Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken(), DEFAULT_LOOK (+9 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (67): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+59 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.06
Nodes (67): Said, Discover(), DiscoverPage(), YardPlay(), YardPlayPage(), Match(), cell(), tryPair() (+59 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (73): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+65 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.11
Nodes (23): L'ouverture du box, metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss() (+15 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.12
Nodes (18): LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+10 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (33): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+25 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "todayKey"
Cohesion: 0.47
Nodes (6): questKey(), questProgress(), weekDayKeys(), todayKey(), claimQuest(), sessionToday()

### Community 21 - "store.ts"
Cohesion: 0.15
Nodes (27): Data(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs() (+19 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "react"
Cohesion: 0.17
Nodes (20): Corrections : défilement, dialogues, personnages, boutons, react, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), Scenarios(), ParallaxMedia() (+12 more)

### Community 27 - "gamification.ts"
Cohesion: 0.11
Nodes (23): vitest, LESSONS, WORLDS, ACHIEVEMENT_BY_ID, DAILY_POOL, DEAL_DISCOUNT, ensureDailyShop(), inTodayShop() (+15 more)

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (20): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+12 more)

### Community 29 - "Ambience.tsx"
Cohesion: 0.12
Nodes (22): Rapidité, PLOUGH, RAINBOW, Rainbow(), rnd(), Stars(), TINT, Weather() (+14 more)

### Community 30 - "world/page.tsx"
Cohesion: 0.11
Nodes (32): BossPage(), ChestArt(), ChestNode(), NodeKind, Tone, TONES, WIND, WorldPage() (+24 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "RunDecor.tsx"
Cohesion: 0.19
Nodes (14): Exercices vivants, Companion(), Ears(), Face(), Forelock(), ItemDefs(), DRIFT, Drifter (+6 more)

### Community 33 - "garden/page.tsx"
Cohesion: 0.07
Nodes (49): Basket(), submitFree(), Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), Carrot() (+41 more)

### Community 34 - "actions.ts"
Cohesion: 0.18
Nodes (28): advance(), answer(), Skill, starsFor(), daysBetween(), isGraded(), newCard(), review() (+20 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.18
Nodes (21): setQuietFeedback(), defaultSkill(), describeExercise(), FeedbackBar(), pickPraise(), PRAISE, REVIEW_KINDS, reviewKindOf() (+13 more)

### Community 36 - "collection/page.tsx"
Cohesion: 0.13
Nodes (23): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), Shop(), action() (+15 more)

### Community 37 - "event/page.tsx"
Cohesion: 0.09
Nodes (54): Challenge(), EventPage(), EventPageRoute(), Preface(), Lesson(), LessonPage(), countdown(), EventBanner() (+46 more)

### Community 38 - "WorldScene"
Cohesion: 0.18
Nodes (19): Hero(), SkyTint(), DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Animal (+11 more)

### Community 39 - "audio.tsx"
Cohesion: 0.09
Nodes (38): feed(), pull(), Settings(), set(), open(), cap(), End(), Game() (+30 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.21
Nodes (18): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+10 more)

### Community 41 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 42 - "stable/page.tsx"
Cohesion: 0.32
Nodes (9): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), RosetteDef (+1 more)

### Community 43 - "getState"
Cohesion: 0.60
Nodes (4): exportJson(), Review(), ReviewPage(), getState()

### Community 45 - "Icon"
Cohesion: 0.16
Nodes (35): BossResultView(), GardenPage(), Hub(), HubCard(), Practice(), PracticePage(), BossNode(), ChapterBanner() (+27 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 47 - "next"
Cohesion: 0.12
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 48 - "profile/page.tsx"
Cohesion: 0.34
Nodes (13): Grammar(), Install(), NameField(), ProfilePage(), Stamps(), Stats(), Sync(), Card() (+5 more)

### Community 49 - "framer-motion"
Cohesion: 0.27
Nodes (6): framer-motion, ArrivalPostcard(), Mood, Postcard(), DOOR, EASE

### Community 50 - "Button"
Cohesion: 0.22
Nodes (19): AudioButton(), ActionBar(), ExerciseView(), Fill(), FreeText(), Mcq(), Order(), Outcome (+11 more)

### Community 51 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 52 - "PortalIn.tsx"
Cohesion: 0.67
Nodes (3): PortalIn(), takeOrigin(), usePortalTaps()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `scenario/page.tsx`, `professor/page.tsx`, `levelInfo`, `sync.ts`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `store.ts`, `CompanionStage`, `Ambience.tsx`, `world/page.tsx`, `GuidePortrait.tsx`, `RunDecor.tsx`, `garden/page.tsx`, `RunPlayer.tsx`, `collection/page.tsx`, `event/page.tsx`, `WorldScene`, `audio.tsx`, `app/page.tsx`, `evening.ts`, `stable/page.tsx`, `getState`, `Icon`, `PathScenery.tsx`, `profile/page.tsx`, `framer-motion`, `Button`, `hooks.ts`, `PortalIn.tsx`, `PetCompanion.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `update`, `scenario/page.tsx`, `professor/page.tsx`, `levelInfo`, `professor/route.ts`, `package.json`, `runs.ts`, `AppShell.tsx`, `dependencies`, `react`, `CompanionStage`, `world/page.tsx`, `garden/page.tsx`, `RunPlayer.tsx`, `collection/page.tsx`, `event/page.tsx`, `WorldScene`, `audio.tsx`, `app/page.tsx`, `getState`, `Icon`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05311676909569798 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `update`, `scenario/page.tsx`, `garden/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `event/page.tsx`, `TravelMap.tsx`, `audio.tsx`, `app/page.tsx`, `levelInfo`, `stable/page.tsx`, `RunPlayer.tsx`, `AppShell.tsx`, `profile/page.tsx`, `Button`, `react`, `world/page.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._