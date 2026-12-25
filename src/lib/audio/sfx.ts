/** Tiny synthesised sound effects (WebAudio) — no audio files needed. */
let ctx: AudioContext | null = null;
let enabled = true;

export function setSound(v: boolean) {
  enabled = v;
}

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended" && document.visibilityState !== "hidden") void ctx.resume().catch(() => {});
  return ctx;
}

// no sound effects from the background: suspend when the app leaves the screen
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void ctx?.suspend().catch(() => {});
  });
  window.addEventListener("pagehide", () => void ctx?.suspend().catch(() => {}));
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", gain = 0.08) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(gain, c.currentTime + start + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.05);
}

export function sfx(kind: "correct" | "wrong" | "complete" | "level" | "tap" | "crunch" | "pop") {
  if (!enabled) return;
  try {
    if (kind === "correct") {
      tone(660, 0, 0.12, "triangle");
      tone(990, 0.08, 0.18, "triangle");
    } else if (kind === "wrong") {
      tone(220, 0, 0.18, "sine", 0.07);
      tone(185, 0.1, 0.22, "sine", 0.06);
    } else if (kind === "complete") {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.25, "triangle", 0.07));
    } else if (kind === "level") {
      [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.07, 0.3, "triangle", 0.07));
    } else if (kind === "crunch") {
      // a horse munching a carrot: a few short, dry bites
      [0, 0.16, 0.3, 0.46].forEach((t, i) => tone(150 + (i % 2) * 40, t, 0.05, "square", 0.025));
    } else if (kind === "pop") {
      // a carrot coming out of the ground
      tone(320, 0, 0.08, "sine", 0.06);
      tone(640, 0.06, 0.12, "triangle", 0.05);
    } else tone(880, 0, 0.04, "sine", 0.03);
  } catch {
    /* ignore */
  }
}
