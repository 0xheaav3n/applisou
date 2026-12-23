# Graph Report - english-odyssey  (2026-12-23)

## Corpus Check
- 163 files · ~353,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1243 nodes · 4783 edges · 44 communities (39 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 44 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `369bf0ad`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- world/page.tsx
- actions.ts
- update
- app/page.tsx
- profile/page.tsx
- unlock/route.ts
- TravelMap.tsx
- Companion.tsx
- exercises.tsx
- schema.ts
- package.json
- compilerOptions
- LookEditor.tsx
- WorldScene.tsx
- AppShell.tsx
- sync.ts
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- ambient.ts
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- runs.ts
- postcss.config.mjs
- RunPlayer.tsx
- stable/page.tsx
- speech.ts
- evening.ts
- gamification.ts
- CoinFlight.tsx
- Icon
- useAppState
- RecognitionLike
- album/page.tsx
- Button
- framer-motion
- adventure/page.tsx
- profile/page.tsx
- eslint
- todayKey
- ShopProps

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 95 edges
2. `cx()` - 87 edges
3. `useAppState()` - 83 edges
4. `Button()` - 67 edges
5. `Companion()` - 65 edges
6. `react` - 60 edges
7. `Card()` - 50 edges
8. `update()` - 44 edges
9. `LinkButton()` - 39 edges
10. `HomePage()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Paysages des étapes (`src/components/scenes/`)` --references--> `Far()`  [INFERRED]
  DESIGN.md → src/components/scenes/kit.tsx
- `Paysages des étapes (`src/components/scenes/`)` --references--> `L()`  [INFERRED]
  DESIGN.md → src/components/scenes/kit.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx

## Import Cycles
- None detected.

## Communities (44 total, 5 thin omitted)

### Community 0 - "world/page.tsx"
Cohesion: 0.16
Nodes (24): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), NodeKind, Tone, TONES (+16 more)

### Community 1 - "actions.ts"
Cohesion: 0.06
Nodes (65): exportJson(), META, Mini(), SessionPage(), finish(), QuestList(), defaultSkill(), reviewKindOf() (+57 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (32): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+24 more)

### Community 3 - "app/page.tsx"
Cohesion: 0.05
Nodes (59): greeting(), HomePage(), STOP_ICON, STOP_LABEL, rnd(), SkyTint(), Stars(), TINT (+51 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.15
Nodes (28): Data(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState(), readLs() (+20 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.11
Nodes (34): body, dynamic, GET(), msg, POST(), body, dynamic, GET() (+26 more)

### Community 6 - "TravelMap.tsx"
Cohesion: 0.13
Nodes (20): Palette, PALETTES, blob(), GB, GLINTS, HOPS, IE, leg() (+12 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.11
Nodes (34): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, FaceMark() (+26 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.08
Nodes (39): choose(), submitFree(), tap(), feedbackFx(), Fill(), submit(), fillBlank(), FreeText() (+31 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (68): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+60 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+14 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 13 - "WorldScene.tsx"
Cohesion: 0.13
Nodes (69): Lumière des paysages (`src/components/SceneLight.tsx`), Paysages des étapes (`src/components/scenes/`), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+61 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.13
Nodes (25): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+17 more)

### Community 15 - "sync.ts"
Cohesion: 0.20
Nodes (14): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, onAfterSave(), appStateSchema, getClient(), listeners, push(), signIn() (+6 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+8 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.07
Nodes (26): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Performance et accessibilité des scènes (+18 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 20 - "ambient.ts"
Cohesion: 0.16
Nodes (19): ac(), Bed, BLUES, chirp(), cricket(), cue(), DORIAN, gull() (+11 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.20
Nodes (14): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+6 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "runs.ts"
Cohesion: 0.06
Nodes (67): vitest, Said, HAIR, SKIN, Draft, LESSONS, wordIdsForWorld(), Scenario (+59 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (26): Preface(), Shop(), action(), UnlockPage(), LessonPopover(), PathNode(), ExerciseView(), Stars() (+18 more)

### Community 28 - "stable/page.tsx"
Cohesion: 0.39
Nodes (8): SKY, SLOTS, StableArt(), StablePage(), Kicker(), ProgressBar(), itemAvailability(), levelInfo()

### Community 29 - "speech.ts"
Cohesion: 0.17
Nodes (22): Settings(), set(), AudioButton(), play(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView() (+14 more)

### Community 30 - "evening.ts"
Cohesion: 0.53
Nodes (4): read(), subscribe(), useEveningPref(), useEveningTheme()

### Community 31 - "gamification.ts"
Cohesion: 0.08
Nodes (35): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), SLOT_ICONS, SLOTS, Source (+27 more)

### Community 33 - "Icon"
Cohesion: 0.19
Nodes (22): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), Hub(), seen(), ThemeSheet() (+14 more)

### Community 34 - "useAppState"
Cohesion: 0.06
Nodes (74): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+66 more)

### Community 36 - "album/page.tsx"
Cohesion: 0.21
Nodes (18): AlbumPage(), Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo (+10 more)

### Community 39 - "Button"
Cohesion: 0.15
Nodes (20): Bubble(), ScenarioPage(), ScenarioView(), dictate(), GuidePortrait(), ActionBar(), Outcome, Mode (+12 more)

### Community 40 - "framer-motion"
Cohesion: 0.20
Nodes (22): framer-motion, Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN (+14 more)

### Community 41 - "adventure/page.tsx"
Cohesion: 0.23
Nodes (12): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), ArrivalPostcard(), Postcard(), ParallaxMedia(), ScrollCard() (+4 more)

### Community 43 - "profile/page.tsx"
Cohesion: 0.29
Nodes (14): Install(), NameField(), ProfilePage(), Stamps(), Stats(), Sync(), SectionTitle(), Stat() (+6 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "todayKey"
Cohesion: 0.27
Nodes (9): open(), METRIC_ICON, METRIC_TONE, QuestRow(), IconName, PATHS, questKey(), flyCoins() (+1 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `world/page.tsx`, `update`, `app/page.tsx`, `profile/page.tsx`, `TravelMap.tsx`, `Companion.tsx`, `exercises.tsx`, `package.json`, `WorldScene.tsx`, `AppShell.tsx`, `sync.ts`, `dependencies`, `BigCelebration.tsx`, `RunPlayer.tsx`, `stable/page.tsx`, `speech.ts`, `evening.ts`, `gamification.ts`, `CoinFlight.tsx`, `Icon`, `album/page.tsx`, `Button`, `framer-motion`, `adventure/page.tsx`, `profile/page.tsx`, `todayKey`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05868544600938967 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `world/page.tsx`, `actions.ts`, `update`, `app/page.tsx`, `Icon`, `unlock/route.ts`, `Button`, `framer-motion`, `adventure/page.tsx`, `package.json`, `exercises.tsx`, `AppShell.tsx`, `dependencies`, `RunPlayer.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.13968253968253969 - nodes in this community are weakly interconnected._
- **Why does `The English Odyssey — système de design` connect `The English Odyssey` to `WorldScene.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05311871227364185 - nodes in this community are weakly interconnected._