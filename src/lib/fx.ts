"use client";

/** Visual effects that live above every screen (see components/CoinFlight). */
export interface CoinFlightDetail {
  x: number;
  y: number;
  amount: number;
}

/** Sends a burst of coins from a point on screen to the coin counter. */
export function flyCoins(from: Element | { x: number; y: number }, amount: number) {
  if (typeof window === "undefined" || amount <= 0) return;
  let x: number;
  let y: number;
  if (from instanceof Element) {
    const r = from.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else ({ x, y } = from);
  window.dispatchEvent(new CustomEvent<CoinFlightDetail>("eo:coins", { detail: { x, y, amount } }));
}
