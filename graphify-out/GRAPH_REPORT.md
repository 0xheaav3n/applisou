# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 178 files · ~368,031 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1352 nodes · 5233 edges · 57 communities (54 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e9f02c30`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- progression.ts
- cx
- update
- app/page.tsx
- store.ts
- unlock/route.ts
- TravelMap.tsx
- Companion.tsx
- sfx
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
- world/page.tsx
- postcss.config.mjs
- Companion
- adventure/page.tsx
- PathScenery.tsx
- next
- gamification.ts
- cx
- vocabulary/page.tsx
- actions.ts
- sync.ts
- JourneyCutscene.tsx
- ambient.ts
- session/page.tsx
- audio.tsx
- StageDive.tsx
- album/page.tsx
- primitives.tsx
- ambience.ts
- eslint
- useAmbience
- hooks.ts
- souvenirImage.ts
- useAppState
- lesson/page.tsx
- CollectionPage
- WeekStrip.tsx
- garden.test.ts
- sttSupported
- Game
- engine.test.ts
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 102 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 76 edges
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
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (57 total, 3 thin omitted)

### Community 0 - "progression.ts"
Cohesion: 0.24
Nodes (10): BOSS_SKILL_MIN, currentWorld(), LESSON_PASS, Recommendation, recommendations(), skillAccuracy(), starsFor(), strongTags() (+2 more)

### Community 1 - "cx"
Cohesion: 0.23
Nodes (20): GardenPage(), StableArt(), StablePage(), Chip(), VocabularyPage(), End(), Onboarding(), Choice() (+12 more)

### Community 2 - "update"
Cohesion: 0.09
Nodes (48): AiChat(), send(), PROMPTS, Tab, TABS, Writing(), setQuietFeedback(), defaultSkill() (+40 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.22
Nodes (19): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+11 more)

