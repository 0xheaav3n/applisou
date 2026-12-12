# Graph Report - english-odyssey  (2026-12-12)

## Corpus Check
- 103 files · ~208,637 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 832 nodes · 3013 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- content/index.ts
- store.ts
- RunPlayer.tsx
- compagnon/README.md
- profile/page.tsx
- unlock/route.ts
- vocab/index.ts
- gamification.ts
- actions.ts
- schema.ts
- package.json
- compilerOptions
- answer.ts
- WorldScene
- AppShell.tsx
- curriculum.test.ts
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- vitest
- generate-icons.mjs
- AGENTS.md
- sw.js
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `cx()` - 70 edges
2. `Icon()` - 68 edges
3. `useAppState()` - 66 edges
4. `Button()` - 52 edges
5. `Card()` - 44 edges
6. `Companion()` - 37 edges
7. `update()` - 35 edges
8. `react` - 35 edges
9. `LinkButton()` - 28 edges
10. `World()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Achievement` --references--> `AppState`  [EXTRACTED]
  src/lib/engine/gamification.ts → src/lib/state/types.ts
- `set()` --calls--> `update()`  [EXTRACTED]
  src/app/profile/page.tsx → src/lib/state/store.ts
- `ScenarioView()` --indirect_call--> `sttSupported()`  [INFERRED]
  src/app/professor/scenario/page.tsx → src/lib/audio/speech.ts
- `useTts()` --indirect_call--> `ttsSupported()`  [INFERRED]
  src/components/run/audio.tsx → src/lib/audio/speech.ts
- `lesson()` --indirect_call--> `slugify()`  [INFERRED]
  src/content/builders.ts → src/content/vocab/index.ts

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "content/index.ts"
Cohesion: 0.26
Nodes (24): buildText(), dict(), fill(), fix(), lesson(), mc(), order(), q() (+16 more)

### Community 1 - "store.ts"
Cohesion: 0.06
Nodes (68): nextConfig, securityHeaders, next, react, dynamic, Lesson(), LessonPage(), metadata (+60 more)

### Community 2 - "RunPlayer.tsx"
Cohesion: 0.06
Nodes (116): Hub(), HubCard(), AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios() (+108 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.06
Nodes (50): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, dictate(), Install(), ProfilePage(), Settings(), set(), Stats() (+42 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "vocab/index.ts"
Cohesion: 0.17
Nodes (10): POS, Pos, Topic, VocabEntry, A2, B1, B2, C1 (+2 more)

### Community 7 - "gamification.ts"
Cohesion: 0.05
Nodes (100): framer-motion, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), Boss(), BossPage(), BossResultView() (+92 more)

### Community 8 - "actions.ts"
Cohesion: 0.07
Nodes (78): Match(), cell(), tryPair(), defaultSkill(), reviewKindOf(), advance(), answer(), EXERCISE_BY_ID (+70 more)

### Community 9 - "schema.ts"
Cohesion: 0.06
Nodes (41): DistributiveOmit, Draft, Extra, LessonDraft, TextDraft, base, Boss, bossSchema (+33 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (25): devDependencies, eslint@^9.39.5, eslint-config-next@^16.5.1, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12 (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "answer.ts"
Cohesion: 0.19
Nodes (15): feedbackFx(), submit(), fillBlank(), submit(), submit(), submit(), checkAnswer(), CheckResult (+7 more)

### Community 13 - "WorldScene"
Cohesion: 0.31
Nodes (19): Belfast(), Birds(), California(), Cloud(), Cornwall(), Gilford(), Grain(), Ireland() (+11 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.11
Nodes (24): metadata, RootLayout(), viewport, AppShell(), BottomNav(), IMMERSIVE, NAV, Onboarding() (+16 more)

### Community 15 - "curriculum.test.ts"
Cohesion: 0.16
Nodes (12): Said, COUNTRIES, LESSONS, Scenario, SCENARIO_BY_ID, ScenarioReply, SCENARIOS, ScenarioTurn (+4 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1, react-dom@^19.3.1 (+4 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.10
Nodes (19): Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Principes, The English Odyssey — système de design, Typographie, 1. Lancer l'application en local (+11 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `store.ts` to `RunPlayer.tsx`, `unlock/route.ts`, `gamification.ts`, `package.json`, `AppShell.tsx`, `dependencies`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05586741512964448 - nodes in this community are weakly interconnected._
- **Why does `react` connect `store.ts` to `RunPlayer.tsx`, `profile/page.tsx`, `gamification.ts`, `package.json`, `WorldScene`, `AppShell.tsx`, `dependencies`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `RunPlayer.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05974350954019393 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `unlock/route.ts` to `schema.ts`, `package.json`, `store.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `profile/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06187202538339503 - nodes in this community are weakly interconnected._