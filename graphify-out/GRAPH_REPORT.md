# Graph Report - english-odyssey  (2026-12-30)

## Corpus Check
- 184 files · ~398,559 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1398 nodes · 5391 edges · 54 communities (48 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `565fd0d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vocabulary/page.tsx
- album/page.tsx
- professor/page.tsx
- StableDoors.tsx
- world/page.tsx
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
- garden/page.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- Button
- store.ts
- generate-icons.mjs
- AGENTS.md
- sw.js
- event/page.tsx
- postcss.config.mjs
- cx
- CompanionStage
- useMat
- BigCelebration.tsx
- hooks.ts
- next.config.ts
- health/route.ts
- offline/page.tsx
- RunPlayer.tsx
- gamification.ts
- useAppState
- Icon
- engine.test.ts
- app/page.tsx
- actions.ts
- stable/page.tsx
- StageDive.tsx
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- profile/page.tsx
- scenario/page.tsx
- sync.ts
- session/page.tsx
- LookEditor.tsx
- types.ts
- evening.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 105 edges
2. `cx()` - 98 edges
3. `useAppState()` - 94 edges
4. `Companion()` - 76 edges
5. `Button()` - 76 edges
6. `react` - 71 edges
7. `Card()` - 54 edges
8. `update()` - 51 edges
9. `framer-motion` - 48 edges
10. `LinkButton()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (54 total, 6 thin omitted)

### Community 0 - "vocabulary/page.tsx"
Cohesion: 0.18
Nodes (14): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, CEFR_LEVELS (+6 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.12
Nodes (28): framer-motion, react, AlbumPage(), Cover(), Detail(), go(), noop(), FlipBook() (+20 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.12
Nodes (35): feed(), AiChat(), send(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+27 more)

### Community 3 - "StableDoors.tsx"
Cohesion: 0.50
Nodes (3): Mood, DOOR, EASE

### Community 4 - "world/page.tsx"
Cohesion: 0.14
Nodes (24): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ANIMAL_SPOT, ChestArt(), ChestNode() (+16 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (28): ACCESSORY_AT, Body(), Coat, CoatDefs(), ball(), Ears(), Face(), FaceMark() (+20 more)

### Community 8 - "SessionJournal.tsx"
Cohesion: 0.21
Nodes (13): FinalePage(), Hero(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), StopPicture() (+5 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (90): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+82 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.08
Nodes (56): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+48 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (82): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+74 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.09
Nodes (28): L'ouverture du box, metadata, RootLayout(), viewport, next(), AppShell(), BottomNav(), Celebrations() (+20 more)

### Community 15 - "garden/page.tsx"
Cohesion: 0.16
Nodes (19): vitest, Basket(), Carrot(), WholeCarrot(), CARROT_STAGES, CarrotStage, carrotStage(), gardenCounts() (+11 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (34): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+26 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "Button"
Cohesion: 0.12
Nodes (33): AudioButton(), useDialoguePlayer(), useSpeechOptions(), useTts(), ActionBar(), ExerciseView(), feedbackFx(), Fill() (+25 more)

### Community 21 - "store.ts"
Cohesion: 0.13
Nodes (30): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+22 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "event/page.tsx"
Cohesion: 0.19
Nodes (26): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+18 more)

### Community 27 - "cx"
Cohesion: 0.20
Nodes (16): BossNode(), ChapterBanner(), LessonPopover(), PathNode(), World(), Onboarding(), ArrivalPostcard(), expectedAnswer() (+8 more)

### Community 28 - "CompanionStage"
Cohesion: 0.23
Nodes (21): Companion(), Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+13 more)

### Community 29 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 30 - "BigCelebration.tsx"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 31 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.16
Nodes (31): Exercices vivants, GardenPage(), Grammar(), SpeakInline(), setQuietFeedback(), RunCoach(), RunSceneBand(), TrailProgress() (+23 more)

### Community 36 - "gamification.ts"
Cohesion: 0.08
Nodes (47): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), Shop(), action() (+39 more)

### Community 37 - "useAppState"
Cohesion: 0.17
Nodes (25): next, Boss(), BossPage(), BossResultView(), Preface(), Hub(), HubCard(), Practice() (+17 more)

### Community 38 - "Icon"
Cohesion: 0.13
Nodes (25): EverydayPage(), ICONS, pull(), Hub(), seen(), ThemeSheet(), Yard(), YardPage() (+17 more)

### Community 39 - "engine.test.ts"
Cohesion: 0.13
Nodes (26): Lesson(), LessonPage(), LessonBackdrop(), RunPlayerProps, EVERYDAY_SCENE, isBonusLesson(), LESSON_BY_ID, LESSONS (+18 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.17
Nodes (24): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+16 more)

### Community 41 - "actions.ts"
Cohesion: 0.17
Nodes (28): Skill, questKey(), starsFor(), daysBetween(), isGraded(), runScore(), newCard(), ReviewKind (+20 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.32
Nodes (9): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), RosetteDef (+1 more)

### Community 43 - "StageDive.tsx"
Cohesion: 0.30
Nodes (12): DiveOverlay(), EASE, StageDiveLayer(), StageLink(), useOpenStage(), Dive, diveAllowed(), emit() (+4 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.08
Nodes (36): open(), cap(), End(), Game(), apply(), onUp(), pickTool(), say() (+28 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.07
Nodes (34): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+26 more)

### Community 48 - "profile/page.tsx"
Cohesion: 0.11
Nodes (31): Install(), LastExport(), NameField(), ProfilePage(), Settings(), set(), Stamps(), Stats() (+23 more)

### Community 50 - "scenario/page.tsx"
Cohesion: 0.15
Nodes (18): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), start(), ScenarioReply, Recognition() (+10 more)

### Community 53 - "sync.ts"
Cohesion: 0.22
Nodes (13): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), getClient(), listeners, push(), signIn(), startSync() (+5 more)

### Community 56 - "session/page.tsx"
Cohesion: 0.16
Nodes (14): META, SessionPage(), finish(), QuestList(), sessionBlockMinutes(), dueCards(), isDifficult(), isDue() (+6 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 58 - "types.ts"
Cohesion: 0.14
Nodes (18): BackupNudge(), SKILLS, BACKUP_EVERY_DAYS, backupDue(), exportBackup(), snoozeBackup(), Achievement, AppState (+10 more)

### Community 59 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `album/page.tsx` to `vocabulary/page.tsx`, `professor/page.tsx`, `world/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `SessionJournal.tsx`, `package.json`, `runs.ts`, `WorldScene.tsx`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `store.ts`, `event/page.tsx`, `cx`, `CompanionStage`, `BigCelebration.tsx`, `hooks.ts`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `Icon`, `engine.test.ts`, `app/page.tsx`, `stable/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `PathScenery.tsx`, `profile/page.tsx`, `scenario/page.tsx`, `sync.ts`, `types.ts`, `evening.ts`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `album/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11746031746031746 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `vocabulary/page.tsx`, `professor/page.tsx`, `world/page.tsx`, `professor/route.ts`, `package.json`, `AppShell.tsx`, `dependencies`, `event/page.tsx`, `CompanionStage`, `next.config.ts`, `health/route.ts`, `offline/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `Icon`, `engine.test.ts`, `app/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `scenario/page.tsx`, `session/page.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12280701754385964 - nodes in this community are weakly interconnected._
- **Why does `Companion()` connect `CompanionStage` to `album/page.tsx`, `professor/page.tsx`, `StableDoors.tsx`, `world/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `SessionJournal.tsx`, `AppShell.tsx`, `garden/page.tsx`, `event/page.tsx`, `cx`, `useMat`, `BigCelebration.tsx`, `RunPlayer.tsx`, `gamification.ts`, `useAppState`, `app/page.tsx`, `stable/page.tsx`, `groom/page.tsx`, `profile/page.tsx`, `LookEditor.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `world/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._