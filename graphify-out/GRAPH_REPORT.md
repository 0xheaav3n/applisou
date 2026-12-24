# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 168 files · ~358,577 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1282 nodes · 4931 edges · 49 communities (45 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e7c0002`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- world/page.tsx
- actions.ts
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
- react
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- runs.ts
- postcss.config.mjs
- RunPlayer.tsx
- Icon
- speech.ts
- useAppState
- gamification.ts
- World
- vocabulary/page.tsx
- event/page.tsx
- RecognitionLike
- album/page.tsx
- primitives.tsx
- curriculum.test.ts
- scenario/page.tsx
- framer-motion
- ArrivalPostcard.tsx
- vocab/index.ts
- boss/page.tsx
- eslint
- todayKey
- session/page.tsx
- content/index.ts
- next

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 98 edges
2. `cx()` - 89 edges
3. `useAppState()` - 85 edges
4. `Button()` - 70 edges
5. `Companion()` - 67 edges
6. `react` - 62 edges
7. `Card()` - 53 edges
8. `update()` - 47 edges
9. `LinkButton()` - 41 edges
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

## Communities (49 total, 4 thin omitted)

### Community 0 - "world/page.tsx"
Cohesion: 0.15
Nodes (22): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), Scenarios(), NodeKind, Tone, TONES (+14 more)

### Community 1 - "actions.ts"
Cohesion: 0.18
Nodes (28): defaultSkill(), reviewKindOf(), answer(), starsFor(), daysBetween(), isGraded(), runScore(), masteryOf() (+20 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (32): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Tab, TABS, Writing() (+24 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.05
Nodes (62): greeting(), HomePage(), STOP_ICON, STOP_LABEL, Hero(), rnd(), SkyTint(), Stars() (+54 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.05
Nodes (73): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Data(), exportJson(), importJson(), Install(), NameField(), ProfilePage() (+65 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.11
Nodes (34): body, dynamic, GET(), msg, POST(), body, dynamic, GET() (+26 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.13
Nodes (20): Palette, PALETTES, blob(), GB, GLINTS, HOPS, IE, leg() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (34): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+26 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.10
Nodes (39): AudioButton(), play(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill(), submit() (+31 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (37): DistributiveOmit, Extra, LessonDraft, TextDraft, base, Boss, bossSchema, cefrSchema (+29 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.16
Nodes (15): LookCtx, Group(), CoatId, COATS, darken(), DEFAULT_LOOK, FaceId, FACES (+7 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.05
Nodes (54): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+46 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.09
Nodes (33): ChestArt(), ChestNode(), open(), cap(), End(), Game(), apply(), next() (+25 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+8 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.07
Nodes (27): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mini-jeu « Préparer Come Back » (`/yard/groom`), Mise en page (iPhone, 390 px) (+19 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "react"
Cohesion: 0.18
Nodes (19): react, Lesson(), LessonPage(), LessonBackdrop(), PortalIn(), takeOrigin(), BOX, Box() (+11 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.20
Nodes (14): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+6 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "runs.ts"
Cohesion: 0.16
Nodes (32): EXERCISE_BY_ID, wordIdsForWorld(), Exercise, VOCAB, ensureDailyShop(), hashString(), rng(), sample() (+24 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.18
Nodes (23): SpeakInline(), useTts(), setQuietFeedback(), describeExercise(), Explain(), FeedbackBar(), pickPraise(), PRAISE (+15 more)

### Community 28 - "Icon"
Cohesion: 0.17
Nodes (28): CollectionPage(), buy(), Reveal(), Shop(), action(), SKY, SLOTS, StableArt() (+20 more)

### Community 29 - "speech.ts"
Cohesion: 0.24
Nodes (14): useDialoguePlayer(), useSpeechOptions(), englishVoices(), pickVoices(), PREFERRED, score(), speak(), speakDialogue() (+6 more)

### Community 30 - "useAppState"
Cohesion: 0.26
Nodes (19): EventPage(), Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review() (+11 more)

### Community 31 - "gamification.ts"
Cohesion: 0.08
Nodes (33): CARD_IN, CollectionPageRoute(), ShopProps, SLOT_ICONS, SLOTS, Source, sourceOf(), Tab (+25 more)

### Community 32 - "World"
Cohesion: 0.53
Nodes (12): buildText(), dict(), fill(), fix(), lesson(), mc(), order(), q() (+4 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.21
Nodes (12): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, CEFR_LEVELS (+4 more)

### Community 34 - "event/page.tsx"
Cohesion: 0.20
Nodes (25): Challenge(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft, companionStage() (+17 more)

### Community 36 - "album/page.tsx"
Cohesion: 0.21
Nodes (18): AlbumPage(), Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo (+10 more)

### Community 37 - "primitives.tsx"
Cohesion: 0.18
Nodes (18): Hub(), seen(), ThemeSheet(), Yard(), YardPage(), IconName, BlurWords(), ListGroup() (+10 more)

### Community 38 - "curriculum.test.ts"
Cohesion: 0.13
Nodes (13): vitest@^3.2.7, vitest, COUNTRIES, LESSONS, Scenario, SCENARIO_BY_ID, SCENARIOS, ScenarioTurn (+5 more)

### Community 39 - "scenario/page.tsx"
Cohesion: 0.18
Nodes (15): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), submitFree(), GuidePortrait() (+7 more)

### Community 40 - "framer-motion"
Cohesion: 0.20
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 42 - "vocab/index.ts"
Cohesion: 0.15
Nodes (12): POS, Pos, Topic, VocabEntry, A2, B1, B2, C1 (+4 more)

### Community 43 - "boss/page.tsx"
Cohesion: 0.17
Nodes (18): Boss(), BossPage(), BossResultView(), Preface(), JOURNEY, LESSON_BY_ID, TAG_LABELS, WORLD_BY_ID (+10 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "todayKey"
Cohesion: 0.26
Nodes (14): METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), dailyQuests(), questKey(), questProgress(), weekDayKeys() (+6 more)

### Community 46 - "session/page.tsx"
Cohesion: 0.16
Nodes (13): META, Mini(), SessionPage(), finish(), dueCards(), isDifficult(), isDue(), qualityFor() (+5 more)

### Community 47 - "content/index.ts"
Cohesion: 0.15
Nodes (14): LessonRef, Chapter, Lesson, belfast, bretagne, cork, gilford, scotland (+6 more)

### Community 48 - "next"
Cohesion: 0.14
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `world/page.tsx`, `update`, `app/page.tsx`, `profile/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `exercises.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `BigCelebration.tsx`, `RunPlayer.tsx`, `Icon`, `speech.ts`, `useAppState`, `gamification.ts`, `vocabulary/page.tsx`, `event/page.tsx`, `album/page.tsx`, `primitives.tsx`, `scenario/page.tsx`, `framer-motion`, `ArrivalPostcard.tsx`, `boss/page.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `world/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1476923076923077 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `world/page.tsx`, `event/page.tsx`, `app/page.tsx`, `update`, `unlock/route.ts`, `primitives.tsx`, `scenario/page.tsx`, `framer-motion`, `package.json`, `boss/page.tsx`, `AppShell.tsx`, `session/page.tsx`, `groom/page.tsx`, `dependencies`, `react`, `RunPlayer.tsx`, `useAppState`, `gamification.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `The English Odyssey — système de design` connect `The English Odyssey` to `WorldScene.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05369369369369369 - nodes in this community are weakly interconnected._