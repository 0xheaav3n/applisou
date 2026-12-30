# Graph Report - english-odyssey  (2026-12-30)

## Corpus Check
- 184 files · ~392,683 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1390 nodes · 5369 edges · 52 communities (47 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6f10375d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vocabulary/page.tsx
- album/page.tsx
- professor/page.tsx
- Companion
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
- useStoreStatus
- GuidePortrait.tsx
- gamification.ts
- RunPlayer.tsx
- collection/page.tsx
- react
- Icon
- world/page.tsx
- app/page.tsx
- actions.ts
- stable/page.tsx
- StageDive.tsx
- ShopProps
- groom/page.tsx
- PathScenery.tsx
- speech.ts
- scenario/page.tsx
- sync.ts
- session/page.tsx
- LookEditor.tsx
- AppState
- evening.ts
- FlipBook.tsx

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
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (52 total, 5 thin omitted)

### Community 0 - "vocabulary/page.tsx"
Cohesion: 0.23
Nodes (13): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, SpeakInline() (+5 more)

### Community 1 - "album/page.tsx"
Cohesion: 0.20
Nodes (19): AlbumPage(), Cover(), Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate() (+11 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.13
Nodes (34): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+26 more)

### Community 3 - "Companion"
Cohesion: 0.22
Nodes (8): Companion(), Ears(), Face(), Forelock(), ItemDefs(), Mood, DOOR, EASE

### Community 4 - "adventure/page.tsx"
Cohesion: 0.33
Nodes (13): Corrections : défilement, dialogues, personnages, boutons, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ParallaxMedia(), ScrollCard(), useTouch() (+5 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.07
Nodes (36): FinalePage(), Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB (+28 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (33): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+25 more)

### Community 8 - "framer-motion"
Cohesion: 0.16
Nodes (14): framer-motion, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal(), flameTier() (+6 more)

### Community 9 - "schema.ts"
Cohesion: 0.07
Nodes (76): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+68 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.07
Nodes (58): Match(), cell(), tryPair(), wordIdsForWorld(), Exercise, POS, Pos, Topic (+50 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.10
Nodes (81): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+73 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.14
Nodes (20): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+12 more)

### Community 15 - "garden/page.tsx"
Cohesion: 0.10
Nodes (32): Basket(), GardenPage(), feed(), pull(), open(), Burst, Carrot(), WholeCarrot() (+24 more)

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

### Community 20 - "Button"
Cohesion: 0.13
Nodes (34): AudioButton(), ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+26 more)

### Community 21 - "store.ts"
Cohesion: 0.15
Nodes (27): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+19 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (21): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+13 more)

### Community 29 - "useStoreStatus"
Cohesion: 0.67
Nodes (3): getStatusSnapshot(), subscribe(), useStoreStatus()

### Community 30 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 31 - "gamification.ts"
Cohesion: 0.11
Nodes (24): Achievement, ACHIEVEMENT_BY_ID, BLOCK_SHARE, DAILY_POOL, DEAL_DISCOUNT, inTodayShop(), itemAvailability(), ITEMS (+16 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.13
Nodes (30): Exercices vivants, useTts(), setQuietFeedback(), DRIFT, Drifter, DrifterArt(), RunCoach(), RunDrifters() (+22 more)

### Community 36 - "collection/page.tsx"
Cohesion: 0.13
Nodes (24): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), Shop(), SLOT_ICONS (+16 more)

### Community 37 - "react"
Cohesion: 0.05
Nodes (84): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+76 more)

### Community 38 - "Icon"
Cohesion: 0.12
Nodes (41): action(), EverydayPage(), ICONS, Hub(), HubCard(), Install(), LastExport(), NameField() (+33 more)

### Community 39 - "world/page.tsx"
Cohesion: 0.10
Nodes (35): ANIMAL_SPOT, BossNode(), ChapterBanner(), ChestArt(), ChestNode(), LessonPopover(), NodeKind, PathNode() (+27 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.23
Nodes (18): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HudPill(), LessonTrail() (+10 more)

### Community 41 - "actions.ts"
Cohesion: 0.14
Nodes (32): defaultSkill(), reviewKindOf(), advance(), answer(), Skill, starsFor(), daysBetween(), isGraded() (+24 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.27
Nodes (11): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), Kicker() (+3 more)

### Community 43 - "StageDive.tsx"
Cohesion: 0.24
Nodes (15): Hero(), SkyTint(), HomeHero(), HourLayer(), DiveOverlay(), EASE, StageDiveLayer(), WorldScene() (+7 more)

### Community 45 - "groom/page.tsx"
Cohesion: 0.11
Nodes (27): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+19 more)

### Community 46 - "PathScenery.tsx"
Cohesion: 0.07
Nodes (34): PLOUGH, RAINBOW, Rainbow(), rnd(), Stars(), TINT, Weather(), weatherFor() (+26 more)

### Community 48 - "speech.ts"
Cohesion: 0.17
Nodes (19): Settings(), play(), useDialoguePlayer(), useSpeechOptions(), Accent, englishVoices(), onVoicesChanged(), pickVoices() (+11 more)

### Community 50 - "scenario/page.tsx"
Cohesion: 0.15
Nodes (16): Preface(), Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), Scenario, SCENARIO_BY_ID (+8 more)

### Community 53 - "sync.ts"
Cohesion: 0.20
Nodes (14): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), appStateSchema, getClient(), listeners, push(), signIn() (+6 more)

### Community 56 - "session/page.tsx"
Cohesion: 0.12
Nodes (16): META, SessionPage(), finish(), sessionBlockMinutes(), dueCards(), isDifficult(), isDue(), noopSubscribe() (+8 more)

### Community 57 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 58 - "AppState"
Cohesion: 0.28
Nodes (11): set(), next(), useActiveTime(), BackupNudge(), BACKUP_EVERY_DAYS, backupDue(), exportBackup(), snoozeBackup() (+3 more)

### Community 59 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 60 - "FlipBook.tsx"
Cohesion: 0.60
Nodes (4): FlipBook(), go(), onDragEnd(), Page()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `vocabulary/page.tsx`, `album/page.tsx`, `professor/page.tsx`, `adventure/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `framer-motion`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `garden/page.tsx`, `dependencies`, `Button`, `store.ts`, `CompanionStage`, `GuidePortrait.tsx`, `RunPlayer.tsx`, `collection/page.tsx`, `Icon`, `world/page.tsx`, `app/page.tsx`, `stable/page.tsx`, `StageDive.tsx`, `groom/page.tsx`, `PathScenery.tsx`, `speech.ts`, `scenario/page.tsx`, `sync.ts`, `session/page.tsx`, `AppState`, `evening.ts`, `FlipBook.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13229018492176386 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `vocabulary/page.tsx`, `professor/page.tsx`, `RunPlayer.tsx`, `adventure/page.tsx`, `professor/route.ts`, `collection/page.tsx`, `world/page.tsx`, `app/page.tsx`, `Icon`, `package.json`, `StageDive.tsx`, `framer-motion`, `groom/page.tsx`, `AppShell.tsx`, `dependencies`, `scenario/page.tsx`, `session/page.tsx`, `CompanionStage`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06951219512195123 - nodes in this community are weakly interconnected._
- **Why does `Le voyage de Lisa — système de design` connect `The English Odyssey` to `RunPlayer.tsx`, `adventure/page.tsx`, `WorldScene.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11092436974789915 - nodes in this community are weakly interconnected._