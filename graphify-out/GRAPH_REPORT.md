# Graph Report - english-odyssey  (2026-12-20)

## Corpus Check
- 129 files · ~317,679 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1026 nodes · 3708 edges · 36 communities (32 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `050578bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- actions.ts
- update
- PathScenery.tsx
- profile/page.tsx
- unlock/route.ts
- app/page.tsx
- Companion.tsx
- runs.ts
- schema.ts
- package.json
- compilerOptions
- answer.ts
- WorldScene
- AppShell.tsx
- gamification.ts
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- vitest
- exercises.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- vocabulary/page.tsx
- postcss.config.mjs
- RunPlayer.tsx
- collection/page.tsx
- speech.ts
- primitives.tsx
- Companion
- SpeakStep.tsx
- professor/page.tsx
- eslint
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 85 edges
2. `cx()` - 85 edges
3. `useAppState()` - 72 edges
4. `Button()` - 56 edges
5. `react` - 48 edges
6. `Companion()` - 48 edges
7. `Card()` - 45 edges
8. `update()` - 38 edges
9. `HomePage()` - 37 edges
10. `World()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `ScenarioView()` --indirect_call--> `sttSupported()`  [INFERRED]
  src/app/professor/scenario/page.tsx → src/lib/audio/speech.ts
- `choose()` --calls--> `sfx()`  [EXTRACTED]
  src/app/professor/scenario/page.tsx → src/lib/audio/sfx.ts
- `Settings()` --indirect_call--> `ttsSupported()`  [INFERRED]
  src/app/profile/page.tsx → src/lib/audio/speech.ts

## Import Cycles
- None detected.

## Communities (36 total, 4 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.14
Nodes (41): AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), SKY, SLOTS, StableArt(), StablePage() (+33 more)

### Community 1 - "actions.ts"
Cohesion: 0.05
Nodes (89): nextConfig, securityHeaders, next, dynamic, Boss(), BossPage(), BossResultView(), Preface() (+81 more)

### Community 2 - "update"
Cohesion: 0.12
Nodes (28): AiChat(), send(), Writing(), set(), AiAnswer(), AiCorrectButton(), countWords(), WriteStep() (+20 more)

### Community 3 - "PathScenery.tsx"
Cohesion: 0.08
Nodes (36): Hero(), rnd(), SkyTint(), Stars(), TINT, Weather(), weatherFor(), WeatherKind (+28 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.06
Nodes (69): @supabase/supabase-js, Data(), importJson(), Install(), NameField(), ProfilePage(), Settings(), Stamps() (+61 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.11
Nodes (34): body, dynamic, GET(), msg, POST(), body, dynamic, GET() (+26 more)

### Community 6 - "app/page.tsx"
Cohesion: 0.14
Nodes (28): greeting(), HomePage(), STOP_ICON, STOP_LABEL, STOPS, EASE, HeroTitle(), HomeHero() (+20 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.09
Nodes (38): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+30 more)

### Community 8 - "runs.ts"
Cohesion: 0.11
Nodes (40): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), GuidePortrait(), HAIR, SKIN (+32 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (79): buildText(), dict(), DistributiveOmit, Draft, Extra, fill(), fix(), lesson() (+71 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "answer.ts"
Cohesion: 0.27
Nodes (9): submitFree(), CheckResult, CONTRACTIONS, diffWords(), levenshtein(), normalize(), SPELLING_VARIANTS, tolerance() (+1 more)

### Community 13 - "WorldScene"
Cohesion: 0.20
Nodes (28): Belfast(), Birds(), Brittany(), California(), Cloud(), Cork(), Cornwall(), DepthCtx (+20 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.12
Nodes (23): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+15 more)

### Community 15 - "gamification.ts"
Cohesion: 0.08
Nodes (33): ShopProps, exportJson(), open(), METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), Achievement (+25 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+9 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.10
Nodes (19): Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Principes, The English Odyssey — système de design, Typographie, 1. Lancer l'application en local (+11 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 21 - "exercises.tsx"
Cohesion: 0.17
Nodes (24): tap(), ActionBar(), ExerciseView(), expectedAnswer(), feedbackFx(), Fill(), submit(), fillBlank() (+16 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "vocabulary/page.tsx"
Cohesion: 0.13
Nodes (23): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, WordCard() (+15 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (24): setQuietFeedback(), defaultSkill(), describeExercise(), Explain(), pickPraise(), PRAISE, REVIEW_KINDS, reviewKindOf() (+16 more)

### Community 28 - "collection/page.tsx"
Cohesion: 0.13
Nodes (23): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+15 more)

### Community 29 - "speech.ts"
Cohesion: 0.21
Nodes (18): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), englishVoices(), pickVoices() (+10 more)

### Community 30 - "primitives.tsx"
Cohesion: 0.16
Nodes (15): react, UnlockPage(), BOX, Box(), COLORS, Confetti(), IconName, PATHS (+7 more)

### Community 31 - "Companion"
Cohesion: 0.17
Nodes (18): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, Companion() (+10 more)

### Community 32 - "SpeakStep.tsx"
Cohesion: 0.14
Nodes (15): dictate(), Outcome, Mode, NonePanel(), RecordPanel(), start(), SpeakStep(), SttPanel() (+7 more)

### Community 33 - "professor/page.tsx"
Cohesion: 0.19
Nodes (12): framer-motion, Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS, ArrivalPostcard() (+4 more)

### Community 34 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `actions.ts` to `Icon`, `professor/page.tsx`, `unlock/route.ts`, `app/page.tsx`, `runs.ts`, `package.json`, `AppShell.tsx`, `dependencies`, `RunPlayer.tsx`, `collection/page.tsx`, `primitives.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.14202898550724638 - nodes in this community are weakly interconnected._
- **Why does `react` connect `primitives.tsx` to `Icon`, `actions.ts`, `update`, `PathScenery.tsx`, `profile/page.tsx`, `app/page.tsx`, `Companion.tsx`, `runs.ts`, `package.json`, `WorldScene`, `AppShell.tsx`, `dependencies`, `exercises.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `collection/page.tsx`, `speech.ts`, `SpeakStep.tsx`, `professor/page.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05202135774218154 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `professor/page.tsx` to `Icon`, `actions.ts`, `profile/page.tsx`, `app/page.tsx`, `Companion.tsx`, `package.json`, `AppShell.tsx`, `dependencies`, `exercises.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `collection/page.tsx`, `primitives.tsx`, `Companion`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.12096774193548387 - nodes in this community are weakly interconnected._