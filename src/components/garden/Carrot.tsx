import type { CarrotStage } from "@/lib/engine/garden";

const LEAF = "#4E9A52";
const LEAF_D = "#357A40";
const LEAF_L = "#7CC26E";
const ORANGE = "#EE8A2F";
const ORANGE_D = "#C9641C";
const SOIL = "#6B4428";
const SOIL_L = "#8A5C38";

/** One plot of the patch (viewBox 40 × 44): leaves that grow with the word, the top of the carrot showing when it is big. */
export function Carrot({ stage, size = 44, sway = true }: { stage: CarrotStage; size?: number; sway?: boolean }) {
  return (
    <svg viewBox="0 0 40 44" width={size} height={(size * 44) / 40} aria-hidden>
      {/* the mound of soil */}
      <ellipse cx="20" cy="37" rx="15" ry="5.5" fill={SOIL} />
      <ellipse cx="20" cy="35.6" rx="12" ry="3.6" fill={SOIL_L} />
      {stage >= 2 && (
        <g>
          <path d={stage === 3 ? "M13.5 35.5C13.5 30 16.5 27.6 20 27.6S26.5 30 26.5 35.5Z" : "M15.5 35.5C15.5 31.6 17.6 29.8 20 29.8S24.5 31.6 24.5 35.5Z"} fill={ORANGE} />
          <path d={stage === 3 ? "M16 31.5h3M21.5 33h3" : "M17.5 32.6h2"} stroke={ORANGE_D} strokeWidth="0.9" strokeLinecap="round" />
        </g>
      )}
      <g className={sway ? "garden-sway" : undefined}>
        {stage === 0 && (
          <g>
            <path d="M20 35V29" stroke={LEAF_D} strokeWidth="1.4" strokeLinecap="round" />
            <path d="M20 30C17 30 15.5 28 15.5 26C18 26 20 27.5 20 30Z" fill={LEAF} />
            <path d="M20 30C23 30 24.5 28 24.5 26C22 26 20 27.5 20 30Z" fill={LEAF_L} />
          </g>
        )}
        {stage === 1 && (
          <g fill="none" strokeLinecap="round">
            <path d="M20 34C19 28 16 23 12.5 20.5" stroke={LEAF_D} strokeWidth="1.6" />
            <path d="M20 34C20 27 20 21 20 16" stroke={LEAF} strokeWidth="1.6" />
            <path d="M20 34C21 28 24 23 27.5 20.5" stroke={LEAF} strokeWidth="1.6" />
            <g fill={LEAF}>
              <ellipse cx="12.8" cy="21" rx="2.6" ry="1.5" transform="rotate(-35 12.8 21)" />
              <ellipse cx="20" cy="16.6" rx="1.6" ry="2.6" />
              <ellipse cx="27.2" cy="21" rx="2.6" ry="1.5" transform="rotate(35 27.2 21)" fill={LEAF_L} />
            </g>
          </g>
        )}
        {stage >= 2 && (
          <g fill="none" strokeLinecap="round">
            {[
              ["M20 31C17 24 12 18 7 15", LEAF_D],
              ["M20 31C18.5 22 16 14 13 8", LEAF],
              ["M20 31C20 22 20.5 13 21 5", LEAF_L],
              ["M20 31C22 22 25 15 29 9", LEAF],
              ["M20 31C23 25 28 20 33.5 17", LEAF_D],
            ].map(([d, c], i) => (
              <path key={i} d={d} stroke={c} strokeWidth="1.8" />
            ))}
            <g fill={LEAF}>
              {[[7.5, 15.4, -50], [13.2, 8.6, -25], [21, 5.6, 0], [28.8, 9.4, 28], [33, 17.2, 55]].map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx="3.4" ry="1.9" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 ? LEAF_L : LEAF} />
              ))}
            </g>
          </g>
        )}
      </g>
      {stage === 3 && (
        <g fill="#FFE28A">
          <path d="M33 26l1-2.6 1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1Z" className="garden-twinkle" />
          <path d="M6 28l.7-1.8.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7Z" className="garden-twinkle [animation-delay:-1.2s]" />
        </g>
      )}
    </svg>
  );
}

/** The whole carrot, pulled out of the ground (viewBox 40 × 64). */
export function WholeCarrot({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 64" width={size} height={(size * 64) / 40} aria-hidden>
      <g fill="none" strokeLinecap="round">
        <path d="M20 24C17 17 12 12 8 9" stroke={LEAF_D} strokeWidth="1.8" />
        <path d="M20 24C19.5 16 19.5 9 20 3" stroke={LEAF_L} strokeWidth="1.8" />
        <path d="M20 24C23 17 27 12 32 9" stroke={LEAF} strokeWidth="1.8" />
      </g>
      <path d="M12.5 25C12.5 22.5 15.8 21.5 20 21.5S27.5 22.5 27.5 25C27.5 36 23 50 20.6 59.5C20.4 60.4 19.6 60.4 19.4 59.5C17 50 12.5 36 12.5 25Z" fill={ORANGE} />
      <path d="M15 30h4M21 35h4M16 41h3.4M20.5 47h2.6" stroke={ORANGE_D} strokeWidth="1" strokeLinecap="round" />
      <path d="M14.6 25.5C15 33 16.6 41 18.4 49" stroke="#F6B26B" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
