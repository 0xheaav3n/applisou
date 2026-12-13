import { hashString } from "@/lib/engine/random";

/**
 * A friendly, generic illustrated bust for a scripted character. Everything is derived from
 * the name (hair, skin, style) so each character always looks the same, tinted with the
 * colour of their step of the journey. Purely decorative: it depicts nobody real.
 */
const SKIN = ["#f3d2b3", "#e8b98f", "#c98e62", "#a66a43", "#7b4a2c", "#f6dcc4"];
const HAIR = ["#3b2a20", "#6b4226", "#a0582c", "#d9a441", "#1f1a17", "#8a8580", "#b5402a"];

export function GuidePortrait({ name, accent, size = 44, className }: { name: string; accent: string; size?: number; className?: string }) {
  const h = hashString(name);
  const skin = SKIN[h % SKIN.length];
  const hair = HAIR[(h >> 3) % HAIR.length];
  const style = (h >> 6) % 4; // 0 short, 1 long, 2 bun, 3 curly
  const glasses = (h >> 9) % 5 === 0;
  const id = `gp${h % 100000}`;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <circle cx="24" cy="24" r="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="48" height="48" fill={accent} opacity="0.22" />
        <circle cx="24" cy="24" r="24" fill="#fffaf0" opacity="0.35" />
        {style === 1 && <path d="M12 22c0-10 5-15 12-15s12 5 12 15v16H12z" fill={hair} />}
        {/* shoulders */}
        <path d="M6 50c1-9 8-13 18-13s17 4 18 13z" fill={accent} />
        <path d="M19 37.5l5 5 5-5" fill="none" stroke="#fffaf0" strokeWidth="1.6" strokeLinejoin="round" opacity="0.8" />
        <rect x="20.5" y="29" width="7" height="8" rx="3" fill={skin} />
        {/* head */}
        <ellipse cx="24" cy="22" rx="8.6" ry="9.6" fill={skin} />
        <circle cx="15.6" cy="23" r="1.8" fill={skin} />
        <circle cx="32.4" cy="23" r="1.8" fill={skin} />
        {style === 0 && <path d="M15.2 20c-.4-7 4-10 8.8-10s9.4 3 8.8 10c-2-3.6-6-4.6-9.6-4.4-3.4.2-6.4 1.6-8 4.4z" fill={hair} />}
        {style === 1 && <path d="M15.2 21c-.2-7 4-11 8.8-11s9 4 8.8 11c-3-4-7-5.2-11-4.4-2.6.6-4.8 2.2-6.6 4.4z" fill={hair} />}
        {style === 2 && (
          <>
            <circle cx="24" cy="9.5" r="4.2" fill={hair} />
            <path d="M15.2 20.5c-.2-6.6 4-10 8.8-10s9 3.4 8.8 10c-2.4-3.4-5.6-5-8.8-5s-6.4 1.6-8.8 5z" fill={hair} />
          </>
        )}
        {style === 3 &&
          [
            [16, 18],
            [18.5, 14],
            [22.5, 12],
            [26.5, 12],
            [30, 14],
            [32, 18],
          ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill={hair} />)}
        {/* face */}
        <circle cx="20.6" cy="23.4" r="1.15" fill="#2b2420" />
        <circle cx="27.4" cy="23.4" r="1.15" fill="#2b2420" />
        <circle cx="19" cy="27" r="1.6" fill="#e98a7a" opacity="0.35" />
        <circle cx="29" cy="27" r="1.6" fill="#e98a7a" opacity="0.35" />
        <path d="M21.2 27.6q2.8 2.4 5.6 0" fill="none" stroke="#2b2420" strokeWidth="1.1" strokeLinecap="round" />
        {glasses && (
          <g fill="none" stroke="#2b2420" strokeWidth="0.9">
            <circle cx="20.6" cy="23.4" r="2.8" />
            <circle cx="27.4" cy="23.4" r="2.8" />
            <path d="M23.4 23.2h1.2" />
          </g>
        )}
      </g>
    </svg>
  );
}
