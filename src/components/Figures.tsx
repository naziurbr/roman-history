import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { figures } from "@/data/history";
import { toRoman } from "@/lib/roman";
import { useReveal } from "@/lib/reveal";
import { Words } from "./SplitText";

export default function Figures() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useReveal(root);

  // Row entrances
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fig-row").forEach((row) => {
        gsap.from(row.querySelector(".fig-line"), {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
        gsap.from(row.querySelectorAll(".fig-in"), {
          yPercent: 110,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Floating preview card (fine pointers only)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cardEl = card.current!;
    const listEl = list.current!;
    gsap.set(cardEl, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0, rotate: 0 });

    const x = gsap.quickTo(cardEl, "x", { duration: 0.7, ease: "power3" });
    const y = gsap.quickTo(cardEl, "y", { duration: 0.7, ease: "power3" });
    const r = gsap.quickTo(cardEl, "rotation", { duration: 0.9, ease: "power3" });
    let lastX = 0;

    const move = (e: MouseEvent) => {
      x(e.clientX + 40);
      y(e.clientY);
      r(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.5));
      lastX = e.clientX;
    };
    const enter = () => gsap.to(cardEl, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)", overwrite: "auto" });
    const leave = () => {
      gsap.to(cardEl, { scale: 0.6, opacity: 0, duration: 0.4, ease: "power3.in", overwrite: "auto" });
      r(0);
    };

    listEl.addEventListener("mousemove", move);
    listEl.addEventListener("mouseenter", enter);
    listEl.addEventListener("mouseleave", leave);
    return () => {
      listEl.removeEventListener("mousemove", move);
      listEl.removeEventListener("mouseenter", enter);
      listEl.removeEventListener("mouseleave", leave);
      gsap.killTweensOf(cardEl);
    };
  }, []);

  return (
    <section
      id="faces"
      ref={root}
      data-chapter="VI — Faces of Rome"
      className="relative bg-ink px-5 py-[12vh] sm:px-8 sm:py-[16vh]"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-16 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div data-fade className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              Faces &amp; Voices
            </div>
            <p data-fade="0.1" className="mt-6 hidden max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-bone/50 lg:block">
              Hover a name. Meet the person.
            </p>
          </div>
          <h2
            data-reveal
            className="font-display text-[clamp(1.85rem,7vw,6rem)] font-medium uppercase leading-[1.02] lg:col-span-8"
          >
            <Words text="Eight lives, eight ways of holding *power*" />
          </h2>
        </div>

        <ul ref={list} className="fig-list">
          {figures.map((f, i) => (
            <li
              key={f.name}
              className="fig-row group relative"
              onMouseEnter={() => setActive(i)}
              data-hover
            >
              <div className="fig-line h-px w-full bg-marble/20" />
              <div className="flex items-baseline gap-2.5 px-1 py-4 transition-[padding] duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:gap-6 sm:py-5 lg:py-7 lg:group-hover:pl-10">
                <span className="mask w-8 shrink-0 sm:w-12">
                  <span className="fig-in block font-mono text-[11px] tracking-widest text-gold">{toRoman(i + 1)}</span>
                </span>
                <h3 className="mask flex-1">
                  <span className="fig-in block font-display text-[clamp(1.62rem,7vw,6.4rem)] font-medium uppercase leading-[1.02] tracking-[-0.01em] transition-colors duration-500 group-hover:text-gold-hi">
                    {f.name}
                  </span>
                </h3>
                <span className="mask hidden shrink-0 text-right md:block">
                  <span className="fig-in block font-mono text-[11px] uppercase leading-relaxed tracking-[0.25em] text-bone/60">
                    {f.role}
                    <br />
                    <span className="text-bone/35">{f.years}</span>
                  </span>
                </span>
              </div>
              {/* Touch / small screens: quote inline */}
              <div className="px-1 pb-5 pl-10 sm:pb-6 sm:pl-[4.5rem] lg:hidden">
                <p className="font-serif text-[15px] italic leading-snug text-bone/80 sm:text-xl">&ldquo;{f.quote}&rdquo;</p>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-gold/80 sm:mt-2 sm:text-[10px] sm:tracking-[0.25em]">
                  {f.role} · {f.years}
                </p>
              </div>
            </li>
          ))}
          <li className="h-px w-full bg-marble/20" aria-hidden />
        </ul>
      </div>

      {/* Floating preview card */}
      <div
        ref={card}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[400px] w-[300px] overflow-hidden border border-white/20 bg-coal shadow-[0_30px_80px_rgba(0,0,0,0.6)] lg:block"
      >
        {figures.map((f, i) => (
          <div
            key={f.name}
            className={`absolute inset-0 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={f.image}
              alt=""
              className="h-full w-full object-cover saturate-[0.9]"
              style={{ objectPosition: f.pos }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="mb-3 font-display text-5xl font-semibold leading-none text-gold/90">{toRoman(i + 1)}</div>
              <p className="font-serif text-[1.15rem] italic leading-snug text-marble">&ldquo;{f.quote}&rdquo;</p>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.25em] text-gold">{f.source}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
