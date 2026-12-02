import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { stats } from "@/data/history";
import { useReveal } from "@/lib/reveal";
import { Words } from "./SplitText";

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-card").forEach((card, i) => {
        const target = stats[i].value;
        const el = card.querySelector<HTMLElement>(".stat-num")!;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.6,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("en-US");
          },
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
        gsap.from(card.querySelector(".stat-line"), {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.6,
          ease: "expo.inOut",
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="III — By the Numbers" className="relative bg-ink px-5 pb-[12vh] pt-[3vh] sm:px-8 sm:pb-[18vh] sm:pt-[6vh]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-16 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">The scale of it</div>
          </div>
          <h2
            data-reveal
            className="font-display text-[clamp(2rem,4.6vw,5rem)] font-medium uppercase leading-[1.04] lg:col-span-7"
          >
            <Words text="An empire measured in *centuries, roads* and souls" />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-line h-px w-full bg-marble/25" />
              <div className="mt-6 flex items-baseline gap-1">
                <span className="stat-num font-display text-[clamp(2.5rem,8vw,6.2rem)] font-medium leading-none tabular-nums">
                  0
                </span>
                <span className="font-serif text-xl italic text-gold sm:text-3xl">{s.suffix}</span>
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-hi sm:mt-4 sm:text-[11px] sm:tracking-[0.3em]">{s.label}</div>
              <p className="mt-2.5 max-w-[22rem] font-serif text-[15px] leading-snug text-bone/70 sm:mt-3 sm:text-lg">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
