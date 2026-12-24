"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { SCENARIO_BY_ID, type ScenarioReply } from "@/content/scenarios";
import { SpeakInline } from "@/components/run/audio";
import { Icon } from "@/components/ui/Icon";
import { GuidePortrait } from "@/components/GuidePortrait";
import { WorldScene } from "@/components/WorldScene";
import { WORLD_BY_ID } from "@/content";
import {
  Button,
  Card,
  EmptyState,
  LinkButton,
  Pill,
  cx,
} from "@/components/ui/primitives";
import { normalize } from "@/lib/engine/answer";
import { hashString, rng, shuffle } from "@/lib/engine/random";
import { analyzeWriting } from "@/lib/engine/writing";
import { recognize, sttSupported } from "@/lib/audio/speech";
import { sfx } from "@/lib/audio/sfx";
import { recordConversation } from "@/lib/state/actions";
import { useClientValue } from "@/lib/hooks";
import { isWorldUnlocked } from "@/lib/engine/progression";
import { update, useAppState } from "@/lib/state/store";

export default function ScenarioPage() {
  return (
    <Suspense>
      <ScenarioView />
    </Suspense>
  );
}

interface Said {
  text: string;
  grade: ScenarioReply["grade"] | "free";
  notes: string[];
}

function ScenarioView() {
  const id = useSearchParams().get("id") ?? "";
  const sc = SCENARIO_BY_ID[id];
  const s = useAppState();
  const [turn, setTurn] = useState(0);
  const [said, setSaid] = useState<Said[]>([]);
  const [awaitingNext, setAwaitingNext] = useState(false);
  const [free, setFree] = useState("");
  const [showFr, setShowFr] = useState(false);
  const [listening, setListening] = useState(false);
  const sttAvailable = useClientValue(sttSupported, false);
  const [sttBroken, setSttBroken] = useState(false);
  const stt = sttAvailable && !sttBroken;
  const rewarded = useRef(false);
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // note: in recent browsers scrollIntoView may return a promise, never return it from an effect
    void bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turn, said.length, awaitingNext]);

  const done = sc && turn >= sc.turns.length;
  useEffect(() => {
    if (done && !rewarded.current) {
      rewarded.current = true;
      update((st) => recordConversation(st));
      sfx("complete");
    }
  }, [done]);

  const replies = useMemo(
    () =>
      sc && sc.turns[turn]
        ? shuffle(sc.turns[turn].replies, rng(hashString(sc.id + turn)))
        : [],
    [sc, turn],
  );

  if (!s) return null;
  if (!sc)
    return (
      <div className="pt-safe">
        <EmptyState
          icon="chat"
          title="Scénario introuvable"
          action={<LinkButton href="/professor">Retour</LinkButton>}
        />
      </div>
    );

  if (!isWorldUnlocked(s, sc.world))
    return (
      <div className="pt-safe">
        <EmptyState
          icon="lock"
          title="Dialogue pas encore ouvert"
          action={<LinkButton href="/professor">Retour</LinkButton>}
        >
          Ce dialogue t&apos;attend à l&apos;étape {WORLD_BY_ID[sc.world]?.index} du voyage, {WORLD_BY_ID[sc.world]?.region}.
        </EmptyState>
      </div>
    );

  const current = sc.turns[turn];

  const choose = (r: ScenarioReply) => {
    sfx(r.grade === "best" ? "correct" : r.grade === "ok" ? "tap" : "wrong");
    setSaid((x) => [
      ...x,
      { text: r.en, grade: r.grade, notes: r.note ? [r.note] : [] },
    ]);
    setAwaitingNext(true);
  };

  const submitFree = () => {
    const text = free.trim();
    if (!text) return;
    const rep = analyzeWriting(text);
    const notes = rep.issues.map(
      (i) =>
        `« ${i.excerpt} »${i.suggestion ? ` → « ${i.suggestion} »` : ""} : ${i.message}`,
    );
    const n = normalize(text);
    const onTopic =
      !current.expect?.length ||
      current.expect.some((k) => n.includes(normalize(k)));
    if (!onTopic)
      notes.push(
        `Ta réponse ne semble pas répondre directement. Exemple : « ${current.replies.find((r) => r.grade === "best")?.en} »`,
      );
    if (text.split(/\s+/).length < 3)
      notes.push("Essaie de répondre avec une phrase complète.");
    sfx(notes.length ? "tap" : "correct");
    setSaid((x) => [...x, { text, grade: "free", notes }]);
    setFree("");
    setAwaitingNext(true);
  };

  const dictate = async () => {
    setListening(true);
    try {
      const h = recognize(
        (t) => setFree(t),
        s.settings.accent === "en-US" ? "en-US" : "en-GB",
      );
      const t = await h.promise;
      if (t) setFree(t);
    } catch {
      setSttBroken(!sttSupported());
    } finally {
      setListening(false);
    }
  };

  const world = WORLD_BY_ID[sc.world];
  const accent = world?.palette.accent ?? "#2b7a4b";
  const stats = {
    best: said.filter((x) => x.grade === "best").length,
    wrong: said.filter((x) => x.grade === "wrong").length,
    free: said.filter((x) => x.grade === "free").length,
  };

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-[560px] md:max-w-[680px] flex-col">
      {world && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 mx-auto h-[300px] max-w-[560px] md:max-w-[680px] overflow-hidden opacity-30">
          <WorldScene worldId={world.id} className="block h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/40 to-cream" />
        </div>
      )}
      <header className="pt-safe sticky top-0 z-20 border-b border-line/60 bg-cream/90 px-3 pb-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2 pt-1">
          <Link
            href="/professor"
            aria-label="Retour"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-ink/5 active:bg-ink/10"
          >
            <Icon name="left" />
          </Link>
          <GuidePortrait name={sc.character} accent={accent} size={40} className="shrink-0 rounded-full ring-2 ring-paper" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-extrabold">{sc.titleFr}</p>
            <p className="truncate text-[12px] text-muted">
              {sc.character}. <span>Scénario scripté (pas une IA)</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowFr((v) => !v)}
            aria-pressed={showFr}
            className={cx(
              "h-9 shrink-0 rounded-full border px-3.5 text-[12px] font-bold transition-colors",
              showFr
                ? "border-forest bg-forest text-paper"
                : "border-line bg-paper text-muted",
            )}
            aria-label="Afficher la traduction française"
          >
            FR
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 px-4 pb-72 pt-4">
        <Card className="border-2 bg-paper/95 p-4 text-sm" style={{ borderColor: `color-mix(in srgb, ${accent} 30%, transparent)` }}>
          <p className="text-muted">{sc.setting}</p>
          <p className="mt-1.5">
            <strong>Objectif :</strong> {sc.goal}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sc.useful.map((u) => (
              <Pill key={u} tone="teal">
                {u}
              </Pill>
            ))}
          </div>
        </Card>

        {sc.turns.slice(0, Math.min(turn + 1, sc.turns.length)).map((t, i) => (
          <div key={i} className="space-y-3">
            <Bubble side="npc"
            who={sc.character}
            accent={accent} text={t.npc} fr={showFr ? t.npcFr : undefined} />
            {said[i] && (
              <Bubble
                side="me"
                text={said[i].text}
                grade={said[i].grade}
                notes={said[i].notes}
              />
            )}
          </div>
        ))}
        {done && (
          <Bubble
            side="npc"
            who={sc.character}
            accent={accent}
            text={sc.closing.split(" — ")[0]}
            fr={sc.closing.split(" — ")[1]}
          />
        )}
        {done && (
          <Card className="p-5 text-center">
            <h2 className="text-[24px] font-semibold">Conversation terminée</h2>
            <p className="mt-1 text-sm text-muted">
              {sc.closing.split(" — ")[1]}
            </p>
            <div className="mt-3 flex justify-center gap-2">
              <Pill tone="good">{stats.best} réponse(s) naturelle(s)</Pill>
              {stats.free > 0 && (
                <Pill tone="teal">{stats.free} réponse(s) libre(s)</Pill>
              )}
              {stats.wrong > 0 && (
                <Pill tone="orange">{stats.wrong} piège(s)</Pill>
              )}
            </div>
            <p className="mt-3 text-xs text-muted">
              +15 XP, conversation comptée dans tes statistiques
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Button
                onClick={() => {
                  setTurn(0);
                  setSaid([]);
                  setAwaitingNext(false);
                  rewarded.current = true;
                }}
                variant="secondary"
                icon="refresh"
              >
                Rejouer (essaie d&apos;autres réponses)
              </Button>
              <LinkButton href="/professor">Autres scénarios</LinkButton>
            </div>
          </Card>
        )}
        <div ref={bottom} />
      </div>

      {!done && (
        <div className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[560px] md:max-w-[680px] border-t border-line/70 bg-cream/95 px-4 pt-3 backdrop-blur pb-safe">
          {awaitingNext ? (
            <div className="pb-3">
              <Button
                full
                size="lg"
                iconRight="right"
                onClick={() => {
                  setAwaitingNext(false);
                  setTurn((t) => t + 1);
                }}
              >
                Continuer
              </Button>
            </div>
          ) : (
            <div className="space-y-2 pb-3">
              <p className="text-[13px] font-semibold text-muted">
                Choisis une réponse… ou écris la tienne
              </p>
              <div
                role="group"
                aria-label="Réponses proposées"
                className="space-y-2"
              >
                {replies.map((r) => (
                  <button
                    key={r.en}
                    type="button"
                    onClick={() => choose(r)}
                    className="block min-h-12 w-full rounded-[var(--radius-control)] border border-line bg-paper px-4 py-3 text-left text-[15px] leading-snug transition-[background-color,transform] active:scale-[0.99] active:bg-cream-2"
                  >
                    {r.en}
                  </button>
                ))}
              </div>
              <div className="flex items-end gap-2 pt-1">
                <textarea
                  value={free}
                  onChange={(e) => setFree(e.target.value)}
                  rows={1}
                  placeholder="Ta réponse en anglais…"
                  aria-label="Ta propre réponse"
                  className="max-h-28 min-h-12 flex-1 resize-none rounded-[1.5rem] border border-line bg-paper px-4 py-3 outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      submitFree();
                    }
                  }}
                />
                {stt && (
                  <button
                    type="button"
                    aria-label="Dicter"
                    onClick={() => void dictate()}
                    className={cx(
                      "grid h-12 w-12 shrink-0 place-items-center rounded-full transition active:scale-95",
                      listening
                        ? "bg-bad text-paper animate-pulse"
                        : "bg-[#c4683a] text-paper",
                    )}
                  >
                    <Icon name="mic" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Envoyer"
                  disabled={!free.trim()}
                  onClick={submitFree}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-paper transition active:scale-95 disabled:opacity-40"
                >
                  <Icon name="right" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Bubble({
  who,
  accent,
  side,
  text,
  fr,
  grade,
  notes,
}: {
  who?: string;
  accent?: string;
  side: "npc" | "me";
  text: string;
  fr?: string;
  grade?: Said["grade"];
  notes?: string[];
}) {
  return (
    <div
      className={cx("flex", side === "me" ? "justify-end" : "justify-start")}
    >
      {side === "npc" && who && (
        <GuidePortrait name={who} accent={accent ?? "#2b7a4b"} size={34} className="mr-2 mt-auto shrink-0 rounded-full ring-2 ring-paper" />
      )}
      <div className={cx("max-w-[80%]", side === "me" && "text-right")}>
        <div
          className={cx(
            "inline-block rounded-3xl px-4 py-2.5 text-left text-[15px] leading-relaxed shadow-[0_2px_0_rgba(0,0,0,0.05)]",
            side === "npc"
              ? "rounded-bl-md border-2 bg-paper"
              : "rounded-br-md bg-forest text-paper",
          )}
          style={side === "npc" && accent ? { background: `color-mix(in srgb, ${accent} 9%, #fffdf8)`, borderColor: `color-mix(in srgb, ${accent} 32%, transparent)` } : undefined}
        >
          <span className="flex items-start gap-1">
            <span className="flex-1">{text}</span>
            {side === "npc" && (
              <SpeakInline text={text} className="-mr-2 -mt-1" />
            )}
          </span>
          {fr && <span className="mt-1 block text-sm text-muted">{fr}</span>}
        </div>
        {grade && (
          <div
            className={cx(
              "mt-1.5 rounded-2xl px-3 py-2 text-left text-sm",
              grade === "best"
                ? "bg-good-soft text-good"
                : grade === "wrong"
                  ? "bg-bad-soft"
                  : "bg-sun-soft",
            )}
          >
            {grade === "best" && (
              <p className="font-semibold">Très naturel !</p>
            )}
            {grade === "free" && !notes?.length && (
              <p className="font-semibold text-good">
                Aucune erreur fréquente repérée. Bravo !
              </p>
            )}
            {notes?.map((n) => (
              <p key={n} className="text-ink/85">
                {n}
              </p>
            ))}
            {grade === "free" && (
              <p className="mt-1 text-[11px] text-muted">
                Vérification automatique par règles (pas une IA).
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
