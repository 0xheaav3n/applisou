# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 178 files · ~375,337 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1349 nodes · 5217 edges · 48 communities (43 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8dd6398e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- boss/page.tsx
- scenario/page.tsx
- professor/page.tsx
- collection/page.tsx
- store.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- SessionJournal.tsx
- schema.ts
- package.json
- compilerOptions
- actions.ts
- WorldScene.tsx
- AppShell.tsx
- GroomHorse.tsx
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- app/page.tsx
- ScrollFx.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- Icon
- postcss.config.mjs
- gamification.ts
- CompanionStage
- StageDive.tsx
- next
- GuidePortrait.tsx
- useAppState
- garden/page.tsx
- LinkButton
- RunPlayer.tsx
- answer.ts
- event/page.tsx
- primitives.tsx
- audio.tsx
- useMat
- vitest
- stable/page.tsx
- ShopProps
- RecognitionLike
- vocabulary/page.tsx
- lesson/page.tsx
- cx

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

## Communities (48 total, 5 thin omitted)

### Community 0 - "boss/page.tsx"
Cohesion: 0.15
Nodes (21): Boss(), BossPage(), BossResultView(), PortalIn(), takeOrigin(), StageLink(), useOpenStage(), TAG_LABELS (+13 more)

### Community 1 - "scenario/page.tsx"
Cohesion: 0.16
Nodes (15): Preface(), Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), Scenario, SCENARIO_BY_ID (+7 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.14
Nodes (34): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+26 more)

### Community 3 - "collection/page.tsx"
Cohesion: 0.13
Nodes (24): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Passport(), Reveal(), Shop(), action() (+16 more)

