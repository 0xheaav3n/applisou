# Graph Report - english-odyssey  (2026-12-25)

## Corpus Check
- 174 files · ~369,445 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1345 nodes · 5207 edges · 55 communities (50 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `291db785`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- ambient.ts
- professor/page.tsx
- app/page.tsx
- store.ts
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
- groom/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- actions.ts
- framer-motion
- generate-icons.mjs
- AGENTS.md
- sw.js
- world/page.tsx
- postcss.config.mjs
- sync.ts
- StageDive.tsx
- PathScenery.tsx
- answer.ts
- event/page.tsx
- cx
- vocabulary/page.tsx
- useAppState
- steps.tsx
- framer-motion
- gamification.ts
- Companion
- profile/page.tsx
- GuidePortrait.tsx
- ScrollFx.tsx
- hooks.ts
- evening.ts
- RunPlayer.tsx
- update
- types.ts
- souvenirImage.ts
- next
- eslint
- Icon
- ShopProps
- CoinFlight.tsx
- StableDoors.tsx
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 100 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 74 edges
5. `Companion()` - 71 edges
6. `react` - 66 edges
7. `Card()` - 51 edges
8. `update()` - 50 edges
9. `framer-motion` - 43 edges
10. `LinkButton()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (55 total, 5 thin omitted)

### Community 0 - "react"
Cohesion: 0.19
Nodes (18): react, Lesson(), LessonPage(), LessonBackdrop(), expectedAnswer(), BOX, Box(), Mistakes() (+10 more)

### Community 1 - "ambient.ts"
Cohesion: 0.16
Nodes (20): ac(), away(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN (+12 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.13
Nodes (34): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+26 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.15
Nodes (27): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+19 more)

### Community 4 - "store.ts"
Cohesion: 0.14
Nodes (28): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+20 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): useLightPhase(), StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (33): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+25 more)

### Community 8 - "boss/page.tsx"
Cohesion: 0.18
Nodes (17): Boss(), BossPage(), BossResultView(), PortalIn(), takeOrigin(), JOURNEY, TAG_LABELS, WORLD_BY_ID (+9 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (65): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+57 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3 (+14 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.05
Nodes (73): vitest@^3.2.7, vitest, METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), COUNTRIES, EXERCISE_BY_ID (+65 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.11
Nodes (27): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+19 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.06
Nodes (45): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+37 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+9 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (32): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, L'ouverture du box, La carte du voyage (`TravelMap`) (+24 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "actions.ts"
Cohesion: 0.15
Nodes (28): META, starsFor(), daysBetween(), isGraded(), runScore(), newCard(), ReviewKind, addXp() (+20 more)

### Community 21 - "framer-motion"
Cohesion: 0.28
Nodes (8): framer-motion, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), WorldScene()

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "world/page.tsx"
Cohesion: 0.10
Nodes (43): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), SKY, SLOTS, StableArt(), StablePage() (+35 more)

### Community 27 - "sync.ts"
Cohesion: 0.18
Nodes (18): @supabase/supabase-js, Sync(), todayKey(), sessionToday(), snapshot(), maybeSnapshot(), onAfterSave(), getClient() (+10 more)

### Community 28 - "StageDive.tsx"
Cohesion: 0.24
Nodes (15): Hero(), DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), WORLDS, useAmbience() (+7 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.08
Nodes (31): rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, BASE (+23 more)

### Community 30 - "answer.ts"
Cohesion: 0.33
Nodes (9): checkAnswer(), CheckResult, CONTRACTIONS, diffWords(), levenshtein(), normalize(), SPELLING_VARIANTS, tolerance() (+1 more)

### Community 31 - "event/page.tsx"
Cohesion: 0.19
Nodes (26): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+18 more)

### Community 32 - "cx"
Cohesion: 0.26
Nodes (18): ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText(), submit() (+10 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.08
Nodes (47): Basket(), GardenPage(), feed(), pull(), Chip(), GROWTH, STATUS, StatusFilter (+39 more)

### Community 34 - "useAppState"
Cohesion: 0.30
Nodes (17): Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review(), ReviewPage() (+9 more)

### Community 35 - "steps.tsx"
Cohesion: 0.21
Nodes (20): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView(), WordCard() (+12 more)

### Community 36 - "framer-motion"
Cohesion: 0.22
Nodes (21): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+13 more)

### Community 37 - "gamification.ts"
Cohesion: 0.10
Nodes (36): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+28 more)

### Community 38 - "Companion"
Cohesion: 0.20
Nodes (13): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+5 more)

### Community 39 - "profile/page.tsx"
Cohesion: 0.22
Nodes (16): Install(), ProfilePage(), Settings(), set(), Stamps(), Stats(), SectionTitle(), Stat() (+8 more)

### Community 40 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 41 - "ScrollFx.tsx"
Cohesion: 0.80
Nodes (4): Corrections : défilement, dialogues, personnages, boutons, ParallaxMedia(), ScrollCard(), useTouch()

### Community 42 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 43 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 44 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (23): Exercices vivants, setQuietFeedback(), RunCoach(), RunSceneBand(), TrailProgress(), defaultSkill(), describeExercise(), Explain() (+15 more)

### Community 45 - "update"
Cohesion: 0.16
Nodes (19): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), submitFree(), finish() (+11 more)

### Community 46 - "types.ts"
Cohesion: 0.17
Nodes (11): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+3 more)

### Community 47 - "souvenirImage.ts"
Cohesion: 0.23
Nodes (17): AlbumPage(), Detail(), go(), noop(), SouvenirCard, souvenirDate(), SouvenirInfo, shortPlace() (+9 more)

### Community 48 - "next"
Cohesion: 0.12
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 49 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 50 - "Icon"
Cohesion: 0.15
Nodes (17): Preface(), NameField(), SessionPage(), Outcome, FeedbackBar(), pickPraise(), Mode, NonePanel() (+9 more)

### Community 53 - "StableDoors.tsx"
Cohesion: 0.50
Nodes (3): Mood, DOOR, EASE

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `professor/page.tsx`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `boss/page.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `framer-motion`, `world/page.tsx`, `sync.ts`, `StageDive.tsx`, `PathScenery.tsx`, `event/page.tsx`, `cx`, `vocabulary/page.tsx`, `useAppState`, `steps.tsx`, `framer-motion`, `gamification.ts`, `Companion`, `profile/page.tsx`, `GuidePortrait.tsx`, `ScrollFx.tsx`, `hooks.ts`, `evening.ts`, `RunPlayer.tsx`, `update`, `souvenirImage.ts`, `Icon`, `CoinFlight.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1337126600284495 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `react`, `professor/page.tsx`, `app/page.tsx`, `professor/route.ts`, `boss/page.tsx`, `package.json`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `actions.ts`, `world/page.tsx`, `StageDive.tsx`, `event/page.tsx`, `vocabulary/page.tsx`, `useAppState`, `framer-motion`, `gamification.ts`, `RunPlayer.tsx`, `update`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `react`, `professor/page.tsx`, `app/page.tsx`, `TravelMap.tsx`, `boss/page.tsx`, `runs.ts`, `AppShell.tsx`, `groom/page.tsx`, `actions.ts`, `framer-motion`, `world/page.tsx`, `sync.ts`, `event/page.tsx`, `cx`, `vocabulary/page.tsx`, `useAppState`, `steps.tsx`, `gamification.ts`, `Companion`, `profile/page.tsx`, `RunPlayer.tsx`, `update`, `souvenirImage.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._