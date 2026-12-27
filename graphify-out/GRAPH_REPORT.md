# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 172 files · ~367,602 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1315 nodes · 5095 edges · 46 communities (42 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d716b98`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session/page.tsx
- scenarios.ts
- professor/page.tsx
- collection/page.tsx
- db.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- content/index.ts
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
- belfast.ts
- profile/page.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- cx
- postcss.config.mjs
- sync.ts
- CompanionStage
- app/page.tsx
- vocab/index.ts
- GuidePortrait.tsx
- Icon
- garden/page.tsx
- useAppState
- RunPlayer.tsx
- LookEditor.tsx
- event/page.tsx
- shortPlace
- audio.tsx
- useMat
- vitest
- useAppState
- types.ts
- Button
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 99 edges
2. `cx()` - 96 edges
3. `useAppState()` - 87 edges
4. `Button()` - 74 edges
5. `Companion()` - 71 edges
6. `react` - 66 edges
7. `Card()` - 51 edges
8. `update()` - 48 edges
9. `framer-motion` - 43 edges
10. `LinkButton()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts

## Import Cycles
- None detected.

## Communities (46 total, 4 thin omitted)

### Community 0 - "session/page.tsx"
Cohesion: 0.25
Nodes (7): META, SessionPage(), Fig(), SessionJournal(), currentWorld(), worldStarted(), useNow()

### Community 1 - "scenarios.ts"
Cohesion: 0.16
Nodes (11): Said, Scenario, SCENARIO_BY_ID, ScenarioReply, SCENARIOS, ScenarioTurn, Cefr, Rule (+3 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.13
Nodes (37): Corrections : défilement, dialogues, personnages, boutons, AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab (+29 more)

### Community 3 - "collection/page.tsx"
Cohesion: 0.07
Nodes (48): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+40 more)

### Community 4 - "db.ts"
Cohesion: 0.13
Nodes (30): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+22 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (32): Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS (+24 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (31): Exercices vivants, ACCESSORY_AT, Body(), Coat, Companion(), Ears(), Face(), FaceMark() (+23 more)

### Community 8 - "content/index.ts"
Cohesion: 0.26
Nodes (10): COUNTRIES, EXERCISE_BY_ID, JOURNEY, LessonRef, LESSONS, WORLDS, Chapter, Lesson (+2 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (38): DistributiveOmit, Extra, LessonDraft, TextDraft, base, Boss, bossSchema, CEFR_LEVELS (+30 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.07
Nodes (63): PLANT_ORDER, feedbackFx(), submit(), Match(), cell(), tryPair(), submit(), submit() (+55 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (71): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+63 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.06
Nodes (44): L'ouverture du box, metadata, RootLayout(), viewport, next(), AppShell(), BottomNav(), Celebrations() (+36 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.14
Nodes (19): Result, FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK (+11 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+7 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (32): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions : hors ligne, lisibilité, mode sombre, Finitions vivantes, Formes et profondeur, La carte du voyage (`TravelMap`) (+24 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "belfast.ts"
Cohesion: 0.25
Nodes (22): buildText(), dict(), fill(), fix(), lesson(), mc(), order(), q() (+14 more)

### Community 21 - "profile/page.tsx"
Cohesion: 0.29
Nodes (13): Install(), NameField(), ProfilePage(), Stamps(), Stats(), SectionTitle(), Stat(), Toggle() (+5 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "cx"
Cohesion: 0.11
Nodes (46): framer-motion, react, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), AlbumPage(), BossResultView() (+38 more)

### Community 27 - "sync.ts"
Cohesion: 0.21
Nodes (15): @supabase/supabase-js, Sync(), onAfterSave(), getClient(), listeners, push(), signIn(), signOut() (+7 more)

### Community 28 - "CompanionStage"
Cohesion: 0.22
Nodes (21): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+13 more)

### Community 29 - "app/page.tsx"
Cohesion: 0.05
Nodes (74): Rapidité, greeting(), HomePage(), STOP_ICON, STOP_LABEL, Hero(), rnd(), SkyTint() (+66 more)

### Community 30 - "vocab/index.ts"
Cohesion: 0.15
Nodes (12): POS, Pos, Topic, VocabEntry, A2, B1, B2, C1 (+4 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "Icon"
Cohesion: 0.19
Nodes (22): GardenPage(), Hub(), HubCard(), Hub(), seen(), ThemeSheet(), Yard(), YardPage() (+14 more)

### Community 33 - "garden/page.tsx"
Cohesion: 0.11
Nodes (30): Basket(), feed(), pull(), open(), cap(), apply(), onUp(), pickTool() (+22 more)

### Community 34 - "useAppState"
Cohesion: 0.06
Nodes (77): nextConfig, securityHeaders, next, dynamic, Boss(), BossPage(), Preface(), Lesson() (+69 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.18
Nodes (17): setQuietFeedback(), defaultSkill(), describeExercise(), FeedbackBar(), pickPraise(), PRAISE, REVIEW_KINDS, reviewKindOf() (+9 more)

### Community 36 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (17): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+9 more)

### Community 37 - "event/page.tsx"
Cohesion: 0.19
Nodes (26): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+18 more)

### Community 38 - "shortPlace"
Cohesion: 0.20
Nodes (17): Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo, shortPlace() (+9 more)

### Community 39 - "audio.tsx"
Cohesion: 0.12
Nodes (22): dictate(), Settings(), set(), play(), start(), start(), englishVoices(), onVoicesChanged() (+14 more)

### Community 40 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 45 - "useAppState"
Cohesion: 0.14
Nodes (26): Bubble(), ScenarioPage(), ScenarioView(), Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage() (+18 more)

### Community 46 - "types.ts"
Cohesion: 0.18
Nodes (10): SKILLS, appStateSchema, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema, runSchema (+2 more)

### Community 50 - "Button"
Cohesion: 0.22
Nodes (19): ActionBar(), ExerciseView(), expectedAnswer(), Fill(), submit(), fillBlank(), FreeText(), Mcq() (+11 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `cx` to `professor/page.tsx`, `collection/page.tsx`, `db.ts`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `profile/page.tsx`, `sync.ts`, `CompanionStage`, `app/page.tsx`, `GuidePortrait.tsx`, `Icon`, `garden/page.tsx`, `useAppState`, `RunPlayer.tsx`, `event/page.tsx`, `shortPlace`, `useAppState`, `Button`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `professor/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13414634146341464 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `session/page.tsx`, `Icon`, `professor/page.tsx`, `collection/page.tsx`, `RunPlayer.tsx`, `professor/route.ts`, `event/page.tsx`, `package.json`, `useAppState`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `cx`, `CompanionStage`, `app/page.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `collection/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07080200501253132 - nodes in this community are weakly interconnected._
- **Why does `Le voyage de Lisa — système de design` connect `The English Odyssey` to `professor/page.tsx`, `Companion.tsx`, `WorldScene.tsx`, `AppShell.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13306451612903225 - nodes in this community are weakly interconnected._