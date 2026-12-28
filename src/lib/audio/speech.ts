/**
 * Browser speech capabilities, detected at runtime.
 * - Text-to-speech: Web Speech API (speechSynthesis) — available on iOS Safari, also in installed PWAs.
 * - Speech recognition: webkitSpeechRecognition — available in some browsers only (Chrome, Safari ≥14.1
 *   in the browser; often unavailable or unreliable inside an installed iOS PWA). Always optional.
 * Nothing here measures pronunciation accuracy: recognition only returns what the browser understood.
 */

/** en-IE (Irish English, e.g. the iPhone voice "Moira") falls back to British voices when the device has none. */
export type Accent = "en-GB" | "en-US" | "en-IE" | "any";

export interface SpeakOptions {
  rate?: number;
  slow?: boolean;
  voiceURI?: string;
  accent?: Accent;
  /** alternative voice index for dialogues */
  voiceIndex?: number;
}

const PREFERRED = [/samantha/i, /daniel/i, /karen/i, /serena/i, /arthur/i, /martha/i, /google uk english/i, /google us english/i, /natural/i, /enhanced/i, /premium/i];

export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}

let voicesCache: SpeechSynthesisVoice[] = [];
export function englishVoices(): SpeechSynthesisVoice[] {
  if (!ttsSupported()) return [];
  const all = window.speechSynthesis.getVoices();
  if (all.length) voicesCache = all.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  return voicesCache;
}

export function onVoicesChanged(cb: () => void): () => void {
  if (!ttsSupported()) return () => {};
  const h = () => cb();
  window.speechSynthesis.addEventListener?.("voiceschanged", h);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", h);
}

function score(v: SpeechSynthesisVoice, accent: string): number {
  let s = 0;
  const lang = v.lang.replace("_", "-").toLowerCase();
  if (accent !== "any" && lang === accent.toLowerCase()) s += 10;
  else if (accent === "en-IE" && lang === "en-gb") s += 6;
  PREFERRED.forEach((re, i) => {
    if (re.test(v.name)) s += 8 - i * 0.3;
  });
  if (v.localService) s += 1;
  return s;
}

export function pickVoices(accent: Accent = "en-GB", voiceURI?: string): SpeechSynthesisVoice[] {
  const voices = englishVoices();
  const sorted = [...voices].sort((a, b) => score(b, accent) - score(a, accent));
  if (voiceURI) {
    const chosen = voices.find((v) => v.voiceURI === voiceURI);
    if (chosen) return [chosen, ...sorted.filter((v) => v !== chosen)];
  }
  return sorted;
}

let session = 0;

export function stopSpeaking() {
  session++;
  if (ttsSupported()) window.speechSynthesis.cancel();
}

// the voice stops too when the app leaves the screen
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stopSpeaking();
  });
}

function speakRaw(text: string, opts: SpeakOptions): Promise<void> {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    const voices = pickVoices(opts.accent ?? "en-GB", opts.voiceURI);
    const v = voices[(opts.voiceIndex ?? 0) % Math.max(1, voices.length)];
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else u.lang = opts.accent && opts.accent !== "any" ? opts.accent : "en-GB";
    const base = opts.rate ?? 0.95;
    u.rate = opts.slow ? Math.max(0.5, base * 0.7) : base;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;
    // Safety timeout: some engines never fire onend
    setTimeout(finish, Math.max(3000, text.length * 160 * (opts.slow ? 1.6 : 1)));
    window.speechSynthesis.speak(u);
  });
}

export function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!ttsSupported() || !text.trim()) return Promise.resolve();
  session++;
  window.speechSynthesis.cancel();
  return speakRaw(text, opts);
}

/** Plays dialogue lines ("Speaker: text") with alternating voices. */
export async function speakDialogue(lines: string[], opts: SpeakOptions = {}, onLine?: (i: number) => void): Promise<void> {
  if (!ttsSupported()) return;
  const my = ++session;
  window.speechSynthesis.cancel();
  const speakers: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (my !== session) return;
    const { speaker = "", text } = stripSpeaker(lines[i]);
    if (speaker && !speakers.includes(speaker)) speakers.push(speaker);
    onLine?.(i);
    await speakRaw(text, { ...opts, voiceIndex: Math.max(0, speakers.indexOf(speaker)) });
    if (my !== session) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  onLine?.(-1);
}

export function stripSpeaker(line: string): { speaker?: string; text: string } {
  const m = line.match(/^([A-Z][\w .']{0,24}):\s*(.*)$/);
  return m ? { speaker: m[1], text: m[2] } : { text: line };
}

/* ------------------------------------------------------------------ */
/* Speech recognition                                                  */
/* ------------------------------------------------------------------ */

interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function Recognition(): (new () => RecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => RecognitionLike; webkitSpeechRecognition?: new () => RecognitionLike };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isStandalonePwa(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
}

let sttBroken = false;
export function sttSupported(): boolean {
  return !sttBroken && !!Recognition();
}

export interface RecognitionHandle {
  promise: Promise<string>;
  stop: () => void;
}

export function recognize(onInterim?: (t: string) => void, lang = "en-GB"): RecognitionHandle {
  const R = Recognition();
  if (!R) return { promise: Promise.reject(new Error("unsupported")), stop: () => {} };
  const rec = new R();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  let finalText = "";
  let latest = "";
  const promise = new Promise<string>((resolve, reject) => {
    rec.onresult = (e) => {
      let interim = "";
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript + " ";
        else interim += r[0].transcript;
      }
      latest = (finalText + interim).trim();
      onInterim?.(latest);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") sttBroken = true;
      if (e.error === "no-speech" || e.error === "aborted") resolve(latest);
      else reject(new Error(e.error));
    };
    rec.onend = () => resolve((finalText || latest).trim());
    try {
      rec.start();
    } catch (err) {
      reject(err);
    }
  });
  return { promise, stop: () => { try { rec.stop(); } catch { /* ignore */ } } };
}

/* ------------------------------------------------------------------ */
/* Record & play back (self-comparison fallback)                       */
/* ------------------------------------------------------------------ */

export function recorderSupported(): boolean {
  return typeof window !== "undefined" && typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia;
}

export async function recordClip(maxMs = 8000): Promise<{ stop: () => void; result: Promise<string> }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mime = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((m) => MediaRecorder.isTypeSupported?.(m));
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const result = new Promise<string>((resolve) => {
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/mp4" })));
    };
  });
  rec.start();
  const timer = setTimeout(() => rec.state !== "inactive" && rec.stop(), maxMs);
  return {
    stop: () => {
      clearTimeout(timer);
      if (rec.state !== "inactive") rec.stop();
    },
    result,
  };
}
