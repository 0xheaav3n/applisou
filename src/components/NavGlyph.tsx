/**
 * Duotone glyphs for the bottom navigation: a filled shape under a rounded outline.
 * Inactive tabs stay quiet (light fill, muted outline); the active tab gets its colours.
 */
export type NavGlyphName = "home" | "map" | "book" | "chat" | "user";

const TONES: Record<NavGlyphName, { a: string; b: string; ink: string }> = {
  home: { a: "#ee7e3f", b: "#fde1cf", ink: "#a24a1c" },
  map: { a: "#2f9a92", b: "#d8efec", ink: "#1f6e68" },
  book: { a: "#2b7a4b", b: "#dcebe1", ink: "#1d5434" },
  chat: { a: "#f4b73c", b: "#fcedc6", ink: "#7a5512" },
  user: { a: "#6b63c9", b: "#e5e3f8", ink: "#4c45a0" },
};

export function NavGlyph({ name, active, size = 26 }: { name: NavGlyphName; active: boolean; size?: number }) {
  const t = TONES[name];
  const a = active ? t.a : "#e9dfcc";
  const b = active ? t.b : "#f6efe2";
  const ink = active ? t.ink : "#8d8779";
  const sw = active ? 2.2 : 2;
  const line = { fill: "none", stroke: ink, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} aria-hidden="true">
      {name === "home" && (
        <>
          <path d="M6.5 12.5V22a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-9.5" fill={b} />
          <path d="M3.5 13.2 14 4.5l10.5 8.7" fill={a} />
          <path d="M11.5 24v-5.5a2.5 2.5 0 0 1 5 0V24" fill={a} />
          <path d="M3.5 13.2 14 4.5l10.5 8.7M6.5 11.5V22a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V11.5M11.5 24v-5.5a2.5 2.5 0 0 1 5 0V24" {...line} />
        </>
      )}
      {name === "map" && (
        <>
          <path d="M4 7.5 10 5v16l-6 2.5z" fill={a} />
          <path d="M10 5l8 3v16l-8-3z" fill={b} />
          <path d="M18 8l6-2.5v16L18 24z" fill={a} />
          <path d="M4 7.5 10 5l8 3 6-2.5v16L18 24l-8-3-6 2.5zM10 5v16M18 8v16" {...line} />
        </>
      )}
      {name === "book" && (
        <>
          <rect x="5.5" y="3.5" width="17" height="21" rx="2.5" fill={b} />
          <path d="M5.5 6a2.5 2.5 0 0 1 2.5-2.5h2.5v21H8A2.5 2.5 0 0 1 5.5 22z" fill={a} />
          <path d="M14 9h5M14 12.5h4" {...line} />
          <rect x="5.5" y="3.5" width="17" height="21" rx="2.5" {...line} />
          <path d="M10.5 3.5v21" {...line} />
        </>
      )}
      {name === "chat" && (
        <>
          <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h13A2.5 2.5 0 0 1 23 6.5v10a2.5 2.5 0 0 1-2.5 2.5H13l-5 4.5V19h-.5A2.5 2.5 0 0 1 5 16.5z" fill={a} />
          <path d="M9.5 9.5h9M9.5 13.5h6" {...line} stroke={active ? "#fffdf8" : ink} />
          <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h13A2.5 2.5 0 0 1 23 6.5v10a2.5 2.5 0 0 1-2.5 2.5H13l-5 4.5V19h-.5A2.5 2.5 0 0 1 5 16.5z" {...line} />
        </>
      )}
      {name === "user" && (
        <>
          <path d="M5 24c.6-5 4.2-7.5 9-7.5s8.4 2.5 9 7.5z" fill={a} />
          <circle cx="14" cy="9.5" r="5" fill={b} />
          <circle cx="14" cy="9.5" r="5" {...line} />
          <path d="M5 24c.6-5 4.2-7.5 9-7.5s8.4 2.5 9 7.5z" {...line} />
        </>
      )}
    </svg>
  );
}
