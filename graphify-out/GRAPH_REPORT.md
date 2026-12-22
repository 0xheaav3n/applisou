# Graph Report - english-odyssey  (2026-12-22)

## Corpus Check
- 140 files · ~330,900 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1139 nodes · 4153 edges · 47 communities (43 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ce7ca009`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- world/page.tsx
- useAppState
- update
- PathScenery.tsx
- profile/page.tsx
- unlock/route.ts
- app/page.tsx
- Companion.tsx
- exercises.tsx
- schema.ts
- package.json
- compilerOptions
- profile/page.tsx
- WorldScene
- AppShell.tsx
- stable/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- curriculum.test.ts
- session/page.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- gamification.ts
- postcss.config.mjs
- RunPlayer.tsx
- Icon
- speech.ts
- belfast.ts
- event/page.tsx
- SpeakStep.tsx
- ShopProps
- cx
- RecognitionLike
- ambient.ts
- scenario/page.tsx
- vocab/index.ts
- content/index.ts
- JourneyCutscene.tsx
- TravelMap.tsx
- hooks.ts
- evening.ts
- eslint
- layout.tsx
- CoinFlight.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `cx()` - 87 edges
3. `useAppState()` - 75 edges
4. `Button()` - 65 edges
5. `Companion()` - 60 edges
6. `react` - 53 edges
7. `Card()` - 48 edges
8. `update()` - 44 edges
9. `HomePage()` - 39 edges
10. `World()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `RunPlayerProps` --references--> `Run`  [EXTRACTED]
  src/components/run/RunPlayer.tsx → src/lib/state/types.ts
- `Achievement` --references--> `AppState`  [EXTRACTED]
  src/lib/engine/gamification.ts → src/lib/state/types.ts
- `Settings()` --indirect_call--> `ttsSupported()`  [INFERRED]
  src/app/profile/page.tsx → src/lib/audio/speech.ts

## Import Cycles
- None detected.

## Communities (47 total, 4 thin omitted)

### Community 0 - "world/page.tsx"
Cohesion: 0.17
Nodes (24): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), LessonPopover(), NodeKind, PathNode() (+16 more)

