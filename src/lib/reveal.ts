import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Generic scroll reveals, driven by data attributes:
 *  [data-reveal]          → words/chars slide up out of a mask
 *  [data-reveal="chars"]  → same, tighter stagger
 *  [data-fade]            → fade + rise
 *  [data-line]            → horizontal rule draws itself
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const inner = el.querySelectorAll(".w-in, .c-in");
        if (!inner.length) return;
        gsap.from(inner, {
          yPercent: 118,
          duration: 1.25,
          ease: "expo.out",
          stagger: el.dataset.reveal === "chars" ? 0.045 : 0.06,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        const delay = Number(el.dataset.fade) || 0;
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 1.3,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.8,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });
    },
    { scope },
  );
}
