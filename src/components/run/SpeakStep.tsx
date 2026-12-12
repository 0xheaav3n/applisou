"use client";

import { useEffect, useRef, useState } from "react";
import type { SpeakExercise } from "@/content/schema";
import { wordOverlap } from "@/lib/engine/answer";
import { recognize, recordClip, recorderSupported, sttSupported, type RecognitionHandle } from "@/lib/audio/speech";
import { sfx } from "@/lib/audio/sfx";
import { useClientValue } from "@/lib/hooks";
import { useAppState } from "@/lib/state/store";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, cx } from "@/components/ui/primitives";
import { AudioButton } from "./audio";
import { ActionBar, type Outcome } from "./exercises";

type Mode = "stt" | "record" | "none";

/**
 * Speaking practice.
 * - With browser speech recognition: shows which words were recognised (word overlap with the target).
 *   This is NOT a pronunciation score — it only reflects what the browser understood.
 * - Without it: record yourself and compare with the model voice, then self-assess (not scored).
 */
export function SpeakStep({ e, onAnswer, exam }: { e: SpeakExercise; onAnswer: (o: Outcome) => void; exam?: boolean }) {
  const s = useAppState();
  const detected = useClientValue<Mode>(() => (sttSupported() ? "stt" : recorderSupported() ? "record" : "none"), "none");
  const [override, setMode] = useState<Mode | null>(null);
  const mode = override ?? detected;

  return (
    <div className="animate-pop">
      <p className="mb-2 text-[13px] font-semibold text-orange-ink">Expression orale</p>
      <h2 className="text-[1.35rem] font-semibold">Lis cette phrase à voix haute</h2>
      <Card className="mt-4 p-5">
        <p className="text-xl font-medium leading-relaxed">{e.text}</p>
        {(s?.settings.showTranslations ?? true) && <p className="mt-2 text-sm text-muted">{e.translation}</p>}
        <div className="mt-4">
          <AudioButton text={e.text} label="Écouter le modèle" />
        </div>
      </Card>
      {e.tip && (
        <p className="mt-3 flex gap-2 rounded-xl bg-sun-soft p-3 text-sm">
          <Icon name="bulb" size={18} className="shrink-0 text-sun-ink" />
          {e.tip}
        </p>
      )}
      {mode === "stt" && <SttPanel e={e} onAnswer={onAnswer} onBroken={() => setMode(recorderSupported() ? "record" : "none")} exam={exam} />}
      {mode === "record" && <RecordPanel onAnswer={onAnswer} exam={exam} />}
      {mode === "none" && <NonePanel onAnswer={onAnswer} />}
    </div>
  );
}

function SttPanel({ e, onAnswer, onBroken, exam }: { e: SpeakExercise; onAnswer: (o: Outcome) => void; onBroken: () => void; exam?: boolean }) {
  const s = useAppState();
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [best, setBest] = useState<{ ratio: number; heard: string; missing: string[] } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const handle = useRef<RecognitionHandle | null>(null);
  useEffect(() => () => handle.current?.stop(), []);

  const start = async () => {
    setErr(null);
    setHeard("");
    setListening(true);
    const lang = s?.settings.accent === "en-US" ? "en-US" : "en-GB";
    handle.current = recognize(setHeard, lang);
    try {
      const text = await handle.current.promise;
      const ov = wordOverlap(text, e.text);
      const ratio = ov.total ? ov.matched / ov.total : 0;
      setAttempts((a) => a + 1);
      if (text) setBest((b) => (!b || ratio >= b.ratio ? { ratio, heard: text, missing: ov.missing } : b));
      else setErr("Je n'ai rien entendu. Réessaie en parlant un peu plus fort.");
      sfx(ratio >= 0.7 ? "correct" : "tap");
    } catch (x) {
      const msg = x instanceof Error ? x.message : "";
      if (msg === "not-allowed" || msg === "service-not-allowed" || msg === "audio-capture") {
        setErr("Le micro ou la reconnaissance vocale n'est pas autorisé(e) ici.");
        onBroken();
      } else setErr("La reconnaissance vocale a échoué. Tu peux réessayer ou passer.");
    } finally {
      setListening(false);
    }
  };

  const finish = () => {
    if (!best) return;
    onAnswer({ correct: best.ratio >= 0.7, score: best.ratio, given: best.heard, expected: e.text });
  };

  return (
    <div className="mt-6">
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={() => (listening ? handle.current?.stop() : void start())}
          aria-label={listening ? "Arrêter" : "Parler"}
          className={cx("grid h-20 w-20 place-items-center rounded-full text-paper shadow-[0_8px_24px_-10px_rgba(168,87,42,0.7)] transition active:scale-95", listening ? "bg-bad animate-pulse" : "bg-[#c4683a]")}
        >
          <Icon name={listening ? "pause" : "mic"} size={34} />
        </button>
        <p className="mt-2 text-sm text-muted">{listening ? "Je t'écoute…" : attempts ? "Touche pour réessayer" : "Touche et parle"}</p>
      </div>
      {(heard || best) && (
        <Card className="mt-4 p-4">
          <p className="text-[13px] font-semibold text-muted">Ce que le navigateur a compris</p>
          <p className="mt-1 text-[15px]">{listening ? heard : best?.heard}</p>
          {best && !listening && (
            <>
              <p className="mt-3 text-sm">
                <span className={cx("font-semibold", best.ratio >= 0.7 ? "text-good" : "text-orange-ink")}>{Math.round(best.ratio * 100)} % des mots reconnus</span>
                {best.missing.length > 0 && <span className="text-muted">. Non reconnus : {best.missing.slice(0, 6).join(", ")}</span>}
              </p>
            </>
          )}
        </Card>
      )}
      {err && <p className="mt-3 text-center text-sm text-bad">{err}</p>}
      <p className="mt-4 text-center text-xs text-faint">La reconnaissance vocale indique seulement les mots que le navigateur a compris. Ce n&apos;est pas une évaluation de ta prononciation.</p>
      <ActionBar>
        <Button variant="secondary" size="lg" onClick={() => onAnswer({ correct: false, skipped: true })}>
          {exam ? "Passer" : "Pas maintenant"}
        </Button>
        <Button full size="lg" disabled={!best || listening} onClick={finish}>
          Continuer
        </Button>
      </ActionBar>
    </div>
  );
}

