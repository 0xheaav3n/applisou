# Graph Report - english-odyssey  (2026-12-24)

## Corpus Check
- 174 files · ~369,208 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1344 nodes · 5203 edges · 52 communities (46 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b7253af`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useMat
- GroomHorse.tsx
- professor/page.tsx
- app/page.tsx
- store.ts
- professor/route.ts
- TravelMap.tsx
- Companion.tsx
- LookEditor.tsx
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
- Companion
- generate-icons.mjs
- AGENTS.md
- sw.js
- world/page.tsx
- postcss.config.mjs
- sync.ts
- vitest
- PathScenery.tsx
- answer.ts
- event/page.tsx
- sfx
- vocabulary/page.tsx
- LinkButton
- steps.tsx
- framer-motion
- gamification.ts
- primitives.tsx
- profile/page.tsx
- GuidePortrait.tsx
- react
- hooks.ts
- evening.ts
- RunPlayer.tsx
- scenario/page.tsx
- writing.ts
- souvenirImage.ts
- next.config.ts
- health/route.ts
- cx
- offline/page.tsx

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
- `Finitions vivantes` --references--> `ripple()`  [INFERRED]
  DESIGN.md → src/components/ui/primitives.tsx
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `useTouch()`  [INFERRED]
  DESIGN.md → src/components/ScrollFx.tsx
- `Corrections : défilement, dialogues, personnages, boutons` --references--> `ScrollCard()`  [INFERRED]
  DESIGN.md → src/components/ScrollFx.tsx

## Import Cycles
- None detected.

## Communities (52 total, 6 thin omitted)

### Community 0 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 1 - "GroomHorse.tsx"
Cohesion: 0.19
Nodes (9): FRONT(), GroomHorse(), HIND(), HOOF_AT(), HOOVES, LEGS, SPARK, darken() (+1 more)

### Community 2 - "professor/page.tsx"
Cohesion: 0.20
Nodes (24): AiChat(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, Writing() (+16 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.16
Nodes (26): greeting(), HomePage(), STOP_ICON, STOP_LABEL, EASE, HeroTitle(), HomeHero(), HourLayer() (+18 more)

### Community 4 - "store.ts"
Cohesion: 0.13
Nodes (29): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+21 more)

### Community 5 - "professor/route.ts"
Cohesion: 0.20
Nodes (16): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+8 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.08
Nodes (32): Palette, PALETTES, StopPicture(), blob(), CHERBOURG, FR, GB, GLINTS (+24 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (25): ACCESSORY_AT, Body(), Coat, Ears(), Face(), FaceMark(), Forelock(), HAT_AT (+17 more)

### Community 8 - "LookEditor.tsx"
Cohesion: 0.16
Nodes (16): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, DEFAULT_LOOK (+8 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (82): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+74 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+18 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "runs.ts"
Cohesion: 0.14
Nodes (35): wordIdsForWorld(), VOCAB, YARD_THEME_BY_ID, YARD_THEMES, YardPhrase, YardTheme, dailyQuests(), weeklyQuests() (+27 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (68): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+60 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.10
Nodes (29): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+21 more)

### Community 15 - "groom/page.tsx"
Cohesion: 0.16
Nodes (20): cap(), End(), Game(), apply(), onUp(), pickTool(), say(), GroomPage() (+12 more)

### Community 16 - "helpers.ts"
Cohesion: 0.33
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+8 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.06
Nodes (31): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Finitions vivantes, Formes et profondeur, L'ouverture du box, La carte du voyage (`TravelMap`) (+23 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "actions.ts"
Cohesion: 0.07
Nodes (60): BossPage(), send(), META, SessionPage(), finish(), advance(), LESSONS, TAG_LABELS (+52 more)

### Community 21 - "Companion"
Cohesion: 0.10
Nodes (36): Exercices vivants, framer-motion, AlbumPage(), Detail(), noop(), Preface(), ArrivalPostcard(), BigCelebration() (+28 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "world/page.tsx"
Cohesion: 0.16
Nodes (21): Hub(), HubCard(), BossNode(), ChapterBanner(), ChestArt(), ChestNode(), open(), Hero() (+13 more)

### Community 27 - "sync.ts"
Cohesion: 0.18
Nodes (17): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Sync(), onAfterSave(), appStateSchema, getClient(), listeners, push() (+9 more)

### Community 29 - "PathScenery.tsx"
Cohesion: 0.07
Nodes (40): rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind, BASE (+32 more)

### Community 30 - "answer.ts"
Cohesion: 0.18
Nodes (16): submitFree(), feedbackFx(), submit(), submit(), submit(), submit(), start(), checkAnswer() (+8 more)

### Community 31 - "event/page.tsx"
Cohesion: 0.13
Nodes (34): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+26 more)

### Community 32 - "sfx"
Cohesion: 0.36
Nodes (7): choose(), Match(), cell(), tryPair(), ac(), sfx(), tone()

### Community 33 - "vocabulary/page.tsx"
Cohesion: 0.10
Nodes (29): feed(), GROWTH, STATUS, StatusFilter, MasteryPlant(), PLANT_ORDER, CEFR_LEVELS, TOPIC_LABELS (+21 more)

### Community 34 - "LinkButton"
Cohesion: 0.12
Nodes (30): next, Boss(), BossResultView(), Lesson(), LessonPage(), Practice(), PracticePage(), Discover() (+22 more)

### Community 35 - "steps.tsx"
Cohesion: 0.12
Nodes (17): play(), useDialoguePlayer(), start(), englishVoices(), onVoicesChanged(), pickVoices(), PREFERRED, RecognitionLike (+9 more)

### Community 36 - "framer-motion"
Cohesion: 0.10
Nodes (39): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+31 more)

### Community 37 - "gamification.ts"
Cohesion: 0.07
Nodes (39): CARD_IN, CollectionPageRoute(), ShopProps, SLOT_ICONS, SLOTS, Source, sourceOf(), Tab (+31 more)

### Community 38 - "primitives.tsx"
Cohesion: 0.10
Nodes (34): Basket(), GardenPage(), pull(), Chip(), VocabularyPage(), Hub(), seen(), ThemeSheet() (+26 more)

### Community 39 - "profile/page.tsx"
Cohesion: 0.22
Nodes (18): buy(), Install(), NameField(), ProfilePage(), Settings(), set(), Stamps(), Stats() (+10 more)

### Community 40 - "GuidePortrait.tsx"
Cohesion: 0.18
Nodes (16): BackHair(), Clothes(), Collar(), FrontHair(), GuidePortrait(), Hair, HAIRS, Hat() (+8 more)

### Community 41 - "react"
Cohesion: 0.31
Nodes (13): Corrections : défilement, dialogues, personnages, boutons, react, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ParallaxMedia(), ScrollCard() (+5 more)

### Community 42 - "hooks.ts"
Cohesion: 0.32
Nodes (7): noopSubscribe(), now, subs, subscribeNow(), subscribeOnline(), useNow(), useOnline()

### Community 43 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 44 - "RunPlayer.tsx"
Cohesion: 0.18
Nodes (28): AudioButton(), SpeakInline(), useSpeechOptions(), useTts(), setQuietFeedback(), defaultSkill(), describeExercise(), Explain() (+20 more)

### Community 45 - "scenario/page.tsx"
Cohesion: 0.31
Nodes (9): Bubble(), Said, ScenarioPage(), ScenarioView(), dictate(), ScenarioReply, Recognition(), recognize() (+1 more)

### Community 46 - "writing.ts"
Cohesion: 0.15
Nodes (13): analyze(), submit(), Scenario, SCENARIO_BY_ID, SCENARIOS, ScenarioTurn, Cefr, analyzeWriting() (+5 more)

### Community 47 - "souvenirImage.ts"
Cohesion: 0.31
Nodes (10): go(), souvenirDate(), css(), fit(), inlineStyles(), PHOTO, roundRect(), shareOrSave() (+2 more)

### Community 50 - "cx"
Cohesion: 0.14
Nodes (32): CollectionPage(), Reveal(), Shop(), action(), SKY, SLOTS, StableArt(), StablePage() (+24 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `GroomHorse.tsx`, `professor/page.tsx`, `app/page.tsx`, `store.ts`, `TravelMap.tsx`, `Companion.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `actions.ts`, `Companion`, `world/page.tsx`, `sync.ts`, `PathScenery.tsx`, `event/page.tsx`, `vocabulary/page.tsx`, `LinkButton`, `framer-motion`, `gamification.ts`, `primitives.tsx`, `profile/page.tsx`, `GuidePortrait.tsx`, `hooks.ts`, `evening.ts`, `RunPlayer.tsx`, `scenario/page.tsx`, `cx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `next` connect `LinkButton` to `professor/page.tsx`, `app/page.tsx`, `professor/route.ts`, `package.json`, `AppShell.tsx`, `groom/page.tsx`, `dependencies`, `actions.ts`, `world/page.tsx`, `PathScenery.tsx`, `event/page.tsx`, `vocabulary/page.tsx`, `framer-motion`, `gamification.ts`, `primitives.tsx`, `react`, `RunPlayer.tsx`, `scenario/page.tsx`, `next.config.ts`, `health/route.ts`, `offline/page.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `TravelMap.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07899159663865546 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `world/page.tsx` to `vocabulary/page.tsx`, `LinkButton`, `app/page.tsx`, `professor/page.tsx`, `gamification.ts`, `primitives.tsx`, `profile/page.tsx`, `TravelMap.tsx`, `react`, `RunPlayer.tsx`, `scenario/page.tsx`, `AppShell.tsx`, `groom/page.tsx`, `cx`, `actions.ts`, `Companion`, `sync.ts`, `event/page.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Companion.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08547008547008547 - nodes in this community are weakly interconnected._