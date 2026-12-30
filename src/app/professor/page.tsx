"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LESSONS, TAG_LABELS, WORLDS } from "@/content";
import { LEVEL_NAMES, type Cefr } from "@/content/schema";
import { SCENARIOS } from "@/content/scenarios";
import { Companion } from "@/components/Companion";
import { GuidePortrait } from "@/components/GuidePortrait";
import { WorldScene } from "@/components/WorldScene";
import { ParallaxMedia, ScrollCard } from "@/components/ScrollFx";
import { GrammarCard } from "@/components/run/steps";
import { AiAnswer, AiCorrectButton, countWords, WritingFeedback } from "@/components/run/WriteStep";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, PageHeader, Pill, SectionTitle, Spinner, cx } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/Sheet";
import { currentWorld, isWorldUnlocked } from "@/lib/engine/progression";
import { analyzeWriting, type WritingReport } from "@/lib/engine/writing";
import { aiCallsToday, askAi, useAiStatus } from "@/lib/professor";
import { recordConversation, recordWriting } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";

type Tab = "scenarios" | "writing" | "grammar" | "ai";
const TABS: { id: Tab; label: string }[] = [
  { id: "scenarios", label: "Dialogues" },
  { id: "writing", label: "Écriture" },
  { id: "grammar", label: "Grammaire" },
  { id: "ai", label: "IA" },
];

export default function ProfessorPage() {
  const s = useAppState();
  const [tab, setTab] = useState<Tab>(() => {
    const t = typeof window === "undefined" ? null : (new URLSearchParams(window.location.search).get("tab") as Tab | null);
    return t && TABS.some((x) => x.id === t) ? t : "scenarios";
  });
  if (!s) return null;
  return (
    <div>
      <PageHeader title="Professeur" subtitle="Conversations, correction et grammaire" />
      <div className="scrollbar-none mx-5 flex gap-1 overflow-x-auto rounded-full border border-line/80 bg-paper p-1" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cx("h-10 flex-1 shrink-0 whitespace-nowrap rounded-full px-3 text-[13.5px] font-semibold transition-colors", tab === t.id ? "bg-forest text-paper" : "text-muted hover:text-ink")}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="px-5 pt-5">
        {tab === "scenarios" && <Scenarios />}
        {tab === "writing" && <Writing />}
        {tab === "grammar" && <Grammar />}
        {tab === "ai" && <AiChat />}
      </div>
    </div>
  );
}