### Community 4 - "store.ts"
Cohesion: 0.15
Nodes (27): Data(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs() (+19 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.11
Nodes (34): body, dynamic, GET(), msg, POST(), body, dynamic, GET() (+26 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (32): Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS (+24 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.06
Nodes (54): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+46 more)

### Community 8 - "sfx"
Cohesion: 0.19
Nodes (14): feed(), pull(), choose(), submitFree(), open(), set(), tap(), cell() (+6 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (67): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+59 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+14 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.05
Nodes (74): vitest, Bubble(), Said, ScenarioPage(), ScenarioView(), Discover(), DiscoverPage(), Review() (+66 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.10
Nodes (28): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+20 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.14
Nodes (19): Result, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+11 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+9 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (31): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, L'ouverture du box, La carte du voyage (`TravelMap`) (+23 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "ambience.ts"
Cohesion: 0.27
Nodes (9): rnd(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, LIGHT_RIGS, Ambience (+1 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.22
Nodes (16): BossResultView(), BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE (+8 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "world/page.tsx"
Cohesion: 0.17
Nodes (25): UnlockPage(), BossNode(), ChapterBanner(), ChestArt(), ChestNode(), LessonPopover(), NodeKind, PathNode() (+17 more)

### Community 27 - "Companion"
Cohesion: 0.21
Nodes (16): Exercices vivants, Boss(), BossPage(), Preface(), Companion(), JourneyCutscene(), RunCoach(), RunSceneBand() (+8 more)

### Community 28 - "adventure/page.tsx"
Cohesion: 0.30
Nodes (12): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ParallaxMedia(), ScrollCard(), StageLink(), useOpenStage() (+4 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 30 - "next"
Cohesion: 0.14
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 31 - "gamification.ts"
Cohesion: 0.05
Nodes (69): CARD_IN, CollectionPageRoute(), ShopProps, SLOT_ICONS, SLOTS, Source, sourceOf(), Tab (+61 more)

### Community 32 - "cx"
Cohesion: 0.19
Nodes (18): ActionBar(), ExerciseView(), Fill(), FreeText(), Match(), Mcq(), Order(), Outcome (+10 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.17
Nodes (16): GROWTH, STATUS, StatusFilter, MasteryPlant(), PLANT_ORDER, TOPIC_LABELS, TOPICS, vocabCounts() (+8 more)

### Community 34 - "actions.ts"
Cohesion: 0.20
Nodes (24): answer(), Skill, daysBetween(), isGraded(), newCard(), ReviewKind, addXp(), AnswerInput (+16 more)

### Community 35 - "sync.ts"
Cohesion: 0.18
Nodes (20): @supabase/supabase-js, exportJson(), Install(), Sync(), SectionTitle(), isStandalonePwa(), getState(), onAfterSave() (+12 more)

### Community 36 - "JourneyCutscene.tsx"
Cohesion: 0.22
Nodes (19): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+11 more)

### Community 37 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 38 - "session/page.tsx"
Cohesion: 0.23
Nodes (14): META, METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), dailyQuests(), QuestDef, questKey() (+6 more)

### Community 39 - "audio.tsx"
Cohesion: 0.16
Nodes (23): Settings(), set(), AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView() (+15 more)

### Community 40 - "StageDive.tsx"
Cohesion: 0.29
Nodes (11): Hero(), SkyTint(), DiveOverlay(), EASE, StageDiveLayer(), Dive, emit(), endDive() (+3 more)

### Community 41 - "album/page.tsx"
Cohesion: 0.38
Nodes (9): AlbumPage(), Detail(), noop(), SouvenirCard, SouvenirInfo, ProgressBar(), shortPlace(), CompanionStage (+1 more)

### Community 42 - "primitives.tsx"
Cohesion: 0.16
Nodes (15): framer-motion, react, SKY, SLOTS, ArrivalPostcard(), Postcard(), LETTERS, MONTHS (+7 more)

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

### Community 47 - "souvenirImage.ts"
Cohesion: 0.31
Nodes (10): go(), souvenirDate(), css(), fit(), inlineStyles(), PHOTO, roundRect(), shareOrSave() (+2 more)

### Community 48 - "useAppState"
Cohesion: 0.17
Nodes (27): Hub(), HubCard(), Practice(), PracticePage(), Grammar(), ProfessorPage(), Scenarios(), NameField() (+19 more)

### Community 49 - "lesson/page.tsx"
Cohesion: 0.17
Nodes (14): Lesson(), LessonPage(), SessionPage(), finish(), LessonBackdrop(), PortalIn(), takeOrigin(), Mistakes() (+6 more)

### Community 50 - "CollectionPage"
Cohesion: 0.33
Nodes (10): CollectionPage(), buy(), Reveal(), Shop(), action(), ItemDefs(), ItemThumb(), itemAvailability() (+2 more)

### Community 51 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 52 - "garden.test.ts"
Cohesion: 0.19
Nodes (18): Basket(), Carrot(), WholeCarrot(), CARROT_STAGES, CarrotStage, carrotStage(), gardenCounts(), gardenPlots() (+10 more)

### Community 53 - "sttSupported"
Cohesion: 0.40
Nodes (5): dictate(), start(), Recognition(), recognize(), sttSupported()

### Community 55 - "Game"
Cohesion: 0.31
Nodes (8): cap(), Game(), apply(), next(), onUp(), pickTool(), say(), GroomPage()

### Community 56 - "engine.test.ts"
Cohesion: 0.18
Nodes (16): expectedAnswer(), feedbackFx(), submit(), fillBlank(), submit(), submit(), submit(), checkAnswer() (+8 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `update`, `app/page.tsx`, `unlock/route.ts`, `package.json`, `runs.ts`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `world/page.tsx`, `Companion`, `adventure/page.tsx`, `gamification.ts`, `vocabulary/page.tsx`, `JourneyCutscene.tsx`, `session/page.tsx`, `StageDive.tsx`, `primitives.tsx`, `useAppState`, `lesson/page.tsx`, `WeekStrip.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.09224318658280922 - nodes in this community are weakly interconnected._
- **Why does `react` connect `primitives.tsx` to `update`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `sfx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `ambience.ts`, `BigCelebration.tsx`, `world/page.tsx`, `Companion`, `adventure/page.tsx`, `PathScenery.tsx`, `gamification.ts`, `cx`, `vocabulary/page.tsx`, `sync.ts`, `JourneyCutscene.tsx`, `audio.tsx`, `StageDive.tsx`, `album/page.tsx`, `ambience.ts`, `useAmbience`, `hooks.ts`, `useAppState`, `lesson/page.tsx`, `garden.test.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1477832512315271 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `update`, `app/page.tsx`, `Companion.tsx`, `sfx`, `runs.ts`, `AppShell.tsx`, `groom/page.tsx`, `BigCelebration.tsx`, `world/page.tsx`, `Companion`, `adventure/page.tsx`, `gamification.ts`, `cx`, `vocabulary/page.tsx`, `sync.ts`, `session/page.tsx`, `audio.tsx`, `album/page.tsx`, `primitives.tsx`, `useAppState`, `lesson/page.tsx`, `CollectionPage`, `WeekStrip.tsx`, `garden.test.ts`, `Game`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `unlock/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10801393728222997 - nodes in this community are weakly interconnected._