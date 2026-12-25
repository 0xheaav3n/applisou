/**
 * Background music and nature sounds, synthesised with WebAudio (no audio files, nothing to license).
 * Each stop has its own small tune (key, mode, tempo, timbre) and its own soundscape
 * (wind and birds in the fields, waves and gulls by the sea, crickets in the bayou…).
 * Everything is quiet by design and stops during lessons, so spoken English stays clear.
 */
let ctx: AudioContext | null = null;
let musicOn = true;
let sfxOn = true;
let current: { id: string; stop: () => void } | null = null;
let noise: AudioBuffer | null = null;
let gestureHooked = false;
/** the stop whose music should play when the app comes back to the screen */
let wanted: string | null = null;

const away = () => typeof document !== "undefined" && document.visibilityState === "hidden";

// Silence when the app leaves the screen (another app opened, phone locked): iPhone keeps
// a home-screen app alive in the background and its sound would carry on over the other app.
if (typeof window !== "undefined") {
  const sleep = () => {
    const keep = current?.id ?? null;
    stopAmbience();
    wanted = keep;
    void ctx?.suspend().catch(() => {});
  };
  const wake = () => {
    if (away()) return;
    void ctx?.resume().catch(() => {});
    if (wanted && musicOn) playAmbience(wanted);
  };
  document.addEventListener("visibilitychange", () => (away() ? sleep() : wake()));
  window.addEventListener("pagehide", sleep);
  window.addEventListener("blur", () => {
    // a standalone app losing focus to another app
    if (away()) sleep();
  });
  window.addEventListener("pageshow", wake);
}

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (!gestureHooked) {
    gestureHooked = true;
    // browsers only allow sound after a tap: resume on the first one
    const resume = () => {
      if (!away()) void ctx?.resume();
    };
    window.addEventListener("pointerdown", resume, { passive: true });
    window.addEventListener("keydown", resume);
  }
  if (ctx.state === "suspended" && !away()) void ctx.resume().catch(() => {});
  return ctx;
}

function noiseBuffer(c: AudioContext) {
  if (noise) return noise;
  noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

export function setMusic(v: boolean) {
  musicOn = v;
  if (!v) stopAmbience();
}
export function setCueSound(v: boolean) {
  sfxOn = v;
}
export function isMusicOn() {
  return musicOn;
}

/* ------------------------------------------------------------------ */
/* Tunes                                                               */
/* ------------------------------------------------------------------ */

type Bed = "fields" | "sea" | "city" | "highlands" | "bayou" | "surf";
interface Tune {
  root: number; // Hz of the tonic
  scale: number[]; // semitones
  chords: number[]; // scale degrees of each bar's chord root
  bar: number; // seconds per bar
  wave: OscillatorType;
  bed: Bed;
  drone?: boolean;
}
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const MIXO = [0, 2, 4, 5, 7, 9, 10];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const BLUES = [0, 3, 5, 6, 7, 10];

const TUNES: Record<string, Tune> = {
  bretagne: { root: 146.8, scale: DORIAN, chords: [0, 6, 3, 4], bar: 2.6, wave: "triangle", bed: "fields" },
  gilford: { root: 196, scale: MIXO, chords: [0, 3, 6, 0], bar: 2.4, wave: "triangle", bed: "fields" },
  belfast: { root: 220, scale: MINOR, chords: [0, 5, 2, 6], bar: 2.8, wave: "sine", bed: "city" },
  w1: { root: 146.8, scale: DORIAN, chords: [0, 3, 0, 6], bar: 2.2, wave: "triangle", bed: "sea" },
  cork: { root: 164.8, scale: MINOR, chords: [0, 2, 6, 4], bar: 2.5, wave: "triangle", bed: "sea" },
  wales: { root: 174.6, scale: MAJOR, chords: [0, 3, 4, 0], bar: 2.6, wave: "sine", bed: "sea" },
  w2: { root: 130.8, scale: MAJOR, chords: [0, 5, 3, 4], bar: 2.4, wave: "sine", bed: "sea" },
  w3: { root: 233.1, scale: MAJOR, chords: [0, 2, 3, 4], bar: 2.2, wave: "sine", bed: "city" },
  scotland: { root: 220, scale: MIXO, chords: [0, 6, 0, 3], bar: 2.8, wave: "triangle", bed: "highlands", drone: true },
  w4: { root: 174.6, scale: BLUES, chords: [0, 2, 0, 4], bar: 2.0, wave: "triangle", bed: "bayou" },
  w5: { root: 164.8, scale: MAJOR, chords: [0, 4, 5, 3], bar: 2.6, wave: "sine", bed: "surf" },
};

const hz = (t: Tune, degree: number, octave = 0) => {
  const n = t.scale.length;
  const d = ((degree % n) + n) % n;
  const o = Math.floor(degree / n) + octave;
  return t.root * Math.pow(2, (t.scale[d] + 12 * o) / 12);
};

function voice(c: AudioContext, out: AudioNode, f: number, at: number, dur: number, type: OscillatorType, peak: number, attack = 0.02) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(peak, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + dur + 0.05);
}

