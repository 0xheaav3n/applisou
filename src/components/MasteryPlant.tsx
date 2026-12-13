import type { MasteryState } from "@/lib/engine/srs";

/** Five growth stages, from a seed to a flowering little tree: each word "grows" as it is reviewed. */
export const PLANT_ORDER: MasteryState[] = ["new", "learning", "review", "almost", "mastered"];

const LEAF = "#5fae6e";
const LEAF_D = "#3f8a52";
const STEM = "#4d8f4f";

export function MasteryPlant({ state, size = 32, className }: { state: MasteryState; size?: number; className?: string }) {
  const stage = PLANT_ORDER.indexOf(state);
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
      {/* the pot */}
      <path d="M8.5 22h15l-1.6 7.2a1.6 1.6 0 0 1-1.56 1.3h-8.68a1.6 1.6 0 0 1-1.56-1.3z" fill="#d9825b" />
      <rect x="7.5" y="20.5" width="17" height="3" rx="1.2" fill="#e8956c" />
      <path d="M9.6 25.2h12.8" stroke="#c46f4b" strokeWidth="0.8" opacity="0.6" />
      <ellipse cx="16" cy="21" rx="7.2" ry="1.3" fill="#7a5235" />

      {stage === 0 && (
        <g>
          <ellipse cx="16" cy="19.6" rx="2.4" ry="1.7" fill="#a5733f" />
          <path d="M15 19.1q1-.8 2.2-.2" stroke="#c99560" strokeWidth="0.7" fill="none" strokeLinecap="round" />
        </g>
      )}

      {stage === 1 && (
        <g>
          <path d="M16 21v-4.5" stroke={STEM} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 17.4c-1.2-2.6-3.6-2.9-4.6-2.2.6 1.6 2.6 2.7 4.6 2.2z" fill={LEAF} />
          <path d="M16 16.6c1.1-2.6 3.6-3 4.6-2.3-.6 1.6-2.6 2.8-4.6 2.3z" fill={LEAF_D} />
        </g>
      )}

      {stage === 2 && (
        <g>
          <path d="M16 21V10.5" stroke={STEM} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 17.8c-1.6-2.8-4.4-3-5.6-2.2.8 1.8 3.2 3 5.6 2.2z" fill={LEAF} />
          <path d="M16 15.6c1.6-2.8 4.4-3 5.6-2.2-.8 1.8-3.2 3-5.6 2.2z" fill={LEAF_D} />
          <path d="M16 12.8c-1.3-2.4-3.6-2.6-4.6-1.9.6 1.6 2.6 2.5 4.6 1.9z" fill={LEAF_D} />
          <path d="M16 11c.2-2.3 1.8-3.4 3-3.2-.1 1.7-1.4 3-3 3.2z" fill={LEAF} />
        </g>
      )}

      {stage === 3 && (
        <g>
          <path d="M16 21V9" stroke={STEM} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="14.5" r="4.2" fill={LEAF_D} />
          <circle cx="20" cy="14" r="4.4" fill={LEAF_D} />
          <circle cx="16" cy="11" r="5" fill={LEAF} />
          <circle cx="13.6" cy="9.6" r="1.6" fill="#7cc487" opacity="0.8" />
          {/* a bud about to open */}
          <ellipse cx="19.4" cy="9" rx="1.5" ry="2" fill="#f4c04a" />
          <path d="M18.4 10.2q1 .9 2 0" stroke={LEAF_D} strokeWidth="0.8" fill="none" />
        </g>
      )}

      {stage === 4 && (
        <g>
          <path d="M16 21v-6" stroke="#8a5a36" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="10.6" cy="12.4" r="5" fill={LEAF_D} />
          <circle cx="21.4" cy="12.2" r="5.1" fill={LEAF_D} />
          <circle cx="16" cy="8.6" r="6.2" fill={LEAF} />
          <circle cx="13" cy="6.6" r="2" fill="#7cc487" opacity="0.8" />
          {[
            [11, 12],
            [20.6, 10.6],
            [16.4, 5.4],
            [18.2, 13.6],
            [13.4, 9.6],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="1.35" fill={i % 2 ? "#f7a3b5" : "#fff3d6"} />
              <circle cx={x} cy={y} r="0.5" fill="#f4c04a" />
            </g>
          ))}
          <path d="M26.5 4.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="#f4c04a" />
        </g>
      )}
    </svg>
  );
}
