# Graph Report - english-odyssey  (2026-12-29)

## Corpus Check
- 184 files · ~388,739 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1389 nodes · 5367 edges · 55 communities (50 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `55533814`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- album/page.tsx
- professor/page.tsx
- StableDoors.tsx
- adventure/page.tsx
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- framer-motion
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
- RecognitionLike
- postcss.config.mjs
- vitest
- CompanionStage
- Ambience.tsx
- GuidePortrait.tsx
- lesson/page.tsx
- GroomHorse.tsx
- event/page.tsx
- actions.ts
- RunPlayer.tsx
- gamification.ts
- LinkButton
- primitives.tsx
- world/page.tsx
- app/page.tsx
- todayKey
- stable/page.tsx
- StageDive.tsx
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- Game
- profile/page.tsx
- ambience.ts
- scenario/page.tsx
- ScrollFx.tsx
- content/yard.ts
- session/page.tsx
- LookEditor.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 105 edges
2. `cx()` - 98 edges
3. `useAppState()` - 94 edges
4. `Button()` - 76 edges
5. `Companion()` - 75 edges
6. `react` - 71 edges
7. `Card()` - 54 edges
8. `update()` - 51 edges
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

## Communities (55 total, 5 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.13
Nodes (37): Shop(), action(), EverydayPage(), Hub(), HubCard(), LastExport(), Chip(), GROWTH (+29 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.16
Nodes (23): AlbumPage(), Cover(), Detail(), go(), noop(), STOPS, FlipBook(), go() (+15 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.13
Nodes (36): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+28 more)

### Community 3 - "StableDoors.tsx"
Cohesion: 0.50
Nodes (3): Mood, DOOR, EASE

### Community 4 - "adventure/page.tsx"
Cohesion: 0.22
Nodes (20): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), FinalePage(), World(), StageLink() (+12 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (37): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+29 more)

### Community 8 - "framer-motion"
Cohesion: 0.21
Nodes (13): framer-motion, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), flameTier() (+5 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (90): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+82 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.16
Nodes (33): wordIdsForWorld(), Exercise, VOCAB, ensureDailyShop(), weeklyQuests(), hashString(), rng(), sample() (+25 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (82): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+74 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.06
Nodes (42): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+34 more)

### Community 15 - "garden/page.tsx"
Cohesion: 0.19
Nodes (21): Basket(), GardenPage(), feed(), Carrot(), WholeCarrot(), getWord(), CARROT_STAGES, CarrotStage (+13 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.05
Nodes (36): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+28 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "Button"
Cohesion: 0.11
Nodes (37): AudioButton(), ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+29 more)

### Community 21 - "store.ts"
Cohesion: 0.06
Nodes (59): @supabase/supabase-js, Data(), exportJson(), importJson(), BackupNudge(), SKILLS, BACKUP_EVERY_DAYS, backupDue() (+51 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (22): Companion(), Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 29 - "Ambience.tsx"
Cohesion: 0.26
Nodes (11): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+3 more)

### Community 30 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 31 - "lesson/page.tsx"
Cohesion: 0.28
Nodes (12): Lesson(), LessonPage(), LessonBackdrop(), PortalIn(), expectedAnswer(), Box(), Mistakes(), promptOf() (+4 more)

### Community 32 - "GroomHorse.tsx"
Cohesion: 0.17
Nodes (10): LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+2 more)

### Community 33 - "event/page.tsx"
Cohesion: 0.18
Nodes (28): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+20 more)

### Community 34 - "actions.ts"
Cohesion: 0.10
Nodes (50): Boss(), BossPage(), LESSON_BY_ID, TAG_LABELS, WORLD_BY_ID, worldLessons(), Skill, BOSS_EARLY_PASS (+42 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.11
Nodes (32): Exercices vivants, useDialoguePlayer(), setQuietFeedback(), DRIFT, Drifter, DrifterArt(), RunCoach(), RunDrifters() (+24 more)

### Community 36 - "gamification.ts"
Cohesion: 0.08
Nodes (37): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), SLOT_ICONS, SLOTS (+29 more)

