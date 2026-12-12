"use client";

import { useState } from "react";
import type { WriteExercise } from "@/content/schema";
import { analyzeWriting, type WritingReport } from "@/lib/engine/writing";
import { askAi, useAiStatus } from "@/lib/professor";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, cx, Pill, Spinner } from "@/components/ui/primitives";
import { ActionBar, type Outcome } from "./exercises";

export function countWords(t: string) {
  return t.trim() ? t.trim().split(/\s+/).length : 0;
}

export function WritingFeedback({ report, minWords, targetLabel }: { report: WritingReport; minWords?: number; targetLabel?: string }) {
  return (
    <Card className="mt-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Pill tone={report.score >= 80 ? "good" : report.score >= 60 ? "sun" : "orange"}>Score indicatif : {report.score}/100</Pill>
        <Pill tone={report.lengthOk ? "good" : "orange"}>
          {report.words} mots{minWords ? ` / ${minWords} min.` : ""}
        </Pill>
        {report.targetUsed !== null && <Pill tone={report.targetUsed ? "good" : "orange"}>{report.targetUsed ? "Structure cible utilisée" : `Structure cible absente${targetLabel ? ` : ${targetLabel}` : ""}`}</Pill>}
      </div>
      {report.issues.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {report.issues.map((i, k) => (
            <li key={k} className="rounded-xl bg-orange-soft/60 p-3 text-sm">
              <p>
                <span className="font-semibold text-bad line-through decoration-bad/40">{i.excerpt}</span>
                {i.suggestion && (
                  <>
                    {" → "}
                    <span className="font-semibold text-good">{i.suggestion}</span>
                  </>
                )}
              </p>
              <p className="mt-1 text-muted">{i.message}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 flex items-center gap-2 text-sm text-good">
          <Icon name="check" size={18} /> Aucune erreur fréquente détectée.
        </p>
      )}
      {report.notes.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-muted">
          {report.notes.map((n) => (
            <li key={n}>• {n}</li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-faint">Analyse automatique par règles (pas une IA) : elle repère des erreurs fréquentes des francophones, mais ne peut pas tout voir.</p>
    </Card>
  );
}

export function AiAnswer({ text }: { text: string }) {
  return (
    <Card className="mt-4 border-teal/30 p-4">
      <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-teal-ink">
        <Icon name="sparkle" size={15} /> Réponse générée par IA
      </p>
      <div className="whitespace-pre-wrap text-[15px] leading-relaxed">{text}</div>
      <p className="mt-3 text-xs text-faint">Une IA peut se tromper : vérifie les points importants.</p>
    </Card>
  );
}

export function AiCorrectButton({ text, prompt, level }: { text: string; prompt: string; level?: string }) {
  const ai = useAiStatus();
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ reply?: string; error?: string } | null>(null);
  if (!ai?.enabled) return null;
  return (
    <div>
      <Button
        variant="secondary"
        size="sm"
        icon="sparkle"
        className="mt-3"
        disabled={busy || countWords(text) < 5}
        onClick={async () => {
          setBusy(true);
          setRes(await askAi({ mode: "correct", text, prompt, level }));
          setBusy(false);
        }}
      >
        {busy ? <Spinner className="h-4 w-4" /> : null}
        Correction détaillée par l&apos;IA
      </Button>
      {res?.reply && <AiAnswer text={res.reply} />}
      {res?.error && <p className="mt-2 text-sm text-bad">{res.error}</p>}
    </div>
  );
}

export function WriteStep({ e, onAnswer, exam, level }: { e: WriteExercise; onAnswer: (o: Outcome) => void; exam?: boolean; level?: string }) {
  const [text, setText] = useState("");
  const [report, setReport] = useState<WritingReport | null>(null);
  const [showModel, setShowModel] = useState(false);
  const words = countWords(text);

  const analyze = () => setReport(analyzeWriting(text, { minWords: e.minWords, target: e.target }));
  const submit = () => {
    const r = analyzeWriting(text, { minWords: e.minWords, target: e.target });
    onAnswer({ correct: r.score >= 60, score: r.score / 100, given: text, expected: e.model });
  };

  return (
    <div className="animate-pop">
      <p className="mb-2 text-[13px] font-semibold text-orange-ink">Écriture</p>
      <h2 className="text-[1.25rem] font-semibold leading-snug">{e.prompt}</h2>
      <p className="mt-1 text-sm text-muted">{e.promptFr}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Pill>Au moins {e.minWords} mots</Pill>
        {e.targetLabel && <Pill tone="teal">À utiliser : {e.targetLabel}</Pill>}
      </div>
      <textarea
        aria-label="Ton texte"
        value={text}
        onChange={(ev) => {
          setText(ev.target.value);
          if (report) setReport(null);
        }}
        rows={8}
        placeholder="Write here…"
        spellCheck={false}
        autoCorrect="off"
        className="mt-4 w-full rounded-2xl border-2 border-line bg-paper p-4 text-[16px] leading-relaxed outline-none focus:border-forest"
      />
      <p className={cx("mt-1 text-right text-sm", words >= e.minWords ? "text-good" : "text-muted")}>
        {words} / {e.minWords} mots
      </p>
      {report && <WritingFeedback report={report} minWords={e.minWords} targetLabel={e.targetLabel} />}
      {!exam && report && <AiCorrectButton text={text} prompt={e.prompt} level={level} />}
      {!exam && (
        <div className="mt-4">
          <button type="button" className="text-sm font-semibold text-forest underline" onClick={() => setShowModel((v) => !v)}>
            {showModel ? "Masquer l'exemple de réponse" : "Voir un exemple de réponse"}
          </button>
          {showModel && <p className="mt-2 rounded-2xl bg-paper p-4 text-[15px] leading-relaxed italic">{e.model}</p>}
        </div>
      )}
      <ActionBar>
        {!exam && (
          <Button variant="secondary" size="lg" disabled={words < 3} onClick={analyze}>
            Analyser
          </Button>
        )}
        <Button full size="lg" disabled={words < Math.min(5, e.minWords)} onClick={submit}>
          {exam ? "Rendre ma copie" : "Valider"}
        </Button>
      </ActionBar>
    </div>
  );
}
