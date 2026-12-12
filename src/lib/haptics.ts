let enabled = true;
export function setHaptics(v: boolean) {
  enabled = v;
}
/** Vibration API (Android/desktop). iOS Safari does not expose it: the call is a no-op there. */
export function haptic(kind: "light" | "success" | "error" = "light") {
  if (!enabled || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  try {
    navigator.vibrate(kind === "light" ? 8 : kind === "success" ? [12, 40, 18] : [30, 40, 30]);
  } catch {
    /* ignore */
  }
}
