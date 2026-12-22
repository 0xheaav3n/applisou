"use client";

import { useSyncExternalStore } from "react";

/** Whether the dark theme is applied (AppShell sets html[data-theme] from the profile or the phone). */
function read() {
  return document.documentElement.dataset.theme === "dark";
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export function useDarkTheme(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}
