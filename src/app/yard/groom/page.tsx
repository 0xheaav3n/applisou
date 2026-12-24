"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Companion } from "@/components/Companion";
import { GroomHorse } from "@/components/groom/GroomHorse";
import { ToolIcon } from "@/components/groom/ToolIcon";
import { SpeakInline, useSpeechOptions, useTts } from "@/components/run/audio";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, Kicker, LinkButton, ProgressBar, cx } from "@/components/ui/primitives";
import { PARTS, TOOLS, TOOL_ORDER, groomingSession, type Effect, type GroomStep, type PartId, type ToolId } from "@/content/grooming";
import { sfx } from "@/lib/audio/sfx";
import { speak } from "@/lib/audio/speech";
import { haptic } from "@/lib/haptics";
import { addTime, recordAnswer } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";

/** "Get Come Back ready": groom him step by step, with the instructions of a real yard, in English. */
export default function GroomPage() {
  const s = useAppState();
  const [round, setRound] = useState(0);
  if (!s) return null;
  return <Game key={round} again={() => setRound((r) => r + 1)} name={s.profile.companionName} autoplay={s.settings.autoplayAudio} />;
}

type Result = { step: GroomStep; first: boolean };

function Game({ again, name, autoplay }: { again: () => void; name: string; autoplay: boolean }) {
  const reduce = useReducedMotion();
  const tts = useTts();
  const speech = useSpeechOptions();
  const [steps] = useState(() => {
    const h = new Date().getHours();
    return groomingSession(Math.random, h >= 17 || h < 6);
  });
  const [started] = useState(() => Date.now());
  const [i, setI] = useState(0);
  const [tool, setTool] = useState<ToolId | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState<Set<Effect>>(() => new Set());
  const [phase, setPhase] = useState<"play" | "why" | "end">("play");
  const [msg, setMsg] = useState<{ text: string; tone: "info" | "bad" | "good" } | null>(null);
  const [fr, setFr] = useState(false);
  const [pulse, setPulse] = useState<{ part: PartId; key: number } | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [drag, setDrag] = useState<{ id: ToolId; x: number; y: number } | null>(null);
  const horseRef = useRef<HTMLDivElement>(null);
  const pending = new Set(steps.map((st) => st.effect));
  const step = steps[i];

  // read each new instruction aloud
  useEffect(() => {
    if (phase === "play" && autoplay && tts) void speak(step.say, speech);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, phase]);

  const say = (t: string) => tts && void speak(t, speech);

  const pickTool = (id: ToolId) => {
    setTool(id);
    sfx("tap");
    haptic("light");
    say(TOOLS[id].en);
    setMsg({ text: `${cap(TOOLS[id].en)} · ${TOOLS[id].fr}`, tone: "info" });
  };

  const apply = (id: ToolId | null, part: PartId) => {
    if (phase !== "play") return;
    if (!id) {
      say(PARTS[part].en);
      setMsg({ text: `${cap(PARTS[part].en)} · ${PARTS[part].fr}. Choisis d'abord un outil dans la boîte.`, tone: "info" });
      return;
    }
    if (id !== step.tool) {
      setMistakes((m) => m + 1);
      sfx("wrong");
      haptic("error");
      say(TOOLS[id].en);
      setMsg({ text: `Ça, c'est « ${TOOLS[id].en} » (${TOOLS[id].fr}). Réécoute la consigne.`, tone: "bad" });
      return;
    }
    if (!step.parts.includes(part)) {
      setMistakes((m) => m + 1);
      sfx("wrong");
      haptic("error");
      say(PARTS[part].en);
      setMsg({ text: `Bon outil ! Mais là, c'est « ${PARTS[part].en} » (${PARTS[part].fr}).`, tone: "bad" });
      return;
    }
    // done
    const first = mistakes === 0;
    sfx("correct");
    haptic("success");
    setDone((d) => new Set(d).add(step.effect));
    setPulse({ part, key: i });
    setResults((r) => [...r, { step, first }]);
    setTool(null);
    setMsg(null);
    setPhase("why");
    update((st) => {
      recordAnswer(st, { correct: first, skill: "vocabulary", tag: "yard:grooming", wordId: TOOLS[step.tool].wordId, reviewKind: "recognition", xp: 3 });
    });
  };

  const next = () => {
    if (i + 1 >= steps.length) {
      setPhase("end");
      sfx("complete");
      update((st) => addTime(st, Math.min(900, Math.round((Date.now() - started) / 1000))));
      return;
    }
    setI(i + 1);
    setMistakes(0);
    setFr(false);
    setPhase("play");
  };

  // drag a tool from the box onto the horse (a tap selects it instead)
  const down = useRef<{ id: ToolId; x: number; y: number; moved: boolean } | null>(null);
  const onDown = (e: React.PointerEvent, id: ToolId) => {
    if (phase !== "play") return;
    down.current = { id, x: e.clientX, y: e.clientY, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = down.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) {
      d.moved = true;
      setTool(d.id);
    }
    if (d.moved) setDrag({ id: d.id, x: e.clientX, y: e.clientY });
  };
  const onUp = (e: React.PointerEvent) => {
    const d = down.current;
    down.current = null;
    if (!d) return;
    if (!d.moved) return pickTool(d.id);
    setDrag(null);
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-part]");
    const part = el?.getAttribute("data-part") as PartId | null;
    if (part) apply(d.id, part);
  };

  const hintTool = phase === "play" && mistakes >= 2 ? step.tool : null;
  const hintPart = phase === "play" && mistakes >= 3 ? step.parts : undefined;

  if (phase === "end") return <End results={results} name={name} again={again} />;

  return (
    <div className="pt-safe flex min-h-dvh flex-col bg-cream pb-6">
      <div className="flex items-center gap-3 px-5 pt-3">
        <Link href="/yard" aria-label="Quitter le pansage" className="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink shadow-sm">
          <Icon name="x" size={20} />
        </Link>
        <ProgressBar value={(i + (phase === "why" ? 1 : 0)) / steps.length} className="flex-1" label={`Étape ${i + 1} sur ${steps.length}`} />
        <span className="text-[13px] font-semibold tabular-nums text-muted">
          {i + 1}/{steps.length}
        </span>
      </div>

      <div className="px-5 pt-4">
        <Kicker tone="forest">Préparer {name}</Kicker>
        <div className="mt-1 flex items-start gap-2">
          <p className="font-display text-[22px] leading-snug text-ink" lang="en">
            {step.say}
          </p>
          <SpeakInline text={step.say} className="mt-0.5" />
        </div>
        <button type="button" onClick={() => setFr((v) => !v)} className="mt-1 text-[13px] font-semibold text-teal-ink underline underline-offset-4">
          {fr ? step.fr : "Voir en français"}
        </button>
      </div>

      <div ref={horseRef} className="relative mx-5 mt-3 max-w-[520px] overflow-hidden rounded-3xl bg-[linear-gradient(180deg,#EFE4CC_0%,#E6D6B4_62%,#D6C29A_100%)] px-1 pt-1 sm:mx-auto sm:w-full">
        <motion.div animate={msg?.tone === "bad" && !reduce ? { x: [0, -5, 5, -3, 0] } : { x: 0 }} transition={{ duration: 0.35 }} key={msg?.tone === "bad" ? msg.text : "ok"}>
          <GroomHorse done={done} pending={pending} armed onPart={(p) => apply(tool, p)} hintPart={hintPart} pulse={pulse} />
        </motion.div>
      </div>

      <p aria-live="polite" className={cx("mx-5 min-h-[44px] rounded-xl px-3 py-2 text-[14px] leading-snug", msg?.tone === "bad" ? "bg-bad/10 text-bad" : msg ? "bg-teal/10 text-teal-ink" : "text-muted")}>
        {msg?.text ?? (tool ? "" : "Choisis un outil, puis touche la bonne partie du cheval (ou fais-le glisser dessus).")}
      </p>

      <AnimatePresence mode="wait">
        {phase === "why" ? (
          <motion.div key="why" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-5 mt-3">
            <Card className="p-4">
              <p className="flex items-center gap-2 font-semibold text-good">
                <Icon name="check" size={18} /> {results[results.length - 1]?.first ? "Parfait, du premier coup !" : "C'est fait !"}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink">{step.why}</p>
              <Button full className="mt-3" onClick={next} iconRight="right">
                {i + 1 >= steps.length ? "Terminer" : "Étape suivante"}
              </Button>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="box" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-5 mt-3">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">La boîte de pansage</p>
            <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Outils de pansage">
              {TOOL_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tool === id}
                  aria-label={`${TOOLS[id].en} (${TOOLS[id].fr})`}
                  onPointerDown={(e) => onDown(e, id)}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={() => {
                    down.current = null;
                    setDrag(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pickTool(id);
                    }
                  }}
                  className={cx(
                    "press relative grid h-[76px] touch-none place-items-center rounded-2xl border-2 bg-paper transition-colors",
                    tool === id ? "border-forest bg-forest/10" : "border-line",
                    hintTool === id && "ring-4 ring-sun/70",
                  )}
                >
                  <ToolIcon id={id} size={46} />
                  {tool === id && <span className="absolute inset-x-1 bottom-1 truncate text-center text-[11px] font-semibold text-forest">{TOOLS[id].en}</span>}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {drag && (
        <div className="pointer-events-none fixed z-50" style={{ left: drag.x - 28, top: drag.y - 28 }} aria-hidden>
          <div className="rounded-2xl bg-paper/90 p-1 shadow-lg">
            <ToolIcon id={drag.id} size={48} />
          </div>
        </div>
      )}
    </div>
  );
}

function End({ results, name, again }: { results: Result[]; name: string; again: () => void }) {
  const first = results.filter((r) => r.first).length;
  const tools = [...new Set(results.map((r) => r.step.tool))];
  return (
    <div className="pt-safe min-h-dvh bg-cream px-5 pb-10">
      <div className="flex flex-col items-center pt-8 text-center">
        <Companion mood="cheer" size={150} label={`${name}, tout propre`} />
        <h1 className="mt-2 font-display text-[30px] leading-tight text-ink">{name} est prêt !</h1>
        <p className="mt-1 text-[15px] text-muted">
          {first} étape{first > 1 ? "s" : ""} sur {results.length} réussie{first > 1 ? "s" : ""} du premier coup.
        </p>
      </div>
      <Card className="mt-6 p-4">
        <p className="text-[13px] font-semibold uppercase tracking-wide text-muted">Les outils du jour</p>
        <ul className="mt-2 divide-y divide-line">
          {tools.map((t) => (
            <li key={t} className="flex items-center gap-3 py-2">
              <ToolIcon id={t} size={36} />
              <span className="flex-1">
                <span className="font-semibold text-ink" lang="en">
                  {cap(TOOLS[t].en)}
                </span>
                <span className="text-muted"> · {TOOLS[t].fr}</span>
              </span>
              <SpeakInline text={TOOLS[t].en} />
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[13px] text-muted">Ces mots rejoignent tes révisions.</p>
      </Card>
      <div className="mt-6 space-y-2.5">
        <Button full size="lg" icon="repeat" onClick={again}>
          Rejouer
        </Button>
        <LinkButton href="/yard?t=grooming" variant="secondary" full>
          Revoir le vocabulaire du pansage
        </LinkButton>
        <LinkButton href="/yard" variant="ghost" full>
          Retour à l&apos;écurie
        </LinkButton>
      </div>
    </div>
  );
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