function RecordPanel({ onAnswer, exam }: { onAnswer: (o: Outcome) => void; exam?: boolean }) {
  const [rec, setRec] = useState<{ stop: () => void } | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const start = async () => {
    setErr(null);
    try {
      const r = await recordClip(10000);
      setRec(r);
      const u = await r.result;
      setRec(null);
      setUrl(u);
    } catch {
      setErr("Le micro n'est pas accessible. Vérifie l'autorisation dans les réglages du navigateur.");
      setRec(null);
    }
  };

  return (
    <div className="mt-6">
      <p className="text-center text-sm text-muted">La reconnaissance vocale n&apos;est pas disponible ici. Enregistre-toi, puis compare avec le modèle.</p>
      <div className="mt-4 flex flex-col items-center">
        <button
          type="button"
          onClick={() => (rec ? rec.stop() : void start())}
          aria-label={rec ? "Arrêter l'enregistrement" : "S'enregistrer"}
          className={cx("grid h-20 w-20 place-items-center rounded-full text-paper shadow-[0_8px_24px_-10px_rgba(168,87,42,0.7)] transition active:scale-95", rec ? "bg-bad animate-pulse" : "bg-[#c4683a]")}
        >
          <Icon name={rec ? "pause" : "mic"} size={34} />
        </button>
        <p className="mt-2 text-sm text-muted">{rec ? "Enregistrement… touche pour arrêter" : url ? "Touche pour recommencer" : "Touche pour t'enregistrer"}</p>
      </div>
      {url && (
        <Card className="mt-4 p-4">
          <p className="mb-2 text-sm font-semibold">Ton enregistrement</p>
          <audio controls src={url} className="w-full" />
        </Card>
      )}
      {err && <p className="mt-3 text-center text-sm text-bad">{err}</p>}
      <p className="mt-4 text-center text-xs text-faint">Auto-évaluation : cet exercice n&apos;est pas noté{exam ? " dans l'examen" : ""}.</p>
      <ActionBar>
        <Button variant="secondary" size="lg" onClick={() => onAnswer({ correct: false, skipped: true })}>
          Passer
        </Button>
        <Button full size="lg" disabled={!url} onClick={() => onAnswer({ correct: true, skipped: true, given: "auto-évaluation" })}>
          J&apos;ai comparé
        </Button>
      </ActionBar>
    </div>
  );
}

function NonePanel({ onAnswer }: { onAnswer: (o: Outcome) => void }) {
  return (
    <div className="mt-6">
      <p className="rounded-2xl bg-cream-2 p-4 text-sm text-muted">
        Ni la reconnaissance vocale ni l&apos;enregistrement ne sont disponibles sur ce navigateur. Écoute le modèle, répète-le à voix haute deux ou trois fois, puis continue. (Non noté.)
      </p>
      <ActionBar>
        <Button full size="lg" onClick={() => onAnswer({ correct: true, skipped: true, given: "répété à voix haute" })}>
          J&apos;ai répété à voix haute
        </Button>
      </ActionBar>
    </div>
  );
}
