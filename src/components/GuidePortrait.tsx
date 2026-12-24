import { useId } from "react";
import { hashString } from "@/lib/engine/random";

/**
 * Illustrated busts of the people Lisa meets in the dialogues. Each one is drawn on purpose
 * (hair, clothes and an accessory that fit their job), on a soft disc tinted with the colour
 * of their step of the journey. Invented characters: they depict nobody real.
 */

type Hair = "short" | "side" | "long" | "ponytail" | "bun" | "bob" | "curly" | "afro" | "buzz" | "shaggy" | "wavy";
type Outfit = "gilet" | "apron" | "rain" | "knit" | "waiter" | "uniform" | "suit" | "party" | "cardigan" | "blazer" | "polo" | "hoodie";

interface Look {
  skin: string;
  hair: string;
  style: Hair;
  outfit: Outfit;
  /** main colour of the clothes */
  cloth: string;
  beard?: "full" | "stubble" | "moustache";
  glasses?: boolean;
  hat?: "beanie" | "skipper" | "cap";
  hatColor?: string;
  freckles?: boolean;
  earrings?: string;
  grey?: boolean;
}

const LOOKS: Record<string, Look> = {
  Niamh: { skin: "#f6d9c2", hair: "#b4532a", style: "ponytail", outfit: "gilet", cloth: "#2f6e4f", freckles: true },
  Ciarán: { skin: "#f1cdb0", hair: "#5a3a22", style: "short", outfit: "apron", cloth: "#6b8fb5", beard: "full" },
  Gwen: { skin: "#f4d6bd", hair: "#d9ac55", style: "long", outfit: "rain", cloth: "#e0a32e", hat: "beanie", hatColor: "#c8102e" },
  Callum: { skin: "#efc6a4", hair: "#b8642e", style: "short", outfit: "knit", cloth: "#243b5e", beard: "full", hat: "skipper", hatColor: "#1d2b44" },
  Sam: { skin: "#d9a57c", hair: "#2a1d16", style: "side", outfit: "waiter", cloth: "#22252b" },
  Priya: { skin: "#b77a52", hair: "#1e1714", style: "bun", outfit: "uniform", cloth: "#22385e", earrings: "#e2b13c" },
  "Mr Hale": { skin: "#e6bc98", hair: "#b9b4ad", style: "short", outfit: "suit", cloth: "#3c3f4a", beard: "moustache", grey: true },
  Leo: { skin: "#7a4a2c", hair: "#1c1410", style: "curly", outfit: "party", cloth: "#e2725b" },
  Nora: { skin: "#f3d3b8", hair: "#6b4226", style: "bob", outfit: "cardigan", cloth: "#d9a441", glasses: true },
  "Ms Grant": { skin: "#f5dac6", hair: "#e3c27a", style: "wavy", outfit: "blazer", cloth: "#2b3a55", earrings: "#f4efe6" },
  Jo: { skin: "#c48a5f", hair: "#2f2420", style: "buzz", outfit: "polo", cloth: "#2f9a92", hat: "cap", hatColor: "#2f9a92" },
  "Mrs Patel": { skin: "#a8704a", hair: "#55504c", style: "bun", outfit: "cardigan", cloth: "#8a3b4c", glasses: true, earrings: "#e2b13c", grey: true },
  Ash: { skin: "#e9c2a0", hair: "#4a3326", style: "shaggy", outfit: "hoodie", cloth: "#5d6f9c", beard: "stubble" },
  "Dr Okafor": { skin: "#5e3a24", hair: "#1a1310", style: "afro", outfit: "blazer", cloth: "#7a2f5a", glasses: true, earrings: "#e2b13c" },
};

const SKIN = ["#f3d2b3", "#e8b98f", "#c98e62", "#a66a43", "#7b4a2c"];
const HAIRS = ["#3b2a20", "#6b4226", "#a0582c", "#d9a441", "#1f1a17"];
const STYLES: Hair[] = ["short", "long", "bob", "curly", "side"];
const OUTFITS: Outfit[] = ["knit", "cardigan", "polo", "rain"];

