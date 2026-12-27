# Graph Report - english-odyssey  (2026-12-27)

## Corpus Check
- 172 files · ~367,402 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1320 nodes · 5103 edges · 44 communities (41 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `db7c8fa1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- gamification.ts
- scenario/page.tsx
- professor/page.tsx
- collection/page.tsx
- db.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- world/page.tsx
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
- actions.ts
- profile/page.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- Icon
- postcss.config.mjs
- sync.ts
- app/page.tsx
- app/page.tsx
- vocab/index.ts
- GuidePortrait.tsx
- hooks.ts
- garden/page.tsx
- useAppState
- RunPlayer.tsx
- ScrollFx.tsx
- event/page.tsx
- audio.tsx
- SessionJournal.tsx
- vocabulary/page.tsx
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
- `Rapidité` --references--> `usePauseOffscreen()`  [INFERRED]
  DESIGN.md → src/lib/hooks.ts
- `Mini-jeu « Préparer Come Back » (`/yard/groom`)` --references--> `recordAnswer()`  [INFERRED]
  DESIGN.md → src/lib/state/actions.ts
- `L'ouverture du box` --references--> `StableDoors()`  [INFERRED]
  DESIGN.md → src/components/StableDoors.tsx
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `isWorldUnlocked()`  [INFERRED]
  DESIGN.md → src/lib/engine/progression.ts
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `SkyWash()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (44 total, 3 thin omitted)

### Community 0 - "gamification.ts"
Cohesion: 0.09
Nodes (30): META, SessionPage(), finish(), METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), Achievement (+22 more)

### Community 1 - "scenario/page.tsx"
Cohesion: 0.08
Nodes (29): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), submitFree(), start(), analyze() (+21 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.19
Nodes (26): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+18 more)

### Community 3 - "collection/page.tsx"
Cohesion: 0.11
Nodes (25): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), ShopProps (+17 more)

### Community 4 - "db.ts"
Cohesion: 0.17
Nodes (21): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+13 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (32): Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS (+24 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.05
Nodes (80): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Companion() (+72 more)

### Community 8 - "world/page.tsx"
Cohesion: 0.10
Nodes (37): framer-motion, ChestArt(), ChestNode(), Hero(), NodeKind, Tone, TONES, WIND (+29 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (83): Detail(), go(), noop(), SouvenirCard, souvenirDate(), SouvenirInfo, buildText(), dict() (+75 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (27): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+19 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.18
Nodes (30): wordIdsForWorld(), Exercise, ensureDailyShop(), hashString(), rng(), sample(), shuffle(), buildBossRun() (+22 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.12
Nodes (71): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+63 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.07
Nodes (40): L'ouverture du box, metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss() (+32 more)

### Community 15 - "GroomHorse.tsx"
Cohesion: 0.11
Nodes (28): cap(), End(), Game(), apply(), next(), onUp(), pickTool(), say() (+20 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+8 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (33): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, La carte du voyage (`TravelMap`), Le moment fort (un seul par écran) (+25 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "actions.ts"
Cohesion: 0.20
Nodes (25): Skill, starsFor(), daysBetween(), isGraded(), newCard(), review(), ReviewKind, addXp() (+17 more)

### Community 21 - "profile/page.tsx"
Cohesion: 0.31
Nodes (12): Install(), NameField(), ProfilePage(), Stamps(), Stats(), SectionTitle(), Stat(), Toggle() (+4 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "Icon"
Cohesion: 0.18
Nodes (30): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), AlbumPage(), SKY, SLOTS, StableArt() (+22 more)

### Community 27 - "sync.ts"
Cohesion: 0.19
Nodes (16): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Sync(), onAfterSave(), getClient(), listeners, push(), signIn() (+8 more)

### Community 28 - "app/page.tsx"
Cohesion: 0.22
Nodes (19): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+11 more)

### Community 29 - "app/page.tsx"
Cohesion: 0.07
Nodes (40): rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, BASE (+32 more)

### Community 30 - "vocab/index.ts"
Cohesion: 0.09
Nodes (19): vitest, LESSONS, Scenario, Cefr, POS, Pos, Topic, TOPICS (+11 more)

### Community 31 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 32 - "hooks.ts"
Cohesion: 0.38
Nodes (6): noopSubscribe(), now, subs, subscribeNow(), useClientValue(), useNow()

### Community 33 - "garden/page.tsx"
Cohesion: 0.18
Nodes (22): Basket(), GardenPage(), feed(), pull(), Carrot(), WholeCarrot(), CARROT_STAGES, CarrotStage (+14 more)

### Community 34 - "useAppState"
Cohesion: 0.06
Nodes (68): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+60 more)

### Community 35 - "RunPlayer.tsx"
Cohesion: 0.14
Nodes (30): Exercices vivants, SpeakInline(), setQuietFeedback(), RunCoach(), RunSceneBand(), TrailProgress(), defaultSkill(), describeExercise() (+22 more)

### Community 36 - "ScrollFx.tsx"
Cohesion: 0.80
Nodes (4): Corrections : défilement, dialogues, personnages, boutons, ParallaxMedia(), ScrollCard(), useTouch()

### Community 37 - "event/page.tsx"
Cohesion: 0.18
Nodes (28): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+20 more)

### Community 39 - "audio.tsx"
Cohesion: 0.17
Nodes (20): Settings(), set(), AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), englishVoices() (+12 more)

### Community 42 - "SessionJournal.tsx"
Cohesion: 0.22
Nodes (12): Fig(), LETTERS, MONTHS, SessionJournal(), flameTier(), LOOK, StreakFlame(), IconName (+4 more)

### Community 45 - "vocabulary/page.tsx"
Cohesion: 0.19
Nodes (14): GROWTH, STATUS, StatusFilter, MasteryPlant(), PLANT_ORDER, CEFR_LEVELS, TOPIC_LABELS, dueCards() (+6 more)

### Community 46 - "types.ts"
Cohesion: 0.17
Nodes (11): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+3 more)

### Community 50 - "Button"
Cohesion: 0.11
Nodes (34): open(), PetCompanion(), tap(), ActionBar(), ExerciseView(), feedbackFx(), Fill(), submit() (+26 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `world/page.tsx`, `schema.ts`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `profile/page.tsx`, `Icon`, `sync.ts`, `app/page.tsx`, `app/page.tsx`, `GuidePortrait.tsx`, `hooks.ts`, `garden/page.tsx`, `RunPlayer.tsx`, `ScrollFx.tsx`, `event/page.tsx`, `audio.tsx`, `SessionJournal.tsx`, `vocabulary/page.tsx`, `Button`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `gamification.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08906882591093117 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `gamification.ts`, `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `RunPlayer.tsx`, `professor/route.ts`, `event/page.tsx`, `Companion.tsx`, `world/page.tsx`, `package.json`, `SessionJournal.tsx`, `vocabulary/page.tsx`, `AppShell.tsx`, `GroomHorse.tsx`, `dependencies`, `Icon`, `app/page.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `scenario/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08253968253968254 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `gamification.ts`, `scenario/page.tsx`, `professor/page.tsx`, `collection/page.tsx`, `TravelMap.tsx`, `world/page.tsx`, `schema.ts`, `AppShell.tsx`, `GroomHorse.tsx`, `profile/page.tsx`, `sync.ts`, `app/page.tsx`, `garden/page.tsx`, `useAppState`, `RunPlayer.tsx`, `event/page.tsx`, `audio.tsx`, `SessionJournal.tsx`, `vocabulary/page.tsx`, `Button`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `collection/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._