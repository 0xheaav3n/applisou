/**
 * Small moving touches laid over a painted landscape (public/scenes): the sun breathes, light
 * glints on the water, birds cross the sky, smoke rises, lamps and the lighthouse glow.
 * Positions are given in the picture's own pixels (1536 × 1024) and placed in the scene's
 * 320 × 160 box, where the picture is drawn with "slice" (cut at the top and the bottom).
 * Every class is a scene class from globals.css: inert without .scene-live and with reduced motion.
 */
const X = (px: number) => px / 4.8;
const Y = (py: number) => py / 4.8 - 26.67;
const S = (p: number) => p / 4.8;

type Box = { x: number; y: number; w: number; h: number };
type Life = {
  /** the painted sun; `mask` is where it shows (public/scenes/<id>-sun.png), so the moon stays behind what covers it */
  sun?: { x: number; y: number; r: number; mask?: Box; hidden?: boolean };
  glints?: Box[];
  birds?: number;
  smoke?: { x: number; y: number }[];
  lamps?: { x: number; y: number; r?: number }[];
  lights?: Box;
  foam?: { x: number; y: number; w: number }[];
  mist?: number[];
  beam?: { x: number; y: number };
  sail?: { x: number; y: number };
  /** where the moon rises at night when the picture has no sun */
  moon?: { x: number; y: number };
};

const LIFE: Record<string, Life> = {
  bretagne: { moon: { x: 770, y: 205 }, birds: 2, smoke: [{ x: 468, y: 252 }] },
  gilford: { moon: { x: 860, y: 200 }, birds: 2, glints: [{ x: 60, y: 580, w: 600, h: 130 }] },
  belfast: {
    sun: { x: 849, y: 391, r: 60, mask: { x: 786, y: 327, w: 128, h: 62 }, hidden: true },
    glints: [{ x: 760, y: 570, w: 240, h: 180 }, { x: 620, y: 600, w: 560, h: 120 }],
    birds: 2,
    lamps: [{ x: 88, y: 485 }],
    lights: { x: 190, y: 500, w: 1150, h: 20 },
  },
  w1: {
    sun: { x: 892, y: 343, r: 52, mask: { x: 832, y: 283, w: 121, h: 121 } },
    glints: [{ x: 800, y: 410, w: 160, h: 160 }],
    birds: 2,
    foam: [{ x: 300, y: 625, w: 80 }, { x: 430, y: 600, w: 70 }, { x: 520, y: 680, w: 90 }],
  },
  cork: { moon: { x: 700, y: 190 }, birds: 2, glints: [{ x: 420, y: 600, w: 260, h: 120 }, { x: 900, y: 620, w: 400, h: 90 }] },
  wales: {
    sun: { x: 1045, y: 213, r: 37, mask: { x: 1005, y: 172, w: 82, h: 81 } },
    glints: [{ x: 900, y: 480, w: 500, h: 140 }],
    birds: 2,
    smoke: [{ x: 1273, y: 390 }],
    foam: [{ x: 840, y: 605, w: 60 }, { x: 1150, y: 510, w: 60 }],
  },
  w2: {
    sun: { x: 1023, y: 331, r: 63, mask: { x: 957, y: 264, w: 134, h: 133 } },
    glints: [{ x: 960, y: 430, w: 140, h: 140 }, { x: 1150, y: 560, w: 300, h: 120 }],
    birds: 2,
    foam: [{ x: 780, y: 580, w: 120 }, { x: 900, y: 640, w: 140 }],
    beam: { x: 1279, y: 358 },
  },
  w3: {
    sun: { x: 1124, y: 325, r: 56, mask: { x: 1061, y: 286, w: 127, h: 104 }, hidden: true },
    glints: [{ x: 1050, y: 560, w: 160, h: 170 }, { x: 150, y: 600, w: 650, h: 100 }],
    birds: 2,
    lamps: [{ x: 178, y: 478 }],
  },
  scotland: { moon: { x: 760, y: 185 }, birds: 2, glints: [{ x: 640, y: 460, w: 240, h: 200 }], mist: [255, 300] },
  w4: {
    sun: { x: 271, y: 368, r: 48, mask: { x: 221, y: 319, w: 101, h: 101 }, hidden: true },
    glints: [{ x: 210, y: 590, w: 140, h: 140 }],
    smoke: [{ x: 470, y: 440 }, { x: 503, y: 440 }],
    lamps: [{ x: 100, y: 268, r: 70 }],
  },
  w5: {
    sun: { x: 874, y: 381, r: 56, mask: { x: 815, y: 321, w: 122, h: 66 }, hidden: true },
    glints: [{ x: 780, y: 520, w: 170, h: 200 }, { x: 300, y: 600, w: 400, h: 120 }],
    birds: 2,
    sail: { x: 650, y: 560 },
  },
};

