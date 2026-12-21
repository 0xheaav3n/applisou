# Graph Report - english-odyssey  (2026-12-21)

## Corpus Check
- 137 files · ~326,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1106 nodes · 4053 edges · 35 communities (30 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e520e4fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- actions.ts
- useAppState
- update
- PathScenery.tsx
- profile/page.tsx
- unlock/route.ts
- cx
- Companion.tsx
- runs.ts
- schema.ts
- package.json
- compilerOptions
- profile/page.tsx
- WorldScene
- AppShell.tsx
- todayKey
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- vitest
- session/page.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- vocabulary/page.tsx
- postcss.config.mjs
- RunPlayer.tsx
- gamification.ts
- speech.ts
- professor/route.ts
- event/page.tsx
- SpeakStep.tsx
- ShopProps
- RecognitionLike

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `cx()` - 87 edges
3. `useAppState()` - 75 edges
4. `Button()` - 65 edges
5. `Companion()` - 58 edges
6. `react` - 50 edges
7. `Card()` - 48 edges
8. `update()` - 44 edges
9. `HomePage()` - 39 edges
10. `World()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Come Back — le compagnon` --references--> `OutfitBack()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx
- `Settings()` --indirect_call--> `ttsSupported()`  [INFERRED]
  src/app/profile/page.tsx → src/lib/audio/speech.ts
- `Achievement` --references--> `AppState`  [EXTRACTED]
  src/lib/engine/gamification.ts → src/lib/state/types.ts
- `Boss()` --calls--> `sttSupported()`  [EXTRACTED]
  src/app/boss/page.tsx → src/lib/audio/speech.ts

## Import Cycles
- None detected.

## Communities (35 total, 5 thin omitted)

### Community 0 - "actions.ts"
Cohesion: 0.11
Nodes (42): finish(), LESSON_BY_ID, LESSONS, WORLD_BY_ID, worldLessons(), WORLDS, Skill, xpForLevel() (+34 more)

### Community 1 - "useAppState"
Cohesion: 0.10
Nodes (40): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), Preface() (+32 more)

### Community 2 - "update"
Cohesion: 0.13
Nodes (35): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+27 more)

### Community 3 - "PathScenery.tsx"
Cohesion: 0.05
Nodes (58): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), open(), Hero(), LessonPopover(), NodeKind (+50 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.07
Nodes (54): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Data(), exportJson(), importJson(), SKILLS, clearPending(), getBackup() (+46 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.17
Nodes (21): body, dynamic, GET(), POST(), ACCESS_COOKIE, ACCESS_MAX_AGE, AccessMode, accessMode() (+13 more)

### Community 6 - "cx"
Cohesion: 0.06
Nodes (82): framer-motion, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), BossResultView(), CollectionPage(), Reveal() (+74 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.06
Nodes (53): Come Back — le compagnon, Accessory(), ACCESSORY_AT, Backpack(), Body(), Buttons(), Coat, Ears() (+45 more)

### Community 8 - "runs.ts"
Cohesion: 0.06
Nodes (70): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), submitFree(), GuidePortrait() (+62 more)

### Community 9 - "schema.ts"
Cohesion: 0.05
Nodes (85): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+77 more)

### Community 10 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, @playwright/test@^1.63.0, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+18 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "profile/page.tsx"
Cohesion: 0.22
Nodes (18): Install(), NameField(), ProfilePage(), Settings(), Stamps(), Stats(), Sync(), ListRow() (+10 more)

### Community 13 - "WorldScene"
Cohesion: 0.17
Nodes (30): LessonBackdrop(), Belfast(), Birds(), Brittany(), California(), Cloud(), Cork(), Cornwall() (+22 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.06
Nodes (50): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+42 more)

### Community 15 - "todayKey"
Cohesion: 0.23
Nodes (15): METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), IconName, dailyQuests(), QuestDef, questKey() (+7 more)

### Community 16 - "helpers.ts"
Cohesion: 0.29
Nodes (5): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+8 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.10
Nodes (19): Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Principes, The English Odyssey — système de design, Typographie, 1. Lancer l'application en local (+11 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 21 - "session/page.tsx"
Cohesion: 0.15
Nodes (14): META, Mini(), SessionPage(), currentWorld(), nextLesson(), noopSubscribe(), now, subs (+6 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "vocabulary/page.tsx"
Cohesion: 0.16
Nodes (21): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), MasteryPlant(), PLANT_ORDER, CEFR_LEVELS (+13 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (21): Outcome, setQuietFeedback(), defaultSkill(), describeExercise(), Explain(), PRAISE, REVIEW_KINDS, reviewKindOf() (+13 more)

### Community 28 - "gamification.ts"
Cohesion: 0.09
Nodes (31): CARD_IN, buy(), CollectionPageRoute(), SLOT_ICONS, SLOTS, Source, sourceOf(), Tab (+23 more)

### Community 29 - "speech.ts"
Cohesion: 0.20
Nodes (21): AudioButton(), play(), SpeakInline(), useDialoguePlayer(), useSpeechOptions(), useTts(), TextView(), WordCard() (+13 more)

### Community 30 - "professor/route.ts"
Cohesion: 0.24
Nodes (13): body, dynamic, GET(), msg, POST(), aiConfig(), aiDailyLimit(), ChatMsg (+5 more)

### Community 31 - "event/page.tsx"
Cohesion: 0.18
Nodes (27): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+19 more)

### Community 32 - "SpeakStep.tsx"
Cohesion: 0.21
Nodes (15): action(), UnlockPage(), ActionBar(), Mode, NonePanel(), RecordPanel(), start(), SpeakStep() (+7 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `useAppState` to `update`, `PathScenery.tsx`, `unlock/route.ts`, `cx`, `runs.ts`, `package.json`, `AppShell.tsx`, `dependencies`, `session/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `professor/route.ts`, `event/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1101010101010101 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useAppState` to `SpeakStep.tsx`, `update`, `PathScenery.tsx`, `profile/page.tsx`, `cx`, `Companion.tsx`, `runs.ts`, `package.json`, `profile/page.tsx`, `WorldScene`, `AppShell.tsx`, `dependencies`, `session/page.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `speech.ts`, `event/page.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `useAppState` be split into smaller, more focused modules?**
  _Cohesion score 0.10461718293395675 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `SpeakStep.tsx`, `useAppState`, `update`, `PathScenery.tsx`, `Companion.tsx`, `runs.ts`, `profile/page.tsx`, `AppShell.tsx`, `todayKey`, `session/page.tsx`, `vocabulary/page.tsx`, `RunPlayer.tsx`, `gamification.ts`, `speech.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.13090418353576247 - nodes in this community are weakly interconnected._