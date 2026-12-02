import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { formatYear, toAUC, toRoman } from "@/lib/roman";
import { subscribeTicker, tickerState } from "@/lib/ticker";

/** Writes the current year into whatever refs it's given. */
function useYearRefs(yearRef: React.RefObject<HTMLElement | null>, aucRef: React.RefObject<HTMLElement | null>) {
  return useEffect(() => {
    const write = () => {
      const { year: y } = tickerState;
      if (yearRef.current) yearRef.current.textContent = formatYear(y).padStart(6, "\u00A0");
      if (aucRef.current) aucRef.current.textContent = `AUC ${toRoman(toAUC(y))}`;
    };
    write();
    return subscribeTicker(write);
  }, [yearRef, aucRef]);
}

function useVisibility(root: React.RefObject<HTMLElement | null>) {
  return useEffect(() => {
    let wasVisible = false;
    gsap.set(root.current, { opacity: 0 });
    const update = () => {
      const { visible } = tickerState;
      if (visible === wasVisible) return;
      wasVisible = visible;
      gsap.to(root.current, {
        opacity: visible ? 1 : 0,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    update();
    return subscribeTicker(update);
  }, [root]);
}

/** Vertical ticker, right-hand edge. Desktop only. */
function VerticalTicker() {
  const root = useRef<HTMLDivElement>(null);
  const year = useRef<HTMLSpanElement>(null);
  const auc = useRef<HTMLSpanElement>(null);
  useYearRefs(year, auc);
  useVisibility(root);

  return (
    <div
      ref={root}
      className="pointer-events-none fixed right-4 top-0 z-40 hidden h-screen items-center mix-blend-difference lg:flex"
    >
      <div
        className="flex items-center gap-5 text-white"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        <span ref={year} className="whitespace-pre font-display text-2xl font-medium tracking-[0.12em]" />
        <span className="h-10 w-px bg-white/50" style={{ writingMode: "horizontal-tb" }} />
        <span ref={auc} className="whitespace-pre font-mono text-[10px] uppercase tracking-[0.35em] opacity-70" />
      </div>
    </div>
  );
}

/** Compact horizontal pill, above the timeline rail. Phone + tablet only. */
function MobileTicker() {
  const root = useRef<HTMLDivElement>(null);
  const year = useRef<HTMLSpanElement>(null);
  const auc = useRef<HTMLSpanElement>(null);
  useYearRefs(year, auc);
  useVisibility(root);

  return (
    <div
      ref={root}
      className="pointer-events-none fixed bottom-[4.75rem] left-4 z-40 flex items-center gap-3 opacity-0 mix-blend-difference sm:bottom-[5.25rem] sm:left-8 lg:hidden"
    >
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-white" />
      <span ref={year} className="font-display text-xl font-medium tracking-[0.1em] text-white" />
      <span className="h-3 w-px bg-white/50" />
      <span ref={auc} className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/70" />
    </div>
  );
}

/** Time travels as you scroll through the Chronicle. */
export default function YearTicker() {
  return (
    <>
      <VerticalTicker />
      <MobileTicker />
    </>
  );
}
