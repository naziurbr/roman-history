import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface Props {
  items: string[];
  reverse?: boolean;
  className?: string;
  duration?: number;
}

/** Infinite marquee whose speed spikes with scroll velocity. */
export default function Marquee({ items, reverse = false, className = "", duration = 38 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const innerEl = inner.current!;
    const tween = reverse
      ? gsap.fromTo(innerEl, { xPercent: -50 }, { xPercent: 0, duration, ease: "none", repeat: -1 })
      : gsap.to(innerEl, { xPercent: -50, duration, ease: "none", repeat: -1 });

    let boost = 1;
    let target = 1;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        target = 1 + Math.min(Math.abs(self.getVelocity()) / 450, 7);
      },
    });
    const tick = () => {
      target += (1 - target) * 0.04;
      boost += (target - boost) * 0.1;
      tween.timeScale(boost);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      tween.kill();
    };
  }, [reverse, duration]);

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-[2.2vw]">{t}</span>
          <span className="inline-block h-[0.28em] w-[0.28em] rotate-45 bg-current opacity-80" />
        </div>
      ))}
    </div>
  );

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div ref={inner} className="flex w-max will-change-transform">
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