### Community 4 - "store.ts"
Cohesion: 0.06
Nodes (68): @supabase/supabase-js, Data(), importJson(), Install(), NameField(), ProfilePage(), Stamps(), Stats() (+60 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (31): Palette, PALETTES, blob(), CHERBOURG, FR, GB, GLINTS, HOPS (+23 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (25): ACCESSORY_AT, Body(), Coat, Ears(), Face(), FaceMark(), Forelock(), HAT_AT (+17 more)

### Community 8 - "SessionJournal.tsx"
Cohesion: 0.18
Nodes (14): FinalePage(), STOPS, ArrivalPostcard(), Postcard(), Fig(), LETTERS, MONTHS, SessionJournal() (+6 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (81): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+73 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "actions.ts"
Cohesion: 0.06
Nodes (90): exportJson(), META, METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), Match(), cell() (+82 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (71): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+63 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.12
Nodes (29): AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE, NAV, Onboarding(), Splash() (+21 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.07
Nodes (38): GroomPage(), Result, LookCtx, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES (+30 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+10 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.05
Nodes (36): Ajouts graphiques : Come Back, décors, récompenses, fin du voyage, Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur (+28 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "app/page.tsx"
Cohesion: 0.18
Nodes (23): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+15 more)

### Community 21 - "ScrollFx.tsx"
Cohesion: 0.80
Nodes (4): Corrections : défilement, dialogues, personnages, boutons, ParallaxMedia(), ScrollCard(), useTouch()

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "Icon"
Cohesion: 0.15
Nodes (37): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossNode(), ChapterBanner(), ChestArt(), ChestNode() (+29 more)

### Community 27 - "gamification.ts"
Cohesion: 0.13
Nodes (18): Achievement, ACHIEVEMENT_BY_ID, ACHIEVEMENTS, DAILY_POOL, DEAL_DISCOUNT, inTodayShop(), isSeasonActive(), itemAvailability() (+10 more)

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (20): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+12 more)

### Community 29 - "StageDive.tsx"
Cohesion: 0.06
Nodes (43): PLOUGH, RAINBOW, Rainbow(), rnd(), SkyTint(), Stars(), TINT, Weather() (+35 more)

### Community 30 - "next"
Cohesion: 0.12
Nodes (5): nextConfig, securityHeaders, next, dynamic, metadata

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "useAppState"
Cohesion: 0.36
Nodes (10): Hub(), seen(), ThemeSheet(), Yard(), YardPage(), ListGroup(), YARD_THEME_BY_ID, YARD_THEMES (+2 more)

### Community 33 - "garden/page.tsx"
Cohesion: 0.11
Nodes (28): Basket(), GardenPage(), feed(), pull(), open(), Burst, Carrot(), PetCompanion() (+20 more)

### Community 34 - "LinkButton"
Cohesion: 0.24
Nodes (18): Hub(), HubCard(), Practice(), PracticePage(), Discover(), DiscoverPage(), Review(), ReviewPage() (+10 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.15
Nodes (26): Exercices vivants, setQuietFeedback(), DRIFT, Drifter, DrifterArt(), RunCoach(), RunDrifters(), RunSceneBand() (+18 more)

### Community 36 - "answer.ts"
Cohesion: 0.18
Nodes (15): submitFree(), feedbackFx(), submit(), submit(), submit(), submit(), start(), checkAnswer() (+7 more)

### Community 37 - "event/page.tsx"
Cohesion: 0.20
Nodes (25): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+17 more)

### Community 38 - "primitives.tsx"
Cohesion: 0.10
Nodes (33): framer-motion, react, AlbumPage(), Cover(), Detail(), go(), noop(), FlipBook() (+25 more)

### Community 39 - "audio.tsx"
Cohesion: 0.12
Nodes (30): Settings(), set(), cap(), End(), Game(), apply(), next(), onUp() (+22 more)

### Community 40 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 42 - "stable/page.tsx"
Cohesion: 0.28
Nodes (10): NightLantern(), SKY, SLOTS, StableArt(), StablePage(), HangingRosette(), Rosette(), WORLDS (+2 more)

### Community 45 - "vocabulary/page.tsx"
Cohesion: 0.13
Nodes (23): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), WholeCarrot(), MasteryPlant(), PLANT_ORDER (+15 more)

### Community 46 - "lesson/page.tsx"
Cohesion: 0.19
Nodes (14): Lesson(), LessonPage(), SessionPage(), finish(), LessonBackdrop(), Mistakes(), promptOf(), ResultScreen() (+6 more)

### Community 50 - "cx"
Cohesion: 0.19
Nodes (23): ActionBar(), ExerciseView(), expectedAnswer(), Fill(), fillBlank(), FreeText(), Mcq(), Order() (+15 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `primitives.tsx` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `SessionJournal.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `app/page.tsx`, `ScrollFx.tsx`, `Icon`, `CompanionStage`, `StageDive.tsx`, `GuidePortrait.tsx`, `useAppState`, `garden/page.tsx`, `LinkButton`, `RunPlayer.tsx`, `event/page.tsx`, `audio.tsx`, `stable/page.tsx`, `vocabulary/page.tsx`, `lesson/page.tsx`, `cx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `boss/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `professor/route.ts`, `package.json`, `actions.ts`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `app/page.tsx`, `Icon`, `CompanionStage`, `StageDive.tsx`, `useAppState`, `LinkButton`, `RunPlayer.tsx`, `event/page.tsx`, `primitives.tsx`, `vocabulary/page.tsx`, `lesson/page.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13940256045519203 - nodes in this community are weakly interconnected._
- **Why does `useAppState()` connect `useAppState` to `boss/page.tsx`, `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `store.ts`, `SessionJournal.tsx`, `actions.ts`, `AppShell.tsx`, `GroomHorse.tsx`, `app/page.tsx`, `Icon`, `StageDive.tsx`, `garden/page.tsx`, `LinkButton`, `RunPlayer.tsx`, `event/page.tsx`, `primitives.tsx`, `audio.tsx`, `stable/page.tsx`, `vocabulary/page.tsx`, `lesson/page.tsx`, `cx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `collection/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12923076923076923 - nodes in this community are weakly interconnected._