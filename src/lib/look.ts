/**
 * Come Back's looks, so the companion can match the real horse: coat colour, face and leg markings, mane.
 * Colours are flat paints for the SVG companion; the stage (1–5) only deepens the coat slightly.
 */
export const COATS = {
  bay: { label: "Bai", coat: "#A85C38", shade: "#8E4A2C", light: "#C07A52", mane: "#231C19", maneDark: "#3A302B", points: "#231C19", muzzle: "#5E3A2C", ear: "#C98A70" },
  darkbay: { label: "Bai brun", coat: "#6E3B24", shade: "#58301D", light: "#8A5236", mane: "#1A1412", maneDark: "#33291F", points: "#1A1412", muzzle: "#3E2A20", ear: "#A87562" },
  chestnut: { label: "Alezan", coat: "#B9632F", shade: "#9C5026", light: "#D2824C", mane: "#A4521F", maneDark: "#7E3D17", points: "#9C5026", muzzle: "#7A4A30", ear: "#E0A07A" },
  black: { label: "Noir", coat: "#2E2A28", shade: "#211E1C", light: "#45403C", mane: "#141211", maneDark: "#2A2624", points: "#141211", muzzle: "#3A3431", ear: "#6B5E58" },
  grey: { label: "Gris", coat: "#C9C7C2", shade: "#AAA7A1", light: "#E2E0DB", mane: "#8C8983", maneDark: "#6E6B66", points: "#8C8983", muzzle: "#6E6863", ear: "#D9B5A8" },
  palomino: { label: "Palomino", coat: "#E2B45E", shade: "#C99A47", light: "#F0CD86", mane: "#F6EBD2", maneDark: "#DCCBA6", points: "#C99A47", muzzle: "#8A6A44", ear: "#F2C9A4" },
  buckskin: { label: "Isabelle", coat: "#D9B072", shade: "#BF955A", light: "#EBC992", mane: "#231C19", maneDark: "#3A302B", points: "#231C19", muzzle: "#5E4A36", ear: "#E9B998" },
} as const;
export type CoatId = keyof typeof COATS;

export const FACES = { none: "Aucune", star: "Étoile", "star-stripe": "Étoile et liste", blaze: "Liste large", bald: "Belle face" } as const;
export type FaceId = keyof typeof FACES;

export const SOCKS = { none: "Aucune", front: "Avant", hind: "Arrière", four: "Les quatre" } as const;
export type SocksId = keyof typeof SOCKS;

export const MANES = { auto: "Selon la robe", black: "Noire", flaxen: "Crins lavés (clairs)", grey: "Grise" } as const;
export type ManeId = keyof typeof MANES;

export interface Look {
  coat: CoatId;
  face: FaceId;
  socks: SocksId;
  mane: ManeId;
}
export const DEFAULT_LOOK: Look = { coat: "bay", face: "star-stripe", socks: "none", mane: "auto" };

const MANE_PAINT: Record<Exclude<ManeId, "auto">, [string, string]> = {
  black: ["#1D1714", "#3A302B"],
  flaxen: ["#F3E6C8", "#D8C49A"],
  grey: ["#9B9893", "#77746F"],
};

function darken(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.round(v * (1 - k)));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("")}`;
}

/** The paints for one look at one growth stage. */
export function paints(look: Look, stage: number) {
  const c = COATS[look.coat] ?? COATS.bay;
  const k = (stage - 1) * 0.03;
  const [mane, maneDark] = look.mane === "auto" ? [c.mane, c.maneDark] : MANE_PAINT[look.mane];
  return { coat: darken(c.coat, k), shade: darken(c.shade, k), light: darken(c.light, k), mane, maneDark, points: c.points, muzzle: c.muzzle, ear: c.ear };
}