function Scenarios() {
  const s = useAppState()!;
  const lvl = currentWorld(s).level;
  return (
    <>
      <Card className="flex items-center gap-3 bg-teal-soft/50 p-4">
        <Companion size={60} mood="happy" stage={1} equipped={s.inventory.equipped} className="shrink-0" float={false} />
        <p className="text-[13.5px] leading-snug text-ink/80">
          Des situations de la vie réelle. Choisis une réponse ou écris la tienne : chaque piège typique des francophones est expliqué. <span className="font-semibold text-ink">Dialogues scriptés, pas une IA.</span>
        </p>
      </Card>
      {!SCENARIOS.some((sc) => isWorldUnlocked(s, sc.world)) && (
        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-orange-soft/70 px-4 py-3 text-[13.5px] font-semibold leading-snug text-orange-ink">
          <Icon name="lock" size={16} className="mt-0.5 shrink-0" />
          Les dialogues s&apos;ouvrent au fil du voyage : le premier t&apos;attend à Gilford, une fois l&apos;examen de la Bretagne réussi.
        </p>
      )}
      {WORLDS.map((w) => {
        const list = SCENARIOS.filter((sc) => sc.world === w.id);
        if (!list.length) return null;
        const open = isWorldUnlocked(s, w.id);
        return (
          <ScrollCard key={w.id}>
          <section className="edge edge-line mt-5 overflow-hidden rounded-[var(--radius-card)] border-2 border-line/80 bg-paper">
            <div className="relative h-[84px] overflow-hidden">
              <ParallaxMedia className="absolute inset-0" amount={12}>
                <WorldScene lazy worldId={w.id} locked={!open} className="block h-full w-full" />
              </ParallaxMedia>
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(20,22,30,0.62)] via-[rgba(20,22,30,0.25)] to-transparent" />
              <p className="absolute bottom-2.5 left-4 right-4 text-paper">
                <span className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-paper/80">
                  {!open && <Icon name="lock" size={12} />}
                  Étape {w.index}
                  {!open && " · pas encore atteinte"}
                </span>
                <span className="block font-display text-[21px] font-bold leading-tight">{w.region}</span>
              </p>
            </div>
            <ul className="divide-y divide-line-soft">
              {list.map((sc) => {
                const [who, role] = sc.character.split(", ");
                if (!open)
                  return (
                    <li key={sc.id} className="flex min-h-[68px] items-center gap-3 px-4 py-2.5" aria-label={`${sc.titleFr} : se débloque à l'étape ${w.index}`}>
                      <GuidePortrait name={sc.character} accent={w.palette.accent} size={50} className="shrink-0 rounded-full opacity-45 grayscale" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-extrabold leading-snug text-muted">{sc.titleFr}</span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-muted">Se débloque à l&apos;étape {w.index}</span>
                      </span>
                      <Icon name="lock" size={18} className="shrink-0 text-faint" />
                    </li>
                  );
                return (
                  <li key={sc.id}>
                    <Link href={`/professor/scenario?id=${sc.id}`} className="flex min-h-[68px] items-center gap-3 px-4 py-2.5 transition-colors active:bg-cream-2/60">
                      <GuidePortrait name={sc.character} accent={w.palette.accent} size={50} className="shrink-0 rounded-full ring-2 ring-paper" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-extrabold leading-snug text-ink">{sc.titleFr}</span>
                        <span className="mt-0.5 block truncate text-[13px] leading-snug text-muted">
                          avec {who}
                          {role ? `, ${role}` : ""}
                        </span>
                      </span>
                      <Pill tone={sc.level === lvl ? "forest" : "neutral"}>{LEVEL_NAMES[sc.level]}</Pill>
                      <Icon name="right" size={18} className="shrink-0 text-faint" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          </ScrollCard>
        );
      })}
    </>
  );
}

const PROMPTS = [
  { level: "A2", en: "Write a postcard from Doolin: describe the village and your day.", fr: "Écris une carte postale depuis Doolin : décris le village et ta journée." },
  { level: "A2", en: "Invite a friend to the Galway market on Saturday and explain your plans.", fr: "Invite un(e) ami(e) au marché de Galway samedi et explique ton programme." },
  { level: "B1", en: "You're on the night train to London. Tell the story of your last days in Cornwall.", fr: "Tu es dans le train de nuit pour Londres. Raconte tes derniers jours en Cornouailles." },
  { level: "B1", en: "Describe a London park or market and what people do there.", fr: "Décris un parc ou un marché de Londres et ce que les gens y font." },
  { level: "B2", en: "Write an email to complain: your hotel in New Orleans was noisy all night.", fr: "Écris un e-mail de réclamation : ton hôtel à La Nouvelle-Orléans a été bruyant toute la nuit." },
  { level: "C1", en: "Should tourism to fragile places like Yosemite be limited? Argue your position.", fr: "Faut-il limiter le tourisme dans des lieux fragiles comme Yosemite ? Argumente." },
];

function Writing() {
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [text, setText] = useState("");
  const [report, setReport] = useState<WritingReport | null>(null);
  const counted = useRef<string>("");
  const s = useAppState()!;
  return (
    <>
      <p className="text-[14px] text-muted">Écris librement ou choisis un sujet. L&apos;analyse automatique repère les erreurs fréquentes des francophones.</p>
      <div className="scrollbar-none -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
        {PROMPTS.map((p) => (
          <button key={p.en} type="button" onClick={() => setPrompt(p)} className={cx("min-h-14 shrink-0 rounded-[var(--radius-control)] border px-3.5 py-2 text-left text-sm transition-colors", prompt === p ? "border-forest bg-[#f1f5ef]" : "border-line bg-paper")}>
            <span className={cx("text-[11px] font-bold", prompt === p ? "text-forest" : "text-muted")}>{LEVEL_NAMES[p.level as Cefr]}</span>
            <span className="block max-w-[14rem] truncate">{p.fr}</span>
          </button>
        ))}
      </div>
      <Card className="mt-4 border-l-4 border-l-orange/60 p-4">
        <p className="font-display text-[17px] font-semibold">{prompt.en}</p>
        <p className="text-sm text-muted">{prompt.fr}</p>
      </Card>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setReport(null);
        }}
        rows={9}
        spellCheck={false}
        placeholder="Write here…"
        aria-label="Ton texte"
        className="mt-3 w-full rounded-[var(--radius-card)] border-2 border-line/90 bg-paper p-4 text-[17px] leading-relaxed outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
      />
      <div className="mt-2 flex items-center justify-between">
        <span className="tabular text-[13px] font-medium text-muted">{countWords(text)} mots</span>
        <Button
          icon="check"
          disabled={countWords(text) < 3}
          onClick={() => {
            const r = analyzeWriting(text);
            setReport(r);
            if (countWords(text) >= 20 && counted.current !== text) {
              counted.current = text;
              update((st) => recordWriting(st, r.issues.length === 0 && r.score >= 90));
            }
          }}
        >
          Analyser
        </Button>
      </div>
      {report && <WritingFeedback report={report} />}
      {report && <AiCorrectButton text={text} prompt={prompt.en} level={currentWorld(s).level} />}
    </>
  );
}

function Grammar() {
  const s = useAppState()!;
  const [open, setOpen] = useState<string | null>(null);
  const diffs = Object.entries(s.professor.difficulties)
    .filter(([t]) => !t.startsWith("__"))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  return (
    <>
      {diffs.length > 0 && (
        <Card className="p-4">
          <p className="text-[17px] font-semibold">Tes difficultés récurrentes</p>
          <p className="mt-0.5 text-[13px] text-muted">Nombre d&apos;erreurs enregistrées par point de grammaire.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {diffs.map(([t, n]) => (
              <Link key={t} href={`/practice?tag=${encodeURIComponent(t)}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-orange-soft py-1 pl-3.5 pr-1.5 text-sm font-semibold text-orange-ink">
                {TAG_LABELS[t] ?? t}
                <span className="tabular grid h-7 min-w-7 place-items-center rounded-full bg-paper px-1.5 text-[12px]">{n}</span>
              </Link>
            ))}
          </div>
        </Card>
      )}
      {WORLDS.map((w) => (
        <div key={w.id}>
          <SectionTitle>
            {w.region} <span className="font-sans text-[13px] font-semibold text-muted">Étape {w.index}</span>
          </SectionTitle>
          <Card className="divide-y divide-line-soft overflow-hidden">
            {LESSONS.filter((l) => l.world.id === w.id).map((l) => (
              <button key={l.lesson.id} type="button" onClick={() => setOpen(l.lesson.id)} className="flex min-h-[60px] w-full items-center gap-3 px-4 py-3 text-left transition-colors active:bg-cream-2/60">
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold">{l.lesson.grammar.title}</span>
                  <span className="block text-[13px] text-muted">{l.lesson.titleFr}</span>
                </span>
                {s.lessons[l.lesson.id]?.completed && <Icon name="check" size={18} className="text-good" />}
                <Icon name="right" size={18} className="text-faint" />
              </button>
            ))}
          </Card>
        </div>
      ))}
      <Sheet open={!!open} onClose={() => setOpen(null)} title="Fiche de grammaire">
        {open && <GrammarCard lessonId={open} />}
        {open && (
          <Link href={`/practice?tag=${encodeURIComponent(LESSONS.find((l) => l.lesson.id === open)!.lesson.tag)}`} className="mt-5 inline-flex h-11 items-center gap-1.5 font-semibold text-forest">
            S&apos;entraîner sur ce point <Icon name="right" size={16} />
          </Link>
        )}
      </Sheet>
    </>
  );
}

function AiChat() {
  const s = useAppState()!;
  const ai = useAiStatus();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [scenario, setScenario] = useState("");
  const sent = useRef(0);
  const history = s.professor.history;

  if (!ai) return <Spinner className="text-forest" />;
  if (!ai.enabled)
    return (
      <Card className="p-5">
        <p className="flex items-center gap-2 font-semibold">
          <Icon name="info" size={18} className="text-teal-ink" /> Professeur IA non configuré
        </p>
        <p className="mt-2 text-sm text-muted">
          L&apos;application fonctionne entièrement sans IA : leçons, révisions, jeux de rôle scriptés, analyse d&apos;écriture et fiches de grammaire. Si tu le souhaites, un fournisseur gratuit (par exemple Groq ou Google Gemini, avec leur offre gratuite) peut être branché côté serveur : la clé n&apos;est jamais envoyée au navigateur. Les étapes sont dans le README (section « Professeur IA »).
        </p>
        <p className="mt-3 text-xs text-muted">Hors ligne ou sans configuration, rien n&apos;est envoyé nulle part.</p>
      </Card>
    );

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setErr(null);
    setBusy(true);
    const msgs = [...history.slice(-12).map((m) => ({ role: m.role, content: m.content })), { role: "user" as const, content: text }];
    update(
      (st) => {
        st.professor.history.push({ role: "user", content: text, at: Date.now() });
      },
      { skipAchievements: true },
    );
    setInput("");
    const sc = SCENARIOS.find((x) => x.id === scenario);
    const res = await askAi({ mode: "chat", messages: msgs, level: currentWorld(s).level, scenario: sc ? `${sc.titleFr} — ${sc.setting} Tu joues : ${sc.character}. Objectif de l'élève : ${sc.goal}` : undefined });
    setBusy(false);
    if (res.error) return setErr(res.error);
    sent.current += 1;
    update((st) => {
      st.professor.history.push({ role: "assistant", content: res.reply ?? "", at: Date.now() });
      st.professor.history = st.professor.history.slice(-60);
      if (sent.current === 3) recordConversation(st);
    });
  };

  return (
    <>
      <Card className="p-4 text-sm">
        <p className="flex items-center gap-1.5 font-semibold text-teal-ink">
          <Icon name="sparkle" size={16} /> Professeur IA ({ai.provider})
        </p>
        <p className="mt-1 text-muted">
          Réponses générées par IA : elles peuvent contenir des erreurs. Une demande est envoyée uniquement quand tu appuies sur « Envoyer ». {aiCallsToday()}/{ai.dailyLimit} demandes aujourd&apos;hui.
        </p>
        <label className="mt-3 block">
          <span className="text-xs font-semibold text-muted">Jeu de rôle (facultatif)</span>
          <select value={scenario} onChange={(e) => setScenario(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-line bg-paper px-3">
            <option value="">Conversation libre avec le professeur</option>
            {SCENARIOS.filter((x) => isWorldUnlocked(s, x.world)).map((x) => (
              <option key={x.id} value={x.id}>
                {x.titleFr}
              </option>
            ))}
          </select>
        </label>
      </Card>
      <div className="mt-4 space-y-3">
        {history.length === 0 && <p className="py-6 text-center text-sm text-muted">Pose une question de grammaire, demande une explication ou commence à discuter en anglais.</p>}
        {history.slice(-30).map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-md bg-forest px-4 py-2.5 text-[15px] text-paper">{m.content}</p>
            </div>
          ) : (
            <AiAnswer key={i} text={m.content} />
          ),
        )}
        {busy && <Spinner className="text-teal-ink" />}
        {err && <p className="text-sm text-bad">{err}</p>}
      </div>
      <div className="sticky bottom-[calc(var(--nav-h)+max(var(--safe-bottom),10px)+0.75rem)] mt-4 flex items-end gap-2 bg-cream/95 py-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={1}
          placeholder="Écris en anglais (ou pose ta question en français)…"
          aria-label="Message au professeur"
          className="max-h-32 min-h-12 flex-1 resize-none rounded-[1.5rem] border border-line bg-paper px-4 py-3 outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
        />
        <button type="button" aria-label="Envoyer" disabled={!input.trim() || busy} onClick={() => void send()} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-paper transition active:scale-95 disabled:opacity-40">
          <Icon name="right" />
        </button>
      </div>
      {history.length > 0 && (
        <button type="button" className="mb-4 text-sm text-muted underline" onClick={() => confirm("Effacer l'historique de conversation ?") && update((st) => void (st.professor.history = []), { skipAchievements: true })}>
          Effacer l&apos;historique
        </button>
      )}
    </>
  );
}
