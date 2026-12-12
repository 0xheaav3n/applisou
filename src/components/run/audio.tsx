"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/components/ui/primitives";
import { speak, speakDialogue, stopSpeaking, ttsSupported, type SpeakOptions } from "@/lib/audio/speech";
import { useClientValue } from "@/lib/hooks";
import { useAppState } from "@/lib/state/store";

export function useSpeechOptions(): SpeakOptions {
  const s = useAppState();
  return { rate: s?.settings.rate ?? 0.95, voiceURI: s?.settings.voiceURI, accent: s?.settings.accent ?? "en-GB" };
}

export function useTts() {
  return useClientValue(ttsSupported, true);
}

/** Round play button with an optional slow (turtle) variant. */
export function AudioButton({ text, size = "md", slow = true, autoPlay = false, className, label = "Écouter" }: { text: string; size?: "sm" | "md" | "lg"; slow?: boolean; autoPlay?: boolean; className?: string; label?: string }) {
  const opts = useSpeechOptions();
  const supported = useTts();
  const [playing, setPlaying] = useState<"normal" | "slow" | null>(null);
  const s = useAppState();
  const auto = autoPlay && (s?.settings.autoplayAudio ?? true);

  const play = async (mode: "normal" | "slow") => {
    setPlaying(mode);
    await speak(text, { ...opts, slow: mode === "slow" });
    setPlaying(null);
  };

  useEffect(() => {
    if (!auto || !supported) return;
    const t = setTimeout(() => void play("normal"), 250);
    return () => {
      clearTimeout(t);
      stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, auto, supported]);

  if (!supported)
    return (
      <span className={cx("inline-flex items-center gap-1.5 rounded-xl bg-cream-2 px-3 py-2 text-xs text-muted", className)}>
        <Icon name="info" size={15} /> Synthèse vocale indisponible sur ce navigateur
      </span>
    );

  const dims = { sm: "h-9 w-9", md: "h-12 w-12", lg: "h-16 w-16" }[size];
  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <button
        type="button"
        aria-label={label}
        onClick={() => void play("normal")}
        className={cx("grid place-items-center rounded-full bg-teal text-paper shadow-[0_6px_18px_-8px_rgba(59,111,107,0.8)] transition active:scale-95", dims, playing === "normal" && "ring-4 ring-teal/25")}
      >
        <Icon name="volume" size={size === "lg" ? 28 : size === "md" ? 22 : 18} />
      </button>
      {slow && (
        <button
          type="button"
          aria-label="Écouter lentement"
          onClick={() => void play("slow")}
          className={cx("grid place-items-center rounded-full border border-line bg-paper text-teal-ink transition active:translate-y-[1px]", size === "lg" ? "h-12 w-12" : "h-9 w-9", playing === "slow" && "ring-4 ring-teal/20")}
        >
          <Icon name="turtle" size={size === "lg" ? 22 : 18} />
        </button>
      )}
    </span>
  );
}

/** Small inline speaker icon for a word or sentence. */
export function SpeakInline({ text, className }: { text: string; className?: string }) {
  const opts = useSpeechOptions();
  const supported = useTts();
  if (!supported) return null;
  return (
    <button type="button" aria-label={`Écouter : ${text}`} onClick={() => void speak(text, opts)} className={cx("inline-grid h-8 w-8 shrink-0 place-items-center rounded-full text-teal-ink hover:bg-teal/10", className)}>
      <Icon name="volume" size={18} />
    </button>
  );
}

export function useDialoguePlayer(lines: string[]) {
  const opts = useSpeechOptions();
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopSpeaking(), []);
  return {
    active,
    playing,
    play: async (slow = false) => {
      setPlaying(true);
      await speakDialogue(lines, { ...opts, slow }, setActive);
      setPlaying(false);
      setActive(-1);
    },
    stop: () => {
      stopSpeaking();
      setPlaying(false);
      setActive(-1);
    },
  };
}
