# Graph Report - english-odyssey  (2026-12-23)

## Corpus Check
- 143 files · ~333,817 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1157 nodes · 4269 edges · 44 communities (40 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bbced3f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Ambience.tsx
- actions.ts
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
- LookEditor.tsx
- WorldScene
- AppShell.tsx
- sync.ts
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- vitest
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- gamification.ts
- postcss.config.mjs
- RunPlayer.tsx
- useMat
- speech.ts
- next
- gamification.ts
- types.ts
- steps.tsx
- Icon
- RecognitionLike
- ambient.ts
- writing.ts
- WeekStrip.tsx
- framer-motion
- TravelMap.tsx
- ambience.ts
- eslint
- CoinFlight.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `cx()` - 87 edges
3. `useAppState()` - 75 edges
4. `Button()` - 65 edges
5. `Companion()` - 63 edges
6. `react` - 53 edges
7. `Card()` - 48 edges
8. `update()` - 44 edges
9. `HomePage()` - 39 edges
10. `World()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `SkyWash()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (44 total, 4 thin omitted)

### Community 0 - "Ambience.tsx"
Cohesion: 0.22
Nodes (12): Hero(), rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind (+4 more)

### Community 1 - "actions.ts"
Cohesion: 0.08
Nodes (59): ChestArt(), ChestNode(), open(), NodeKind, Tone, TONES, WIND, WorldPage() (+51 more)

### Community 2 - "update"
Cohesion: 0.18
Nodes (27): AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing() (+19 more)

### Community 3 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.13
Nodes (29): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+21 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "app/page.tsx"
Cohesion: 0.20
Nodes (20): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HudPill() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.10
Nodes (26): ACCESSORY_AT, Body(), Coat, Companion(), Ears(), Face(), FaceMark(), Forelock() (+18 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.11
Nodes (36): choose(), submitFree(), tap(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill() (+28 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (82): STOPS, ArrivalPostcard(), Postcard(), buildText(), dict(), DistributiveOmit, Extra, fill() (+74 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 13 - "WorldScene"
Cohesion: 0.12
Nodes (55): Lumière des paysages (`src/components/SceneLight.tsx`), LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+47 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (24): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+16 more)

### Community 15 - "sync.ts"
Cohesion: 0.22
Nodes (13): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), startSync() (+5 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.08
Nodes (23): Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Performance et accessibilité des scènes, Principes, Profondeur, The English Odyssey — système de design (+15 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "gamification.ts"
Cohesion: 0.06
Nodes (66): Bubble(), Said, ScenarioPage(), Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage() (+58 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.18
Nodes (19): setQuietFeedback(), defaultSkill(), FeedbackBar(), pickPraise(), PRAISE, REVIEW_KINDS, reviewKindOf(), RunPlayer() (+11 more)

### Community 28 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 29 - "speech.ts"
Cohesion: 0.14
Nodes (19): useDialoguePlayer(), start(), englishVoices(), onVoicesChanged(), pickVoices(), PREFERRED, Recognition(), RecognitionHandle (+11 more)

### Community 30 - "next"
Cohesion: 0.14
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 31 - "gamification.ts"
Cohesion: 0.06
Nodes (70): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+62 more)

### Community 32 - "types.ts"
Cohesion: 0.17
Nodes (11): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+3 more)

### Community 33 - "steps.tsx"
Cohesion: 0.35
Nodes (10): AudioButton(), play(), SpeakInline(), useSpeechOptions(), useTts(), GrammarCard(), GrammarStep(), Rich() (+2 more)

### Community 34 - "Icon"
Cohesion: 0.07
Nodes (106): react, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), Boss(), BossPage(), BossResultView() (+98 more)

### Community 36 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 37 - "writing.ts"
Cohesion: 0.20
Nodes (9): analyze(), submit(), SCENARIOS, analyzeWriting(), Rule, RULES, THIRD_PERSON_EXCEPTIONS, WritingIssue (+1 more)

### Community 38 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 40 - "framer-motion"
Cohesion: 0.21
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 41 - "TravelMap.tsx"
Cohesion: 0.25
Nodes (10): blob(), GB, IE, leg(), P(), STOP, StopState, TravelMap() (+2 more)

### Community 43 - "ambience.ts"
Cohesion: 0.22
Nodes (12): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience() (+4 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 46 - "CoinFlight.tsx"
Cohesion: 0.50
Nodes (3): Burst, CoinFlight(), CoinFlightDetail

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `actions.ts`, `Icon`, `update`, `unlock/route.ts`, `app/page.tsx`, `WeekStrip.tsx`, `framer-motion`, `package.json`, `AppShell.tsx`, `dependencies`, `gamification.ts`, `RunPlayer.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07738095238095238 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Icon` to `Ambience.tsx`, `actions.ts`, `update`, `PathScenery.tsx`, `profile/page.tsx`, `app/page.tsx`, `Companion.tsx`, `exercises.tsx`, `schema.ts`, `package.json`, `WorldScene`, `AppShell.tsx`, `sync.ts`, `dependencies`, `BigCelebration.tsx`, `gamification.ts`, `RunPlayer.tsx`, `speech.ts`, `gamification.ts`, `steps.tsx`, `framer-motion`, `ambience.ts`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `PathScenery.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `framer-motion` to `actions.ts`, `Icon`, `app/page.tsx`, `Companion.tsx`, `exercises.tsx`, `schema.ts`, `package.json`, `TravelMap.tsx`, `LookEditor.tsx`, `WeekStrip.tsx`, `AppShell.tsx`, `CoinFlight.tsx`, `dependencies`, `BigCelebration.tsx`, `gamification.ts`, `RunPlayer.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `profile/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._