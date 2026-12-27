# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 179 files · ~375,708 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1360 nodes · 5237 edges · 61 communities (53 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2b9d5fe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lesson/page.tsx
- album/page.tsx
- professor/page.tsx
- levelInfo
- sync.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- progression.ts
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
- answer.ts
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- react
- postcss.config.mjs
- vitest
- CompanionStage
- Ambience.tsx
- world/page.tsx
- GuidePortrait.tsx
- types.ts
- vocabulary/page.tsx
- actions.ts
- RunPlayer.tsx
- gamification.ts
- primitives.tsx
- WorldScene
- audio.tsx
- app/page.tsx
- evening.ts
- stable/page.tsx
- boss/page.tsx
- ShopProps
- Icon
- PathScenery.tsx
- next.config.ts
- profile/page.tsx
- react
- scenario/page.tsx
- hooks.ts
- session/page.tsx
- WeekStrip.tsx
- ScrollFx.tsx
- ambience.ts
- todayKey
- StableDoors.tsx
- RecognitionLike
- health/route.ts
- offline/page.tsx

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
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (61 total, 8 thin omitted)

### Community 0 - "lesson/page.tsx"
Cohesion: 0.20
Nodes (9): Lesson(), LessonPage(), SessionPage(), finish(), LessonBackdrop(), LESSON_BY_ID, LESSON_PASS, markSessionBlock() (+1 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.21
Nodes (19): AlbumPage(), Cover(), Detail(), go(), noop(), SouvenirCard, souvenirDate(), SouvenirInfo (+11 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.14
Nodes (34): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+26 more)

### Community 3 - "levelInfo"
Cohesion: 0.20
Nodes (14): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+6 more)

### Community 4 - "sync.ts"
Cohesion: 0.22
Nodes (13): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), startSync() (+5 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.06
Nodes (54): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+46 more)

### Community 8 - "progression.ts"
Cohesion: 0.19
Nodes (12): LESSONS, WORLD_BY_ID, BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN, Recommendation, recommendations(), skillAccuracy() (+4 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (83): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+75 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.08
Nodes (59): Match(), cell(), tryPair(), Draft, EXERCISE_BY_ID, wordIdsForWorld(), Exercise, VOCAB (+51 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (81): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+73 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.11
Nodes (24): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+16 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.06
Nodes (57): Basket(), GardenPage(), feed(), pull(), open(), cap(), End(), Game() (+49 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.05
Nodes (36): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+28 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "answer.ts"
Cohesion: 0.14
Nodes (24): submitFree(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+16 more)

### Community 21 - "store.ts"
Cohesion: 0.13
Nodes (30): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+22 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "react"
Cohesion: 0.27
Nodes (14): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), Postcard(), Fig(), LETTERS, MONTHS (+6 more)

### Community 28 - "CompanionStage"
Cohesion: 0.27
Nodes (16): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+8 more)

### Community 29 - "Ambience.tsx"
Cohesion: 0.23
Nodes (13): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+5 more)

### Community 30 - "world/page.tsx"
Cohesion: 0.12
Nodes (30): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), LessonPopover(), NodeKind, PathNode() (+22 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "types.ts"
Cohesion: 0.17
Nodes (11): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+3 more)

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.24
Nodes (9): GROWTH, STATUS, StatusFilter, MasteryPlant(), PLANT_ORDER, CEFR_LEVELS, TOPIC_LABELS, TOPICS (+1 more)

### Community 34 - "actions.ts"
Cohesion: 0.15
Nodes (29): defaultSkill(), reviewKindOf(), advance(), answer(), Skill, QuestDef, starsFor(), daysBetween() (+21 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.16
Nodes (26): Exercices vivants, ActionBar(), setQuietFeedback(), RunCoach(), RunSceneBand(), TrailProgress(), describeExercise(), Explain() (+18 more)

### Community 36 - "gamification.ts"
Cohesion: 0.09
Nodes (37): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), SLOT_ICONS, SLOTS (+29 more)

### Community 37 - "primitives.tsx"
Cohesion: 0.13
Nodes (25): next, Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review() (+17 more)

