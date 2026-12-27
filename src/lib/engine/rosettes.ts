/**
 * Show rosettes ("flots" in French), won with the streak of days. The colours follow the British and Irish
 * show ring: yellow for third, blue for second, red for first, and a tricolour for the champion.
 */
export const ROSETTES = [
  { days: 3, name: "Flot jaune", place: "3e place", colors: ["#f2c230", "#e0a91c", "#f7d968"] },
  { days: 7, name: "Flot bleu", place: "2e place", colors: ["#2f6fb8", "#265a96", "#5c93d1"] },
  { days: 14, name: "Flot rouge", place: "1re place", colors: ["#c8362e", "#a52a24", "#e0615a"] },
  { days: 30, name: "Flot de championne", place: "Championne", colors: ["#c8362e", "#2f6fb8", "#f2c230"] },
] as const;

export type RosetteDef = (typeof ROSETTES)[number];
