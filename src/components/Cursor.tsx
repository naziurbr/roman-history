import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom cursor: a lagging ring + a precise dot.
 *  - links / buttons   → ring grows & inverts
 *  - [data-cursor="X"] → ring becomes a gold label with text X
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ringEl = ring.current!;
    const dotEl = dot.current!;
    const labelEl = label.current!;

    document.documentElement.classList.add("has-cursor");
    gsap.set([ringEl, dotEl], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const rx = gsap.quickTo(ringEl, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ringEl, "y", { duration: 0.55, ease: "power3" });
    const dx = gsap.quickTo(dotEl, "x", { duration: 0.08, ease: "none" });
    const dy = gsap.quickTo(dotEl, "y", { duration: 0.08, ease: "none" });

    let shown = false;
    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([ringEl, dotEl], { opacity: 1, duration: 0.4 });
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };

    const setState = (mode: "idle" | "link" | "label", text = "") => {
      if (mode === "label") {
        labelEl.textContent = text;
        gsap.to(ringEl, {
          width: 104,
          height: 104,
          backgroundColor: "#c9a24b",
          borderColor: "#c9a24b",
          duration: 0.5,
          ease: "expo.out",
        });
        gsap.to(labelEl, { opacity: 1, scale: 1, duration: 0.4 });
        gsap.to(dotEl, { scale: 0, duration: 0.3 });
        ringEl.style.mixBlendMode = "normal";
      } else if (mode === "link") {
        gsap.to(ringEl, {
          width: 68,
          height: 68,
          backgroundColor: "#ffffff",
          borderColor: "#ffffff",
          duration: 0.45,
          ease: "expo.out",
        });
        gsap.to(labelEl, { opacity: 0, scale: 0.6, duration: 0.2 });
        gsap.to(dotEl, { scale: 0, duration: 0.3 });
        ringEl.style.mixBlendMode = "difference";
      } else {
        gsap.to(ringEl, {
          width: 38,
          height: 38,
          backgroundColor: "rgba(255,255,255,0)",
          borderColor: "rgba(239,231,214,0.7)",
          duration: 0.45,
          ease: "expo.out",
        });
        gsap.to(labelEl, { opacity: 0, scale: 0.6, duration: 0.2 });
        gsap.to(dotEl, { scale: 1, duration: 0.3 });
        ringEl.style.mixBlendMode = "difference";
      }
    };

    let current = "idle";
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, [data-hover]",
      );
      let next = "idle";
      let text = "";
      if (t?.dataset.cursor) {
        next = "label:" + t.dataset.cursor;
        text = t.dataset.cursor;
      } else if (t) {
        next = "link";
      }
      if (next === current) return;
      current = next;
      if (next.startsWith("label")) setState("label", text);
      else setState(next as "idle" | "link");
    };

    const leave = () => gsap.to([ringEl, dotEl], { opacity: 0, duration: 0.3 });
    const enter = () => {
      if (shown) gsap.to([ringEl, dotEl], { opacity: 1, duration: 0.3 });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[120] flex items-center justify-center rounded-full border opacity-0"
        style={{ width: 38, height: 38, borderColor: "rgba(239,231,214,0.7)", mixBlendMode: "difference" }}
      >
        <span
          ref={label}
          className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink opacity-0"
        />
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[121] h-[6px] w-[6px] rounded-full bg-gold opacity-0"
      />
    </>
  );
}