### Community 38 - "WorldScene"
Cohesion: 0.30
Nodes (12): DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive, diveAllowed(), emit() (+4 more)

### Community 39 - "audio.tsx"
Cohesion: 0.13
Nodes (28): Settings(), AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), Outcome, Mode (+20 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.22
Nodes (18): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+10 more)

### Community 41 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 42 - "stable/page.tsx"
Cohesion: 0.32
Nodes (9): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), RosetteDef (+1 more)

### Community 43 - "boss/page.tsx"
Cohesion: 0.21
Nodes (22): Boss(), BossPage(), BossResultView(), Challenge(), EventPage(), EventPageRoute(), Preface(), countdown() (+14 more)

### Community 45 - "Icon"
Cohesion: 0.17
Nodes (30): Preface(), Shop(), action(), useUntilMidnight(), NameField(), Chip(), VocabularyPage(), Hub() (+22 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.13
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 48 - "profile/page.tsx"
Cohesion: 0.21
Nodes (17): FinalePage(), Install(), ProfilePage(), Stamps(), Stats(), Sync(), StopPicture(), SectionTitle() (+9 more)

### Community 49 - "react"
Cohesion: 0.19
Nodes (11): framer-motion, react, FlipBook(), go(), onDragEnd(), Page(), DRIFT, Drifter (+3 more)

### Community 50 - "scenario/page.tsx"
Cohesion: 0.27
Nodes (9): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), ScenarioReply, Recognition(), recognize() (+1 more)

### Community 51 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 52 - "session/page.tsx"
Cohesion: 0.23
Nodes (10): META, dueCards(), forecast(), isDifficult(), isDue(), MASTERY_LABELS, qualityFor(), review() (+2 more)

### Community 53 - "WeekStrip.tsx"
Cohesion: 0.52
Nodes (5): flameTier(), LOOK, StreakFlame(), LETTERS, WeekStrip()

### Community 54 - "ScrollFx.tsx"
Cohesion: 0.80
Nodes (4): Corrections : défilement, dialogues, personnages, boutons, ParallaxMedia(), ScrollCard(), useTouch()

### Community 55 - "ambience.ts"
Cohesion: 0.33
Nodes (8): compute(), dayPhase(), PHASES, Season, seasonOf(), SEASONS, subscribe(), useAmbience()

### Community 56 - "todayKey"
Cohesion: 0.60
Nodes (5): questKey(), questProgress(), weekDayKeys(), todayKey(), claimQuest()

### Community 57 - "StableDoors.tsx"
Cohesion: 0.50
Nodes (3): Mood, DOOR, EASE

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `lesson/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `levelInfo`, `sync.ts`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `answer.ts`, `store.ts`, `react`, `CompanionStage`, `Ambience.tsx`, `world/page.tsx`, `GuidePortrait.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `primitives.tsx`, `WorldScene`, `audio.tsx`, `app/page.tsx`, `evening.ts`, `stable/page.tsx`, `boss/page.tsx`, `Icon`, `PathScenery.tsx`, `profile/page.tsx`, `scenario/page.tsx`, `hooks.ts`, `ScrollFx.tsx`, `ambience.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13513513513513514 - nodes in this community are weakly interconnected._
- **Why does `next` connect `primitives.tsx` to `lesson/page.tsx`, `professor/page.tsx`, `levelInfo`, `professor/route.ts`, `package.json`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `react`, `world/page.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `WorldScene`, `app/page.tsx`, `boss/page.tsx`, `Icon`, `next.config.ts`, `scenario/page.tsx`, `session/page.tsx`, `WeekStrip.tsx`, `health/route.ts`, `offline/page.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `lesson/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `levelInfo`, `TravelMap.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `answer.ts`, `react`, `world/page.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `primitives.tsx`, `audio.tsx`, `app/page.tsx`, `stable/page.tsx`, `boss/page.tsx`, `profile/page.tsx`, `react`, `scenario/page.tsx`, `session/page.tsx`, `WeekStrip.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06078316773816481 - nodes in this community are weakly interconnected._