/* ------------------------------------------------------------------ */
/* Soundscapes                                                         */
/* ------------------------------------------------------------------ */

function noiseLoop(c: AudioContext, out: AudioNode, type: BiquadFilterType, freq: number, q: number, level: number, lfoRate = 0, lfoDepth = 0) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.value = level;
  src.connect(f).connect(g).connect(out);
  let lfo: OscillatorNode | null = null;
  if (lfoRate) {
    lfo = c.createOscillator();
    lfo.frequency.value = lfoRate;
    const d = c.createGain();
    d.gain.value = lfoDepth;
    lfo.connect(d).connect(g.gain);
    lfo.start();
  }
  src.start();
  return () => {
    try {
      src.stop();
      lfo?.stop();
    } catch {
      /* already stopped */
    }
  };
}

function chirp(c: AudioContext, out: AudioNode, at: number) {
  const base = 2600 + Math.random() * 1400;
  for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) {
    const o = c.createOscillator();
    const g = c.createGain();
    const t = at + i * 0.11;
    o.frequency.setValueAtTime(base, t);
    o.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.025, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.1);
  }
}

function gull(c: AudioContext, out: AudioNode, at: number, level = 0.03) {
  for (let i = 0; i < 2; i++) {
    const t = at + i * 0.42;
    const o = c.createOscillator();
    const v = c.createOscillator();
    const vg = c.createGain();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(1350, t);
    o.frequency.exponentialRampToValueAtTime(820, t + 0.32);
    v.frequency.value = 22;
    vg.gain.value = 40;
    v.connect(vg).connect(o.frequency);
    f.type = "bandpass";
    f.frequency.value = 1400;
    f.Q.value = 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.connect(f).connect(g).connect(out);
    o.start(t);
    v.start(t);
    o.stop(t + 0.36);
    v.stop(t + 0.36);
  }
}