/** The look of a character, from the first part of "Name, role". Unknown names get a steady random look. */
function lookOf(character: string): Look {
  const who = character.split(",")[0].trim();
  if (LOOKS[who]) return LOOKS[who];
  const h = hashString(who);
  return { skin: SKIN[h % SKIN.length], hair: HAIRS[(h >> 3) % HAIRS.length], style: STYLES[(h >> 6) % STYLES.length], outfit: OUTFITS[(h >> 9) % OUTFITS.length], cloth: "#5d7f6a" };
}

/** A shade of a colour: k < 0 darker, k > 0 lighter. */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function GuidePortrait({ name, accent, size = 44, className }: { name: string; accent: string; size?: number; className?: string }) {
  const L = lookOf(name);
  const uid = useId().replace(/:/g, "");
  const hairDark = shade(L.hair, -0.3);
  const skinShade = shade(L.skin, -0.14);
  const cloth = L.cloth;
  const clothDark = shade(cloth, -0.25);
  const brow = L.grey ? shade(L.hair, -0.35) : shade(L.hair, -0.2);

  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <clipPath id={`c${uid}`}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
        <radialGradient id={`b${uid}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor={accent} stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#c${uid})`}>
        <rect width="64" height="64" fill={`url(#b${uid})`} />
        <circle cx="32" cy="32" r="31" fill="none" stroke={accent} strokeOpacity="0.25" strokeWidth="2" />

        {/* hair that falls behind the shoulders */}
        <BackHair L={L} dark={hairDark} />

        {/* shoulders and clothes */}
        <Clothes L={L} cloth={cloth} dark={clothDark} />

        {/* neck, with the shadow of the chin */}
        <path d="M27 36h10v9.5c-1.6 1.6-3.3 2.4-5 2.4s-3.4-.8-5-2.4z" fill={L.skin} />
        <path d="M27 38.5c3 2.2 7 2.2 10 0V41c-3 2-7 2-10 0z" fill={skinShade} opacity="0.7" />
        <Collar L={L} cloth={cloth} dark={clothDark} />

        {/* head and ears */}
        <ellipse cx="20.4" cy="29" rx="2.4" ry="3.2" fill={L.skin} />
        <ellipse cx="43.6" cy="29" rx="2.4" ry="3.2" fill={L.skin} />
        <ellipse cx="20.8" cy="29.2" rx="1.1" ry="1.7" fill={skinShade} opacity="0.6" />
        <ellipse cx="43.2" cy="29.2" rx="1.1" ry="1.7" fill={skinShade} opacity="0.6" />
        <ellipse cx="32" cy="27.5" rx="11.6" ry="12.8" fill={L.skin} />
        {L.earrings && (
          <>
            <circle cx="20.6" cy="33.4" r="1.15" fill={L.earrings} />
            <circle cx="43.4" cy="33.4" r="1.15" fill={L.earrings} />
          </>
        )}

        {/* face */}
        <path d={`M24.4 23.4q2.6-1.6 5 -.2`} fill="none" stroke={brow} strokeWidth="1.3" strokeLinecap="round" />
        <path d={`M34.6 23.2q2.4-1.4 5 .2`} fill="none" stroke={brow} strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="27" cy="27.8" rx="1.55" ry="1.9" fill="#2a211c" />
        <ellipse cx="37" cy="27.8" rx="1.55" ry="1.9" fill="#2a211c" />
        <circle cx="27.6" cy="27.1" r="0.55" fill="#fff" />
        <circle cx="37.6" cy="27.1" r="0.55" fill="#fff" />
        <path d="M32 29.6q-1 2.6.2 3.2" fill="none" stroke={skinShade} strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="24.2" cy="32.4" r="2.1" fill="#ea8a78" opacity="0.32" />
        <circle cx="39.8" cy="32.4" r="2.1" fill="#ea8a78" opacity="0.32" />
        {L.freckles &&
          [
            [23.6, 31],
            [25.2, 31.8],
            [24.4, 32.9],
            [40.4, 31],
            [38.8, 31.8],
            [39.6, 32.9],
          ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.42" fill="#a5603a" opacity="0.7" />)}
        {L.beard === "full" ? (
          <>
            <path d="M20.8 28c.2 8.6 4.6 13.4 11.2 13.4S43 36.6 43.2 28c-1.4 3.8-3 5.4-5 5.6-1.6-1.4-3.6-1.9-6.2-1.9s-4.6.5-6.2 1.9c-2-.2-3.6-1.8-5-5.6z" fill={L.hair} />
            <path d="M28.6 35.4q3.4 1.6 6.8 0" fill="none" stroke="#8a3d2e" strokeWidth="1.2" strokeLinecap="round" />
          </>
        ) : (
          <path d="M28.4 34.6q3.6 2.6 7.2 0" fill="none" stroke="#7a3328" strokeWidth="1.25" strokeLinecap="round" />
        )}
        {L.beard === "moustache" && <path d="M27.6 33.4q2.2-1.8 4.4-.4q2.2-1.4 4.4.4q-2.2.8-4.4-.2q-2.2 1-4.4.2z" fill={L.hair} />}
        {L.beard === "stubble" && <path d="M22 31c1 6 5 9.4 10 9.4S41 37 42 31c-1 4.6-4.6 7.4-10 7.4S23 35.6 22 31z" fill={L.hair} opacity="0.28" />}

        {/* hair in front */}
        <FrontHair L={L} dark={hairDark} />

        {L.glasses && (
          <g fill="none" stroke="#2a211c" strokeWidth="1">
            <rect x="23.2" y="24.6" width="7.6" height="6.4" rx="2.6" fill="#fff" fillOpacity="0.18" />
            <rect x="33.2" y="24.6" width="7.6" height="6.4" rx="2.6" fill="#fff" fillOpacity="0.18" />
            <path d="M30.8 27.2q1.2-.8 2.4 0M23.2 27l-2.4-.6M40.8 27l2.4-.6" />
          </g>
        )}
        {L.hat && <Hat kind={L.hat} color={L.hatColor ?? cloth} />}
      </g>
    </svg>
  );
}

function BackHair({ L, dark }: { L: Look; dark: string }) {
  switch (L.style) {
    case "long":
      return <path d="M18.5 28C18 15 24 10.5 32 10.5S46 15 45.5 28l1.5 20c-4 2-8 1.6-10-1H27c-2 2.6-6 3-10 1z" fill={L.hair} />;
    case "ponytail":
      return <path d="M42 18c6 2 8.6 9 7.4 17-.6 4.4-2.6 8.4-5.4 10.6 1-5 .6-9.4-1-13.2z" fill={L.hair} stroke={dark} strokeWidth="0.6" />;
    case "bob":
      return <path d="M19 28c-.4-11 5.4-16.6 13-16.6S45.4 17 45 28l.6 11c-2.4 1.4-5.2 1.6-7.6.6H26c-2.4 1-5.2.8-7.6-.6z" fill={L.hair} />;
    case "wavy":
      return <path d="M18.6 27c-.4-11 5.6-16 13.4-16s13.8 5 13.4 16l1.2 12c.4 3-1.6 5-4 4.2-1.6 2-4.4 2-6-.2H27.4c-1.6 2.2-4.4 2.2-6 .2-2.4.8-4.4-1.2-4-4.2z" fill={L.hair} />;
    case "afro":
      return <ellipse cx="32" cy="22" rx="17.5" ry="15.5" fill={L.hair} />;
    default:
      return null;
  }
}

function FrontHair({ L, dark }: { L: Look; dark: string }) {
  const h = L.hair;
  switch (L.style) {
    case "short":
      return <path d="M20.4 26c-.6-9 4.6-13.6 11.6-13.6S44.2 17 43.6 26c-1.2-3.8-3.2-6.2-5.6-7-1.8 1.4-5 2-8.4 1.6-3.4-.4-6-1.4-7.4-2.4-1.2 1.6-1.6 4.2-1.8 7.8z" fill={h} />;
    case "side":
      return (
        <>
          <path d="M20.4 27c-1-9.6 4.6-14.6 11.8-14.6 7 0 12.2 4.6 11.4 13.8-1-2.6-2.4-4.4-4.2-5.4-4.8.4-10.4-.6-14.4-4.6-2.2 2.4-3.8 6.4-4.6 10.8z" fill={h} />
          <path d="M25.6 16.4c4 3.6 8.6 4.6 13.4 4.4" fill="none" stroke={dark} strokeWidth="0.7" opacity="0.6" />
        </>
      );
    case "long":
    case "ponytail":
      return (
        <>
          <path d="M20.2 27c-.4-9.4 4.8-14.6 11.8-14.6S44.2 17.6 43.8 27c-2.2-4-5.4-6.6-9.8-7.4-1.4 1.8-4.4 3.4-8.4 3.8-2.4.2-4 1.2-5.4 3.6z" fill={h} />
          <path d="M30 13c-2 3-5.6 5.8-9 7.4" fill="none" stroke={dark} strokeWidth="0.7" opacity="0.5" />
        </>
      );
    case "bun":
      return (
        <>
          <circle cx="32" cy="11.2" r="5.4" fill={h} />
          <path d="M27.4 11.6q4.6 2 9.2 0" fill="none" stroke={dark} strokeWidth="0.8" opacity="0.6" />
          <path d="M20.4 26.4c-.4-9 4.8-13.8 11.6-13.8s12 4.8 11.6 13.8c-1.8-4.4-5.6-7.2-11.6-7.2s-9.8 2.8-11.6 7.2z" fill={h} />
          <path d="M32 13v6" stroke={dark} strokeWidth="0.7" opacity="0.45" />
        </>
      );
    case "bob":
      return <path d="M19.8 27.6c-.6-9.8 4.8-15.4 12.2-15.4s12.8 5.6 12.2 15.4c-1.4-3.4-3-5.4-5.2-6.4H25.2c-2.4 1-4 3-5.4 6.4z" fill={h} />;
    case "wavy":
      return <path d="M20 27c-.8-9.4 4.6-14.8 12-14.8s12.8 5.4 12 14.8c-1.4-3.6-3.6-6-6.6-7.2-3.6 2.4-8.4 3.2-12.8 2.2-2 1.2-3.6 2.8-4.6 5z" fill={h} />;
    case "curly":
      return (
        <g fill={h}>
          {[
            [21.4, 22, 4.2],
            [24, 16.6, 4.4],
            [29, 13.4, 4.6],
            [35, 13.4, 4.6],
            [40, 16.6, 4.4],
            [42.6, 22, 4.2],
            [32, 17.6, 4],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      );
    case "afro":
      return <path d="M20.6 25c.6-6 5-9.4 11.4-9.4S42.8 19 43.4 25c-2.4-2.8-6.6-4.4-11.4-4.4S23 22.2 20.6 25z" fill={h} />;
    case "buzz":
      return <path d="M20.6 24.4c.4-7.4 5-11.4 11.4-11.4s11 4 11.4 11.4c-2.4-3.4-6.6-5-11.4-5s-9 1.6-11.4 5z" fill={h} opacity="0.85" />;
    case "shaggy":
      return <path d="M19.6 27.4c-1.4-10 4.6-15.6 12.4-15.6 7.6 0 13.4 5.4 12.4 15.4-.8-2.2-1.8-3.6-3.2-4.4l-.8 3.2-2-4.4-2.6 3-1.6-4-2.6 3.4-1.8-3.6-2.2 3.4-1.6-2.6-2.4 3.4c-.8-.6-1.4-.2-2 3.8z" fill={h} />;
  }
}

function Clothes({ L, cloth, dark }: { L: Look; cloth: string; dark: string }) {
  const body = "M6 64c1-11 10-18 26-18s25 7 26 18z";
  switch (L.outfit) {
    case "gilet":
      return (
        <>
          <path d={body} fill="#f3efe4" />
          <path d="M6 64c1-11 10-18 22-18l-1 18zM58 64c-1-11-10-18-22-18l1 18z" fill={cloth} />
          {[51, 55, 59].map((y) => (
            <path key={y} d={`M9 ${y}h18M37 ${y}h18`} stroke={dark} strokeWidth="0.7" opacity="0.6" />
          ))}
        </>
      );
    case "apron":
      return (
        <>
          <path d={body} fill="#f3efe4" />
          <path d="M22 52h20v12H22z" fill="#f8f4ea" />
          {[24.5, 29, 33.5, 38].map((x) => (
            <rect key={x} x={x} y="52" width="2" height="12" fill={cloth} />
          ))}
          <path d="M22 52l-5-6M42 52l5-6" stroke={cloth} strokeWidth="2.2" />
        </>
      );
    case "rain":
      return (
        <>
          <path d={body} fill={cloth} />
          <path d="M32 46v18" stroke={dark} strokeWidth="1.2" />
          <path d="M14 56h7M43 56h7" stroke={dark} strokeWidth="1" opacity="0.6" />
        </>
      );
    case "knit":
      return (
        <>
          <path d={body} fill={cloth} />
          {[14, 20, 26, 38, 44, 50].map((x) => (
            <path key={x} d={`M${x} 52v12`} stroke={dark} strokeWidth="1.1" strokeDasharray="1.6 1.4" opacity="0.7" />
          ))}
        </>
      );
    case "waiter":
      return (
        <>
          <path d={body} fill="#f6f3ec" />
          <path d="M6 64c1-11 10-18 22-18l2 18zM58 64c-1-11-10-18-22-18l-2 18z" fill={cloth} />
          <circle cx="31" cy="55" r="0.9" fill="#c9c4b8" />
          <circle cx="31" cy="60" r="0.9" fill="#c9c4b8" />
        </>
      );
    case "uniform":
      return (
        <>
          <path d={body} fill={cloth} />
          <path d="M26 46l6 9 6-9" fill="#f3efe4" />
          <path d="M44 54h7v3h-7z" fill="#e2b13c" />
          <circle cx="32" cy="58" r="1" fill="#e2b13c" />
        </>
      );
    case "suit":
    case "blazer":
      return (
        <>
          <path d={body} fill={cloth} />
          <path d="M25 46l7 14 7-14" fill={L.outfit === "suit" ? "#f6f3ec" : "#f1e6d6"} />
          <path d="M25 46l3 10-4 1zM39 46l-3 10 4 1z" fill={dark} />
          {L.outfit === "suit" && <path d="M32 48l-1.6 2 1.6 9 1.6-9z" fill="#8a2f2f" />}
          {L.outfit === "blazer" && L.glasses && <circle cx="42" cy="54" r="1.4" fill="#2a211c" />}
        </>
      );
    case "party":
      return (
        <>
          <path d={body} fill={cloth} />
          {[
            [14, 54],
            [22, 59],
            [44, 53],
            [50, 60],
            [37, 61],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" fill="#f6d06b" />
          ))}
          <path d="M26 46l6 7 6-7" fill="none" stroke={dark} strokeWidth="1.2" />
        </>
      );
    case "cardigan":
      return (
        <>
          <path d={body} fill={cloth} />
          <path d="M28 46l4 18 4-18" fill="#f3efe4" />
          {[54, 58, 62].map((y) => (
            <circle key={y} cx="35.4" cy={y} r="0.9" fill={dark} />
          ))}
        </>
      );
    case "polo":
      return (
        <>
          <path d={body} fill={cloth} />
          <rect x="40" y="53" width="8" height="4.4" rx="1" fill="#fffaf0" />
          <path d="M41.4 55.2h5" stroke={dark} strokeWidth="0.8" />
        </>
      );
    case "hoodie":
      return (
        <>
          <path d={body} fill={cloth} />
          <path d="M22 47c2 4 6 6 10 6s8-2 10-6" fill="none" stroke={dark} strokeWidth="2.4" />
          <path d="M29 52v6M35 52v6" stroke="#f3efe4" strokeWidth="0.9" strokeLinecap="round" />
        </>
      );
  }
}

function Collar({ L, cloth, dark }: { L: Look; cloth: string; dark: string }) {
  switch (L.outfit) {
    case "gilet":
    case "apron":
      return <path d="M27 45l5 4 5-4-1.6-1.4L32 46.4l-3.4-2.8z" fill="#fffaf0" stroke="#d8d1c2" strokeWidth="0.4" />;
    case "rain":
      return <path d="M25 46c2-2 4.4-2.6 7-2.6s5 .6 7 2.6l-1 3H26z" fill={dark} />;
    case "knit":
      return <path d="M25.6 45.6c2-1.6 4-2 6.4-2s4.4.4 6.4 2l-.8 2.4c-1.8-1-3.6-1.4-5.6-1.4s-3.8.4-5.6 1.4z" fill={dark} />;
    case "waiter":
      return (
        <>
          <path d="M27 45l5 4 5-4-1.6-1.4L32 46.4l-3.4-2.8z" fill="#fffaf0" stroke="#d8d1c2" strokeWidth="0.4" />
          <path d="M28.6 48.6l3.4 1.6 3.4-1.6v3.2l-3.4-1.6-3.4 1.6z" fill="#1d1f24" />
        </>
      );
    case "uniform":
      return <path d="M26.6 47c1.6 1.6 3.4 2.4 5.4 2.4s3.8-.8 5.4-2.4l1.4 2.6c-2 2-4.4 3-6.8 3s-4.8-1-6.8-3z" fill="#c8102e" />;
    case "suit":
      return <path d="M27.4 45l4.6 3.4 4.6-3.4-1.4-1.2L32 46l-3.2-2.2z" fill="#fffaf0" />;
    default:
      return <path d="M27 45.4c1.6 1.4 3.2 2 5 2s3.4-.6 5-2" fill="none" stroke={cloth === "#fffaf0" ? "#ccc" : dark} strokeWidth="1" opacity="0.7" />;
  }
}

function Hat({ kind, color }: { kind: "beanie" | "skipper" | "cap"; color: string }) {
  const dark = shade(color, -0.25);
  if (kind === "beanie")
    return (
      <>
        <path d="M19.4 22.6c-.4-8.4 5.2-13.6 12.6-13.6s13 5.2 12.6 13.6z" fill={color} />
        <rect x="18.8" y="20.6" width="26.4" height="4.6" rx="2.2" fill={dark} />
        <circle cx="32" cy="8.4" r="3.2" fill="#f3efe4" />
        {[24, 28, 32, 36, 40].map((x) => (
          <path key={x} d={`M${x} 13v7`} stroke={dark} strokeWidth="0.7" opacity="0.6" />
        ))}
      </>
    );
  if (kind === "skipper")
    return (
      <>
        <path d="M18.6 20.4c0-6 6-9.6 13.4-9.6s13.4 3.6 13.4 9.6z" fill={color} />
        <rect x="19" y="18.6" width="26" height="3.4" rx="1.2" fill="#f3efe4" />
        <path d="M20 22h24c-2 3-6 3.6-12 3.6S22 25 20 22z" fill="#16181c" />
        <circle cx="32" cy="15" r="1.6" fill="#e2b13c" />
      </>
    );
  return (
    <>
      <path d="M20.2 21.4c-.2-6.6 5-10.6 11.8-10.6s12 4 11.8 10.6z" fill={color} />
      <path d="M20 21.2h26c1.4 0 1.4 2.6 0 2.6H20z" fill={dark} />
      <circle cx="32" cy="11" r="1.1" fill={dark} />
    </>
  );
}