/** The same scattered points on every render (no Math.random during render). */
function scatter(b: Box, n: number, seed: number) {
  return Array.from({ length: n }, (_, i) => {
    const a = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
    const c = Math.sin((i + 1) * 39.3468 + seed * 11.135) * 24634.6345;
    return { x: b.x + (a - Math.floor(a)) * b.w, y: b.y + (c - Math.floor(c)) * b.h };
  });
}

export function PictureLife({ worldId, g, night = false }: { worldId: string; g: (k: string) => string; night?: boolean }) {
  const life = LIFE[worldId];
  if (!life) return null;
  const { glints, smoke, lamps, lights, foam, mist, beam, sail } = life;
  const sun = night ? undefined : life.sun;
  const birds = night ? 0 : life.birds;
  // at night the moon sits on the sun, so the painted sun's path on the water becomes moonlight
  const moon = night ? (life.sun ? { x: life.sun.x, y: life.sun.y, r: life.sun.r * 1.02, mask: life.sun.mask, hidden: life.sun.hidden } : life.moon ? { ...life.moon, r: 40, mask: undefined, hidden: false } : undefined) : undefined;
  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient id={g("pl-sun")}>
          <stop offset="0" stopColor="#FFF6D2" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#FFE39A" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFD27A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("pl-moon")}>
          <stop offset="0" stopColor="#F3F0FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C9D2FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("pl-mist")}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("pl-lamp")}>
          <stop offset="0" stopColor="#FFE7A6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFC764" stopOpacity="0" />
        </radialGradient>
      </defs>

      {sun && (
        <g>
          <g className="sc-rays" style={{ transformOrigin: `${X(sun.x)}px ${Y(sun.y)}px` }} opacity="0.35">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const r1 = S(sun.r) * 1.25;
              const r2 = S(sun.r) * (i % 2 ? 1.9 : 2.3);
              return (
                <line
                  key={i}
                  x1={X(sun.x) + Math.cos(a) * r1}
                  y1={Y(sun.y) + Math.sin(a) * r1}
                  x2={X(sun.x) + Math.cos(a) * r2}
                  y2={Y(sun.y) + Math.sin(a) * r2}
                  stroke="#FFF3C4"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
          <circle className="sc-glow" cx={X(sun.x)} cy={Y(sun.y)} r={S(sun.r) * 2.2} fill={`url(#${g("pl-sun")})`} />
        </g>
      )}

      {night && (
        <g>
          {scatter({ x: 40, y: 20, w: 1460, h: 260 }, 22, 3).map((p, i) => (
            <circle key={i} className="sc-twinkle" style={{ animationDelay: `${-(i * 0.37)}s` }} cx={X(p.x)} cy={Math.max(1, Y(p.y))} r={i % 4 ? 0.45 : 0.8} fill="#FFF8E1" />
          ))}
        </g>
      )}
      {moon && (
        <g>
          {moon.mask && (
            <mask id={g("pl-moonmask")} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="160">
              <image href={`/scenes/${worldId}-sun.png`} x={X(moon.mask.x)} y={Y(moon.mask.y)} width={S(moon.mask.w)} height={S(moon.mask.h)} preserveAspectRatio="none" />
            </mask>
          )}
          {/* a halo only in open sky: where something stands in front of the moon, a halo would light it up */}
          {!moon.hidden && <circle className="sc-glow" cx={X(moon.x)} cy={Y(moon.y)} r={S(moon.r) * 2.2} fill={`url(#${g("pl-moon")})`} />}
          <g mask={moon.mask ? `url(#${g("pl-moonmask")})` : undefined}>
            <circle cx={X(moon.x)} cy={Y(moon.y)} r={S(moon.r)} fill="#F6EFD6" />
            <circle cx={X(moon.x) + S(moon.r) * 0.32} cy={Y(moon.y) - S(moon.r) * 0.2} r={S(moon.r) * 0.2} fill="#DCD3B6" opacity="0.7" />
            <circle cx={X(moon.x) - S(moon.r) * 0.35} cy={Y(moon.y) + S(moon.r) * 0.3} r={S(moon.r) * 0.14} fill="#DCD3B6" opacity="0.6" />
          </g>
        </g>
      )}

      {mist?.map((py, i) => (
        <ellipse key={py} className="sc-mist" style={{ animationDelay: `${-i * 6}s` }} cx={X(500 + i * 500)} cy={Y(py)} rx="70" ry="7" fill={`url(#${g("pl-mist")})`} />
      ))}

      {glints?.map((b, k) =>
        scatter(b, Math.max(6, Math.round((b.w * b.h) / 4200)), k + 1).map((p, i) => (
          <rect
            key={`${k}-${i}`}
            className="sc-shimmer"
            style={{ animationDelay: `${-((i * 0.7 + k) % 4.2)}s` }}
            x={X(p.x)}
            y={Y(p.y)}
            width={3 + (i % 3)}
            height="0.8"
            rx="0.4"
            fill="#FFFFFF"
          />
        )),
      )}

      {foam?.map((f, i) => (
        <path
          key={i}
          className="sc-foam"
          style={{ animationDelay: `${-i * 1.1}s` }}
          d={`M${X(f.x)} ${Y(f.y)}q${S(f.w) / 4} -1.4 ${S(f.w) / 2} 0t${S(f.w) / 2} 0`}
          stroke="#FFFFFF"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      ))}

      {sail && (
        <g className="sc-cloud" style={{ animationDuration: "26s" }}>
          <g className="sc-bob">
            <path d={`M${X(sail.x)} ${Y(sail.y)}l0 -9 6 8Z`} fill="#FBF6EC" />
            <path d={`M${X(sail.x) - 4} ${Y(sail.y) + 0.5}h11l-2 2.2h-7Z`} fill="#2E4A6B" />
          </g>
        </g>
      )}

      {beam && (
        <g className="sc-beam">
          <path d={`M${X(beam.x)} ${Y(beam.y)}l-46 -6v12Z`} fill="#FFF4C8" opacity="0.7" />
          <path d={`M${X(beam.x)} ${Y(beam.y)}l40 -5v10Z`} fill="#FFF4C8" opacity="0.5" />
        </g>
      )}

      {lights &&
        scatter(lights, 12, 9).map((p, i) => (
          <circle key={i} className="sc-twinkle" style={{ animationDelay: `${-(i * 0.45)}s` }} cx={X(p.x)} cy={Y(p.y)} r="0.7" fill="#FFE29A" />
        ))}

      {lamps?.map((l, i) => (
        <circle key={i} className="sc-flicker" cx={X(l.x)} cy={Y(l.y)} r={S(l.r ?? 55)} fill={`url(#${g("pl-lamp")})`} />
      ))}

      {smoke?.map((s, i) =>
        [0, 1.2, 2.4].map((d) => (
          <circle key={`${i}-${d}`} className="sc-smoke" style={{ animationDelay: `${-d - i * 0.6}s` }} cx={X(s.x)} cy={Y(s.y) - 2} r="2.2" fill="#F4EFE6" opacity={night ? 0.35 : 0.65} />
        )),
      )}

      {birds &&
        Array.from({ length: birds }, (_, i) => (
          <g key={i} className="sc-fly" style={{ animationDelay: `${-i * 9 - 3}s`, animationDuration: `${22 + i * 5}s` }}>
            <path className="sc-flap" d={`M0 ${14 + i * 9}q2 -2 4 0q2 -2 4 0`} stroke="#2F3442" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          </g>
        ))}
    </g>
  );
}