### Community 1 - "useAppState"
Cohesion: 0.06
Nodes (73): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), Lesson() (+65 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (31): AiChat(), send(), PROMPTS, Tab, TABS, Writing(), UnlockPage(), Explain() (+23 more)

### Community 3 - "PathScenery.tsx"
Cohesion: 0.08
Nodes (30): rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, BASE (+22 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.07
Nodes (52): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Data(), importJson(), SKILLS, clearPending(), getBackup(), getDb() (+44 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "app/page.tsx"
Cohesion: 0.15
Nodes (26): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HudPill() (+18 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.06
Nodes (55): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+47 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.11
Nodes (36): submitFree(), open(), PetCompanion(), tap(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx() (+28 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (38): DistributiveOmit, Extra, LessonDraft, TextDraft, base, Boss, bossSchema, cefrSchema (+30 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "profile/page.tsx"
Cohesion: 0.23
Nodes (22): Preface(), Grammar(), ProfessorPage(), Scenarios(), Install(), NameField(), ProfilePage(), Settings() (+14 more)

### Community 13 - "WorldScene"
Cohesion: 0.10
Nodes (53): LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade(), Light (+45 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.17
Nodes (20): AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE, NAV, Splash(), StorageError() (+12 more)

### Community 15 - "stable/page.tsx"
Cohesion: 0.31
Nodes (6): framer-motion, SKY, SLOTS, IconName, PATHS, Sheet()

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.10
Nodes (19): Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Principes, The English Odyssey — système de design, Typographie, 1. Lancer l'application en local (+11 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "curriculum.test.ts"
Cohesion: 0.17
Nodes (10): vitest@^3.2.7, vitest, COUNTRIES, Scenario, SCENARIO_BY_ID, SCENARIOS, ScenarioTurn, Cefr (+2 more)

### Community 21 - "session/page.tsx"
Cohesion: 0.13
Nodes (22): JourneyStrip(), BossResultView(), META, Mini(), SessionPage(), BigCelebration(), Celebration, Evolution() (+14 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "gamification.ts"
Cohesion: 0.06
Nodes (72): exportJson(), Chip(), GROWTH, STATUS, StatusFilter, MasteryPlant(), PLANT_ORDER, METRIC_ICON (+64 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.14
Nodes (27): set(), VocabularyPage(), SpeakInline(), setQuietFeedback(), defaultSkill(), describeExercise(), pickPraise(), PRAISE (+19 more)

### Community 28 - "Icon"
Cohesion: 0.14
Nodes (27): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+19 more)

### Community 29 - "speech.ts"
Cohesion: 0.17
Nodes (20): AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView(), englishVoices(), onVoicesChanged() (+12 more)

### Community 30 - "belfast.ts"
Cohesion: 0.25
Nodes (22): buildText(), dict(), fill(), fix(), lesson(), mc(), order(), q() (+14 more)

### Community 31 - "event/page.tsx"
Cohesion: 0.18
Nodes (27): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+19 more)

### Community 32 - "SpeakStep.tsx"
Cohesion: 0.20
Nodes (11): Outcome, Mode, NonePanel(), RecordPanel(), start(), SpeakStep(), SttPanel(), SpeakExercise (+3 more)

### Community 34 - "cx"
Cohesion: 0.20
Nodes (20): AdventurePage(), CountryBlock(), Leg(), Onboarding(), BOX, ParallaxMedia(), ScrollCard(), BlurWords() (+12 more)

### Community 36 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 37 - "scenario/page.tsx"
Cohesion: 0.21
Nodes (13): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), GuidePortrait(), HAIR (+5 more)

### Community 38 - "vocab/index.ts"
Cohesion: 0.17
Nodes (10): POS, Pos, Topic, VocabEntry, A2, B1, B2, C1 (+2 more)

### Community 39 - "content/index.ts"
Cohesion: 0.24
Nodes (10): STOPS, ArrivalPostcard(), Postcard(), EXERCISE_BY_ID, JOURNEY, LessonRef, shortPlace(), Chapter (+2 more)

### Community 40 - "JourneyCutscene.tsx"
Cohesion: 0.26
Nodes (11): Ferry(), FerryVoyage(), Glitter(), Strip(), SUN, Wake(), Caption(), JourneyCutscene() (+3 more)

### Community 41 - "TravelMap.tsx"
Cohesion: 0.25
Nodes (10): blob(), GB, IE, leg(), P(), STOP, StopState, TravelMap() (+2 more)

### Community 42 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 43 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, RootLayout(), viewport

### Community 46 - "CoinFlight.tsx"
Cohesion: 0.50
Nodes (3): Burst, CoinFlight(), CoinFlightDetail

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `useAppState` to `world/page.tsx`, `cx`, `update`, `unlock/route.ts`, `app/page.tsx`, `scenario/page.tsx`, `JourneyCutscene.tsx`, `package.json`, `layout.tsx`, `AppShell.tsx`, `dependencies`, `session/page.tsx`, `RunPlayer.tsx`, `Icon`, `event/page.tsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `useAppState` be split into smaller, more focused modules?**
  _Cohesion score 0.06067845198279981 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useAppState` to `world/page.tsx`, `update`, `PathScenery.tsx`, `profile/page.tsx`, `app/page.tsx`, `Companion.tsx`, `exercises.tsx`, `package.json`, `profile/page.tsx`, `WorldScene`, `AppShell.tsx`, `stable/page.tsx`, `dependencies`, `session/page.tsx`, `gamification.ts`, `RunPlayer.tsx`, `Icon`, `speech.ts`, `event/page.tsx`, `SpeakStep.tsx`, `cx`, `scenario/page.tsx`, `content/index.ts`, `JourneyCutscene.tsx`, `hooks.ts`, `evening.ts`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `world/page.tsx`, `useAppState`, `update`, `SpeakStep.tsx`, `scenario/page.tsx`, `app/page.tsx`, `Companion.tsx`, `exercises.tsx`, `profile/page.tsx`, `AppShell.tsx`, `stable/page.tsx`, `session/page.tsx`, `gamification.ts`, `RunPlayer.tsx`, `Icon`, `speech.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `PathScenery.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08095238095238096 - nodes in this community are weakly interconnected._