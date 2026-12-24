import type { ToolId } from "@/content/grooming";

/** The grooming tools, drawn flat in the same paper style as the rest of the game (viewBox 48 × 48). */
export function ToolIcon({ id, size = 48 }: { id: ToolId; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      {SHAPES[id]}
    </svg>
  );
}

const SHAPES: Record<ToolId, React.ReactNode> = {
  headcollar: (
    <g fill="none" strokeLinecap="round">
      <path d="M14 10C10 18 10 28 16 34C22 38 30 36 34 30C38 22 36 14 30 10" stroke="#C4372C" strokeWidth="4" />
      <path d="M12 22h24" stroke="#C4372C" strokeWidth="4" />
      <rect x="20" y="31" width="8" height="6" rx="2" fill="#E2C176" />
      <path d="M24 37c0 4-4 6-2 9" stroke="#D9C9A6" strokeWidth="2.4" />
    </g>
  ),
  "hoof-pick": (
    <g>
      <rect x="8" y="21" width="22" height="7" rx="3.5" fill="#3E7BB8" />
      <rect x="10" y="22.4" width="18" height="1.6" rx="0.8" fill="#8EB8E0" />
      <path d="M30 24.5h6c4 0 6 3 6 6 0 3-2 5-5 5" stroke="#9AA3AC" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M37 35.5l-2 3" stroke="#9AA3AC" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),
  "curry-comb": (
    <g>
      <ellipse cx="24" cy="26" rx="16" ry="12" fill="#C4372C" />
      <ellipse cx="24" cy="26" rx="11" ry="8" fill="none" stroke="#8A2A22" strokeWidth="1.6" />
      <ellipse cx="24" cy="26" rx="6" ry="4" fill="none" stroke="#8A2A22" strokeWidth="1.6" />
      <path d="M14 16c6-6 14-6 20 0" stroke="#E8857A" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  "dandy-brush": (
    <g>
      <rect x="8" y="14" width="32" height="10" rx="3" fill="#B8875A" />
      <rect x="8" y="14" width="32" height="3" rx="1.5" fill="#D2A87A" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${10 + i * 2.8} 24l${(i % 2) - 0.5} 13`} stroke="#E2C176" strokeWidth="1.6" strokeLinecap="round" />
      ))}
    </g>
  ),
  "body-brush": (
    <g>
      <ellipse cx="24" cy="21" rx="16" ry="8" fill="#5A3920" />
      <path d="M11 18h26" stroke="#2A1A10" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="24" cy="29" rx="15" ry="5" fill="#2E2A26" />
      <path d="M12 29c4 3 20 3 24 0" stroke="#5E5A54" strokeWidth="1" fill="none" />
    </g>
  ),
  "mane-comb": (
    <g>
      <rect x="8" y="14" width="32" height="6" rx="1.5" fill="#B9BFC9" />
      <rect x="8" y="14" width="32" height="2" fill="#F4F6F9" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={9 + i * 2.6} y="20" width="1.3" height="14" rx="0.6" fill="#9AA3AC" />
      ))}
    </g>
  ),
  sponge: (
    <g>
      <rect x="9" y="14" width="30" height="20" rx="7" fill="#F2C94C" />
      <rect x="9" y="14" width="30" height="6" rx="3" fill="#F8DE84" />
      {[[16, 24], [24, 28], [31, 23], [20, 30], [29, 30], [15, 19], [33, 18]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.4 + (i % 2) * 0.5} fill="#D6A62E" />
      ))}
    </g>
  ),
  "fly-spray": (
    <g>
      <rect x="15" y="20" width="18" height="22" rx="4" fill="#3FA07A" />
      <rect x="18" y="26" width="12" height="8" rx="1.5" fill="#E9F5EE" />
      <path d="M20 29h8M20 31.5h5" stroke="#3FA07A" strokeWidth="1" />
      <path d="M20 20v-5h8l4 3h3v3h-7" fill="#2E3740" />
      <path d="M20 14h6" stroke="#2E3740" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="16" r="1.2" fill="#9ED3E6" />
      <circle cx="43" cy="20" r="1" fill="#9ED3E6" />
      <circle cx="41" cy="12" r="0.9" fill="#9ED3E6" />
    </g>
  ),
  rug: (
    <g>
      <path d="M6 18c6-4 30-4 36 0v16c-6 4-30 4-36 0Z" fill="#2F4A78" />
      <path d="M6 34c6 4 30 4 36 0" stroke="#F2C14E" strokeWidth="2.4" fill="none" />
      <path d="M6 18c6-4 30-4 36 0" stroke="#4A6AA2" strokeWidth="2" fill="none" />
      <path d="M16 36v6M32 36v6" stroke="#1A2740" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
};
