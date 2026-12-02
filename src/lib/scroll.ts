import Lenis from "lenis";

/**
 * Single Lenis instance shared by the whole app.
 * It's driven by GSAP's ticker (see App.tsx) so ScrollTrigger and Lenis stay in sync.
 */
export const lenis = new Lenis({
  duration: 1.3,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  autoRaf: false,
});

export function scrollToTarget(target: string | number | HTMLElement, offset = 0) {
  lenis.scrollTo(target as never, {
    offset,
    duration: 2,
    easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  });
}
