import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { toRoman } from "@/lib/roman";
import { Chars } from "./SplitText";

const COLUMNS = 6;

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const roman = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      const tl = gsap.timeline();

      tl.to(
        counter,
        {
          v: 100,
          duration: 2.7,
          ease: "power2.inOut",
          onUpdate: () => {
            const n = Math.round(counter.v);
            if (num.current) num.current.textContent = String(n).padStart(3, "0");
            if (roman.current) roman.current.textContent = n === 0 ? "\u2014" : toRoman(n);
          },
        },
        0,
      )
        .fromTo(".pl-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.7, ease: "power2.inOut" }, 0)
        .fromTo(".pl-bar", { scaleX: 0 }, { scaleX: 1, duration: 2.7, ease: "power2.inOut" }, 0)
        .from(".pl-spin", { rotate: -120, opacity: 0, duration: 2.7, ease: "power2.out" }, 0)
        .from(".pl-word .c-in", { yPercent: 115, duration: 1.1, stagger: 0.1, ease: "expo.out" }, 0.25)
        .from(".pl-meta", { opacity: 0, y: 12, duration: 1, stagger: 0.15, ease: "power3.out" }, 0.5)
        .to(".pl-content", { yPercent: -18, opacity: 0, duration: 0.7, ease: "power3.in" }, "+=0.2")
        .to(
          ".pl-col",
          {
            yPercent: -101,
            duration: 1.25,
            ease: "expo.inOut",
            stagger: { each: 0.08, from: "center" },
          },
          "-=0.25",
        )
        .add(() => onDone(), "-=0.85")
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100]">
      {/* Pillar curtain */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <div key={i} className="pl-col relative h-full flex-1 bg-ink">
            <div className="absolute inset-y-0 right-0 w-px bg-gold/15" />
          </div>
        ))}
      </div>

      <div className="pl-content absolute inset-0 flex flex-col items-center justify-center text-marble">
        <div className="pl-meta mb-8 font-mono text-[10px] uppercase tracking-[0.5em] text-gold sm:text-xs">
          Anno Urbis Conditae
        </div>

        <div className="relative flex h-[min(72vw,320px)] w-[min(72vw,320px)] items-center justify-center">
          <svg viewBox="0 0 200 200" className="pl-spin absolute inset-0 h-full w-full -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="96"
              fill="none"
              stroke="rgba(201,162,75,0.35)"
              strokeWidth="1"
              strokeDasharray="1.5 6"
            />
            <circle
              className="pl-ring"
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#c9a24b"
              strokeWidth="1.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>
          <div className="flex flex-col items-center">
            <span
              ref={num}
              className="font-display text-6xl font-medium tabular-nums tracking-tight sm:text-7xl"
            >
              000
            </span>
            <span ref={roman} className="mt-2 font-serif text-xl italic text-gold sm:text-2xl">
              &mdash;
            </span>
          </div>
        </div>

        <h1 className="pl-word mt-10 font-display text-3xl font-semibold uppercase tracking-[0.35em] sm:text-4xl">
          <Chars text="Roma" />
        </h1>
        <div className="pl-meta mt-4 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/50">
          A chronicle in eight acts
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/5">
        <div className="pl-bar h-full origin-left bg-gold" />
      </div>
    </div>
  );
}