### Community 37 - "LinkButton"
Cohesion: 0.12
Nodes (20): nextConfig, securityHeaders, next, dynamic, metadata, Practice(), PracticePage(), Discover() (+12 more)

### Community 38 - "primitives.tsx"
Cohesion: 0.19
Nodes (10): ICONS, IconName, PATHS, BlurWords(), shine(), Size, SIZES, Variant (+2 more)

### Community 39 - "world/page.tsx"
Cohesion: 0.10
Nodes (25): react, pull(), ANIMAL_SPOT, ChestArt(), ChestNode(), open(), Hero(), NodeKind (+17 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.22
Nodes (19): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+11 more)

### Community 41 - "todayKey"
Cohesion: 0.32
Nodes (11): METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), dailyQuests(), QuestDef, questKey(), questProgress() (+3 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.22
Nodes (14): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), LookEditor(), set(), HangingRosette() (+6 more)

### Community 43 - "StageDive.tsx"
Cohesion: 0.35
Nodes (9): DiveOverlay(), EASE, StageDiveLayer(), Dive, emit(), endDive(), listeners, startDive() (+1 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.24
Nodes (13): End(), Result, SHAPES, ToolIcon(), Effect, groomingSession(), GroomStep, PartId (+5 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.14
Nodes (14): BASE, DECOR, FALLBACK, groundFor(), LEAVES, LEAVES_AUTUMN, Look, Meadow() (+6 more)

### Community 47 - "Game"
Cohesion: 0.31
Nodes (8): cap(), Game(), apply(), next(), onUp(), pickTool(), say(), GroomPage()

### Community 48 - "profile/page.tsx"
Cohesion: 0.14
Nodes (29): Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats(), Sync(), play() (+21 more)

### Community 49 - "ambience.ts"
Cohesion: 0.28
Nodes (8): Ambience, compute(), dayPhase(), NO_SNOW, PHASES, Season, seasonOf(), SEASONS

### Community 50 - "scenario/page.tsx"
Cohesion: 0.16
Nodes (15): Preface(), Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), Scenario, SCENARIO_BY_ID (+7 more)

### Community 51 - "ScrollFx.tsx"
Cohesion: 0.80
Nodes (4): Corrections : défilement, dialogues, personnages, boutons, ParallaxMedia(), ScrollCard(), useTouch()

### Community 52 - "content/yard.ts"
Cohesion: 0.40
Nodes (4): YARD_THEME_BY_ID, YARD_THEMES, YardPhrase, YardTheme

### Community 56 - "session/page.tsx"
Cohesion: 0.14
Nodes (15): META, SessionPage(), finish(), sessionBlockMinutes(), dueCards(), forecast(), isDifficult(), isDue() (+7 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.19
Nodes (13): Choice(), Group(), CoatId, COATS, DEFAULT_LOOK, FaceId, FACES, Look (+5 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `world/page.tsx` to `Icon`, `album/page.tsx`, `professor/page.tsx`, `adventure/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `framer-motion`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `store.ts`, `CompanionStage`, `Ambience.tsx`, `GuidePortrait.tsx`, `lesson/page.tsx`, `GroomHorse.tsx`, `event/page.tsx`, `actions.ts`, `RunPlayer.tsx`, `gamification.ts`, `LinkButton`, `primitives.tsx`, `app/page.tsx`, `stable/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `PathScenery.tsx`, `profile/page.tsx`, `ambience.ts`, `scenario/page.tsx`, `ScrollFx.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.12692307692307692 - nodes in this community are weakly interconnected._
- **Why does `next` connect `LinkButton` to `Icon`, `professor/page.tsx`, `adventure/page.tsx`, `professor/route.ts`, `framer-motion`, `package.json`, `AppShell.tsx`, `dependencies`, `CompanionStage`, `lesson/page.tsx`, `event/page.tsx`, `actions.ts`, `RunPlayer.tsx`, `gamification.ts`, `primitives.tsx`, `world/page.tsx`, `app/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `scenario/page.tsx`, `session/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12564102564102564 - nodes in this community are weakly interconnected._
- **Why does `Le voyage de Lisa — système de design` connect `The English Odyssey` to `RunPlayer.tsx`, `ScrollFx.tsx`, `WorldScene.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._