function cricket(c: AudioContext, out: AudioNode, at: number) {
  for (let i = 0; i < 4; i++) voice(c, out, 4600, at + i * 0.06, 0.04, "sine", 0.012, 0.005);
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

/** Starts (or keeps) the music and soundscape of a stop; fades the previous one out. */
export function playAmbience(worldId: string) {
  wanted = worldId;
  if (!musicOn || away()) return;
  if (current?.id === worldId) return;
  const c = ac();
  const t = TUNES[worldId];
  if (!c || !t) return;
  stopAmbience();

  const master = c.createGain();
  master.gain.setValueAtTime(0.0001, c.currentTime);
  master.gain.exponentialRampToValueAtTime(1, c.currentTime + 2.5);
  master.connect(c.destination);

  const music = c.createBiquadFilter();
  music.type = "lowpass";
  music.frequency.value = 2200;
  const mg = c.createGain();
  mg.gain.value = 0.55;
  music.connect(mg).connect(master);
  const nature = c.createGain();
  nature.gain.value = 0.8;
  nature.connect(master);

  const stops: (() => void)[] = [];
  if (t.bed === "fields") stops.push(noiseLoop(c, nature, "bandpass", 700, 0.6, 0.012, 0.07, 0.006));
  if (t.bed === "sea" || t.bed === "surf") stops.push(noiseLoop(c, nature, "lowpass", t.bed === "surf" ? 700 : 480, 0.7, 0.022, 0.09, 0.018));
  if (t.bed === "city") stops.push(noiseLoop(c, nature, "lowpass", 260, 0.5, 0.02));
  if (t.bed === "highlands") stops.push(noiseLoop(c, nature, "bandpass", 420, 0.8, 0.02, 0.05, 0.014));
  if (t.bed === "bayou") stops.push(noiseLoop(c, nature, "lowpass", 300, 0.5, 0.01));

  let bar = 0;
  let next = c.currentTime + 0.4;
  const tick = () => {
    if (away()) return;
    while (next < c.currentTime + 1.5) {
      const deg = t.chords[bar % t.chords.length];
      // soft pad: root, third, fifth
      [0, 2, 4].forEach((k, i) => voice(c, music, hz(t, deg + k, -1), next, t.bar * 1.15, "sine", 0.03 - i * 0.006, 0.6));
      if (t.drone) voice(c, music, t.root / 2, next, t.bar * 1.1, "sawtooth", 0.008, 0.4);
      // a few plucked notes on top, a little different each bar
      const steps = 4;
      for (let s = 0; s < steps; s++) {
        if (Math.random() < 0.35) continue;
        const d = deg + [0, 2, 4, 5, 7][Math.floor(Math.random() * 5)];
        voice(c, music, hz(t, d, 1), next + (s * t.bar) / steps + (t.bed === "bayou" && s % 2 ? 0.08 : 0), 0.9, t.wave, 0.022);
      }
      // nature events
      if (t.bed === "fields" && Math.random() < 0.6) chirp(c, nature, next + Math.random() * t.bar);
      if ((t.bed === "sea" || t.bed === "surf") && Math.random() < 0.35) gull(c, nature, next + Math.random() * t.bar, 0.018);
      if (t.bed === "bayou") cricket(c, nature, next + Math.random() * t.bar);
      next += t.bar;
      bar++;
    }
  };
  tick();
  const id = window.setInterval(tick, 500);
  current = {
    id: worldId,
    stop: () => {
      window.clearInterval(id);
      const now = c.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      window.setTimeout(() => {
        stops.forEach((f) => f());
        master.disconnect();
      }, 1300);
    },
  };
}

export function stopAmbience() {
  wanted = null;
  current?.stop();
  current = null;
}

/** One-off sounds for the travel scenes. */
export function cue(kind: "hooves" | "horn" | "train" | "plane" | "waves" | "gull") {
  if (!sfxOn) return;
  const c = ac();
  if (!c) return;
  const now = c.currentTime + 0.05;
  const out = c.createGain();
  out.gain.value = 1;
  out.connect(c.destination);
  if (kind === "hooves") {
    // clip-clop: pairs of short knocks, slowing down
    for (let i = 0; i < 8; i++) {
      const t = now + i * 0.32 + (i % 2) * 0.1;
      const src = c.createBufferSource();
      src.buffer = noiseBuffer(c);
      const f = c.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = i % 2 ? 900 : 1300;
      f.Q.value = 4;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      src.connect(f).connect(g).connect(out);
      src.start(t, Math.random());
      src.stop(t + 0.08);
      voice(c, out, i % 2 ? 140 : 170, t, 0.08, "sine", 0.05, 0.003);
    }
  } else if (kind === "horn") {
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 600;
    f.connect(out);
    [110, 138.6].forEach((fr) => voice(c, f, fr, now, 1.8, "sawtooth", 0.06, 0.15));
  } else if (kind === "train") {
    const stop = noiseLoop(c, out, "lowpass", 220, 0.6, 0.05);
    for (let i = 0; i < 8; i++) {
      voice(c, out, 70, now + i * 0.45, 0.12, "triangle", 0.12, 0.005);
      voice(c, out, 62, now + i * 0.45 + 0.14, 0.12, "triangle", 0.1, 0.005);
    }
    window.setTimeout(stop, 3800);
  } else if (kind === "plane") {
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c);
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(200, now);
    f.frequency.exponentialRampToValueAtTime(1400, now + 2.5);
    f.frequency.exponentialRampToValueAtTime(300, now + 4);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 1);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4);
    src.connect(f).connect(g).connect(out);
    src.start(now);
    src.stop(now + 4.1);
  } else if (kind === "waves") {
    const stop = noiseLoop(c, out, "lowpass", 520, 0.7, 0.05, 0.25, 0.04);
    window.setTimeout(stop, 3800);
  } else if (kind === "gull") {
    gull(c, out, now, 0.04);
  }
}
