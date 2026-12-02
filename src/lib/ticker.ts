/**
 * Tiny pub/sub store for the fixed "year ticker".
 * The Timeline writes to it on every scroll tick; the ticker updates the DOM
 * directly (no React re-renders while scrolling).
 */
export interface TickerState {
  year: number;
  visible: boolean;
}

export const tickerState: TickerState = { year: -753, visible: false };

const listeners = new Set<() => void>();

export function setTicker(next: Partial<TickerState>) {
  Object.assign(tickerState, next);
  listeners.forEach((fn) => fn());
}

export function subscribeTicker(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
