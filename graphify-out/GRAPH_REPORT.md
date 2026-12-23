# Graph Report - english-odyssey  (2026-12-23)

## Corpus Check
- 151 files · ~341,598 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 1213 nodes · 4514 edges · 49 communities (44 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a3ff0d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- world/page.tsx
- engine.test.ts
- update
- PathScenery.tsx
- profile/page.tsx
- unlock/route.ts
- app/page.tsx
- Companion.tsx
- exercises.tsx
- schema.ts
- package.json
- compilerOptions
- LookEditor.tsx
- WorldScene
- AppShell.tsx
- sync.ts
- helpers.ts
- dependencies
- The English Odyssey
- scripts
- vitest
- BigCelebration.tsx
- generate-icons.mjs
- AGENTS.md
- sw.js
- runs.ts
- postcss.config.mjs
- RunPlayer.tsx
- useMat
- speech.ts
- event/page.tsx
- gamification.ts
- types.ts
- Icon
- useAppState
- RecognitionLike
- album/page.tsx
- scenario/page.tsx
- actions.ts
- Button
- framer-motion
- adventure/page.tsx
- session/page.tsx
- profile/page.tsx
- eslint
- todayKey
- answer.ts
- srs.ts
- ShopProps

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 95 edges
2. `cx()` - 87 edges
3. `useAppState()` - 83 edges
4. `Button()` - 67 edges
5. `Companion()` - 65 edges
6. `react` - 58 edges
7. `Card()` - 50 edges
8. `update()` - 44 edges
9. `LinkButton()` - 39 edges
10. `HomePage()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `SkyWash()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Bloom()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `Grade()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Lumière des paysages (`src/components/SceneLight.tsx`)` --references--> `CastShadow()`  [INFERRED]
  DESIGN.md → src/components/SceneLight.tsx
- `Come Back — le compagnon` --references--> `NativeOutfit()`  [INFERRED]
  docs/compagnon/README.md → src/components/Companion.tsx

## Import Cycles
- None detected.

## Communities (49 total, 5 thin omitted)

### Community 0 - "world/page.tsx"
Cohesion: 0.18
Nodes (22): BossNode(), ChapterBanner(), ChestArt(), ChestNode(), Hero(), LessonPopover(), NodeKind, PathNode() (+14 more)

### Community 1 - "engine.test.ts"
Cohesion: 0.18
Nodes (22): levelInfo(), xpForLevel(), daysBetween(), isGraded(), runScore(), masteryOf(), newCard(), addXp() (+14 more)

### Community 2 - "update"
Cohesion: 0.14
Nodes (33): AiChat(), send(), Grammar(), ProfessorPage(), PROMPTS, Scenarios(), Tab, TABS (+25 more)

### Community 3 - "PathScenery.tsx"
Cohesion: 0.08
Nodes (30): rnd(), Stars(), TINT, weatherFor(), WeatherKind, BASE, DECOR, FALLBACK (+22 more)

### Community 4 - "profile/page.tsx"
Cohesion: 0.13
Nodes (30): Data(), exportJson(), importJson(), clearPending(), getBackup(), getDb(), listBackups(), loadState() (+22 more)

### Community 5 - "unlock/route.ts"
Cohesion: 0.10
Nodes (36): zod@^4.6.7, zod, body, dynamic, GET(), msg, POST(), body (+28 more)

### Community 6 - "app/page.tsx"
Cohesion: 0.17
Nodes (23): greeting(), HomePage(), STOP_ICON, STOP_LABEL, SkyTint(), Weather(), EASE, HeroTitle() (+15 more)

### Community 7 - "Companion.tsx"
Cohesion: 0.10
Nodes (25): ACCESSORY_AT, Body(), Coat, Companion(), Ears(), Face(), FaceMark(), Forelock() (+17 more)

### Community 8 - "exercises.tsx"
Cohesion: 0.15
Nodes (27): open(), PetCompanion(), tap(), AudioButton(), play(), ActionBar(), ExerciseView(), feedbackFx() (+19 more)

### Community 9 - "schema.ts"
Cohesion: 0.08
Nodes (69): buildText(), dict(), DistributiveOmit, Extra, fill(), fix(), lesson(), LessonDraft (+61 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, fake-indexeddb@^6.2.9, postcss@^8.5.35, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+13 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "LookEditor.tsx"
Cohesion: 0.14
Nodes (18): LookCtx, Choice(), Group(), LookEditor(), set(), CoatId, COATS, darken() (+10 more)

### Community 13 - "WorldScene"
Cohesion: 0.08
Nodes (73): Lumière des paysages (`src/components/SceneLight.tsx`), LessonBackdrop(), Air(), BACKLIGHT, Bloom(), CastShadow(), Glitter(), Grade() (+65 more)

### Community 14 - "AppShell.tsx"
Cohesion: 0.05
Nodes (56): metadata, RootLayout(), viewport, AppShell(), BottomNav(), Celebrations(), dismiss(), IMMERSIVE (+48 more)

### Community 15 - "sync.ts"
Cohesion: 0.19
Nodes (16): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, Sync(), onAfterSave(), getClient(), listeners, push(), signIn() (+8 more)

### Community 16 - "helpers.ts"
Cohesion: 0.26
Nodes (6): collectErrors(), onboard(), unlock(), walkRun(), @playwright/test@^1.63.0, @playwright/test

### Community 17 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/fraunces@^5.3.1, @fontsource-variable/nunito@^5.3.1, @fontsource-variable/plus-jakarta-sans@^5.3.1, framer-motion@^15.0.2, idb@^8.0.4, next@^16.5.1, react@^19.3.1 (+6 more)

### Community 18 - "The English Odyssey"
Cohesion: 0.07
Nodes (26): Album souvenir (`/album`), Anglais de l'écurie (`/yard`), Carte du voyage (`src/components/TravelMap.tsx`), Couleurs, Formes et profondeur, Le moment fort (un seul par écran), Mise en page (iPhone, 390 px), Performance et accessibilité des scènes (+18 more)

### Community 19 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, check, dev, icons, lint, start, test (+2 more)

### Community 21 - "BigCelebration.tsx"
Cohesion: 0.31
Nodes (9): BigCelebration(), Celebration, Evolution(), Hero(), Pedestal(), StreakHero(), TONE, COLORS (+1 more)

### Community 22 - "generate-icons.mjs"
Cohesion: 0.33
Nodes (3): sharp@^0.35.6, sharp, out

### Community 23 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): graphify, graphify, Next.js upgrade reminders, This is NOT the Next.js you know

### Community 25 - "runs.ts"
Cohesion: 0.07
Nodes (54): wordIdsForWorld(), Scenario, Cefr, Exercise, POS, Pos, Topic, TOPICS (+46 more)

### Community 27 - "RunPlayer.tsx"
Cohesion: 0.17
Nodes (24): setQuietFeedback(), defaultSkill(), describeExercise(), Explain(), FeedbackBar(), pickPraise(), PRAISE, REVIEW_KINDS (+16 more)

### Community 28 - "useMat"
Cohesion: 0.28
Nodes (14): Come Back — le compagnon, Accessory(), Backpack(), Buttons(), Garment(), Hat(), Held(), ItemShape() (+6 more)

### Community 29 - "speech.ts"
Cohesion: 0.19
Nodes (18): Settings(), set(), useDialoguePlayer(), useSpeechOptions(), useTts(), englishVoices(), onVoicesChanged(), pickVoices() (+10 more)

### Community 30 - "event/page.tsx"
Cohesion: 0.18
Nodes (28): Challenge(), EventPage(), EventPageRoute(), Preface(), countdown(), EventBanner(), EventSparkles(), Draft (+20 more)

### Community 31 - "gamification.ts"
Cohesion: 0.10
Nodes (36): CARD_IN, CollectionPage(), buy(), CollectionPageRoute(), Reveal(), Shop(), action(), SLOT_ICONS (+28 more)

### Community 32 - "types.ts"
Cohesion: 0.17
Nodes (11): SKILLS, appStateSchema, BossResult, bossResultSchema, chatMessageSchema, counter, DayStats, dayStatsSchema (+3 more)

### Community 33 - "Icon"
Cohesion: 0.14
Nodes (32): Chip(), GROWTH, STATUS, StatusFilter, VocabularyPage(), Hub(), seen(), ThemeSheet() (+24 more)

### Community 34 - "useAppState"
Cohesion: 0.11
Nodes (39): nextConfig, securityHeaders, next, react, dynamic, Boss(), BossPage(), BossResultView() (+31 more)

### Community 36 - "album/page.tsx"
Cohesion: 0.21
Nodes (18): AlbumPage(), Detail(), go(), noop(), STOPS, SouvenirCard, souvenirDate(), SouvenirInfo (+10 more)

### Community 37 - "scenario/page.tsx"
Cohesion: 0.15
Nodes (15): Bubble(), Said, ScenarioPage(), ScenarioView(), choose(), dictate(), GuidePortrait(), HAIR (+7 more)

### Community 38 - "actions.ts"
Cohesion: 0.16
Nodes (18): Skill, BOSS_EARLY_PASS, BOSS_PASS, BOSS_SKILL_MIN, LESSON_PASS, Recommendation, recommendations(), skillAccuracy() (+10 more)

### Community 39 - "Button"
Cohesion: 0.17
Nodes (14): UnlockPage(), Outcome, Mode, NonePanel(), RecordPanel(), start(), SpeakStep(), SttPanel() (+6 more)

### Community 40 - "framer-motion"
Cohesion: 0.22
Nodes (21): Ferry(), FerryVoyage(), Glitter(), SUN, Wake(), PlaneVoyage(), SUN, SUN (+13 more)

### Community 41 - "adventure/page.tsx"
Cohesion: 0.17
Nodes (20): framer-motion, AdventurePage(), CountryBlock(), JourneyStrip(), Leg(), SKY, SLOTS, StableArt() (+12 more)

### Community 42 - "session/page.tsx"
Cohesion: 0.19
Nodes (11): META, Mini(), SessionPage(), finish(), currentWorld(), nextLesson(), worldStarted(), markSessionBlock() (+3 more)

### Community 43 - "profile/page.tsx"
Cohesion: 0.31
Nodes (12): Install(), NameField(), ProfilePage(), Stamps(), Stats(), SectionTitle(), Stat(), Toggle() (+4 more)

### Community 44 - "eslint"
Cohesion: 0.40
Nodes (4): eslint@^9.39.5, eslint-config-next@^16.5.1, eslint, eslint-config-next

### Community 45 - "todayKey"
Cohesion: 0.35
Nodes (10): METRIC_ICON, METRIC_TONE, QuestList(), QuestRow(), questKey(), questProgress(), weekDayKeys(), todayKey() (+2 more)

### Community 46 - "answer.ts"
Cohesion: 0.27
Nodes (9): submitFree(), CheckResult, CONTRACTIONS, diffWords(), levenshtein(), normalize(), SPELLING_VARIANTS, tolerance() (+1 more)

### Community 47 - "srs.ts"
Cohesion: 0.31
Nodes (8): dueCards(), forecast(), isDifficult(), isDue(), MASTERY_LABELS, qualityFor(), review(), SrsCard

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useAppState` to `world/page.tsx`, `update`, `PathScenery.tsx`, `profile/page.tsx`, `app/page.tsx`, `Companion.tsx`, `exercises.tsx`, `package.json`, `WorldScene`, `AppShell.tsx`, `sync.ts`, `dependencies`, `BigCelebration.tsx`, `RunPlayer.tsx`, `speech.ts`, `event/page.tsx`, `gamification.ts`, `Icon`, `album/page.tsx`, `scenario/page.tsx`, `Button`, `framer-motion`, `adventure/page.tsx`, `profile/page.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useAppState()` (e.g. with `getServerSnapshot()` and `getState()`) actually correct?**
  _`useAppState()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.14114114114114115 - nodes in this community are weakly interconnected._
- **Why does `next` connect `useAppState` to `world/page.tsx`, `Icon`, `update`, `unlock/route.ts`, `app/page.tsx`, `scenario/page.tsx`, `framer-motion`, `adventure/page.tsx`, `package.json`, `session/page.tsx`, `AppShell.tsx`, `dependencies`, `RunPlayer.tsx`, `event/page.tsx`, `gamification.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `PathScenery.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08253968253968254 - nodes in this community are weakly interconnected._
- **Why does `Lumière des paysages (`src/components/SceneLight.tsx`)` connect `WorldScene` to `The English Odyssey`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `profile/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13306451612903225 - nodes in this community are weakly interconnected._