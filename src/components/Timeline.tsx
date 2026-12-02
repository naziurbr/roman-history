import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { chapters, type Chapter } from "@/data/history";
import { toRoman } from "@/lib/roman";
import { setTicker } from "@/lib/ticker";
import { lenis } from "@/lib/scroll";
import { Words } from "./SplitText";

const N = chapters.length;

function ChiRho({ accent }: { accent: string }) {
  const p = { pathLength: 1, strokeDasharray: 1, fill: "none", strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 200 200" className="t-art absolute inset-0 h-full w-full" style={{ color: accent }}>
      <defs>
        <radialGradient id="chirho-glow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#2a3170" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0a0c1a" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#chirho-glow)" />
      <g stroke="currentColor">
        <circle className="draw" cx="100" cy="100" r="82" strokeWidth="1.2" {...p} />
        <circle className="draw" cx="100" cy="100" r="74" strokeWidth="0.6" {...p} />
        <path className="draw" d="M100 36V168" strokeWidth="5" {...p} />
        <path className="draw" d="M62 52L138 148M138 52L62 148" strokeWidth="5" {...p} />
        <path className="draw" d="M100 36h14a20 20 0 0 1 0 40h-14" strokeWidth="5" {...p} />
      </g>
      <text x="26" y="108" fontSize="22" fill="currentColor" fontFamily="Cormorant Garamond, serif" fontStyle="italic" opacity="0.8">
        α
      </text>
      <text x="160" y="108" fontSize="22" fill="currentColor" fontFamily="Cormorant Garamond, serif" fontStyle="italic" opacity="0.8">
        ω
      </text>
    </svg>
  );
}

function Panel({ c, i }: { c: Chapter; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article
      className="t-panel t-chapter relative flex h-full w-screen shrink-0 items-center px-5 pb-[5.5rem] pt-[4.5rem] sm:px-8 sm:pb-24 sm:pt-20 lg:px-[6vw] lg:pb-28 lg:pt-24"
      data-index={i}
    >
      {/* Giant outlined year */}
      <div
        className="t-year text-outline pointer-events-none absolute bottom-[2svh] left-[1vw] select-none font-display font-black leading-none opacity-[0.11] lg:bottom-[-3vw] lg:left-[2vw] lg:opacity-[0.16]"
        style={{ color: c.accent, fontSize: "clamp(7rem, 34vw, 42rem)" }}
      >
        {c.big}
      </div>

      <div className="relative z-10 mx-auto grid h-full w-full max-w-[1500px] grid-cols-1 items-center gap-3.5 sm:gap-4 lg:grid-cols-12 lg:gap-14">
        {/* Visual */}
        <div
          className={`t-frame-wrap relative h-[21svh] sm:h-[26svh] md:h-[32svh] lg:h-[min(64svh,640px)] ${
            flip ? "lg:col-span-5 lg:col-start-8 lg:order-2" : "lg:col-span-5"
          }`}
        >
          <div className="t-frame relative h-full w-full overflow-hidden border border-white/10 bg-black/40">
            {c.image ? (
              <img
                src={c.image}
                alt={c.caption}
                className="t-img absolute left-[-15%] top-0 h-full w-[130%] max-w-none object-cover"
              />
            ) : (
              <ChiRho accent={c.accent} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-marble/80 sm:bottom-3 sm:left-4 sm:right-4 sm:text-[10px] sm:tracking-[0.25em]">
              <span className="shrink-0">Fig. {toRoman(i + 1)}</span>
              <span className="truncate text-right">{c.caption}</span>
            </div>
          </div>
          {/* Corner ticks */}
          <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t" style={{ borderColor: c.accent }} />
          <span className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r" style={{ borderColor: c.accent }} />
        </div>

        {/* Text */}
        <div className={`${flip ? "lg:col-span-6 lg:col-start-1 lg:order-1" : "lg:col-span-6 lg:col-start-7"}`}>
          <div
            className="t-fade mb-2 flex items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.28em] sm:mb-3 sm:gap-4 sm:text-[11px] sm:tracking-[0.35em] lg:text-xs"
            style={{ color: c.accent }}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 sm:w-10" style={{ background: c.accent }} />
            <span>{c.era}</span>
          </div>
          <div
            className="t-fade mb-1.5 font-serif text-[clamp(1.22rem,4.2vw,3.2rem)] font-light italic leading-none sm:mb-2"
            style={{ color: c.accent }}
          >
            {c.label}
          </div>
          <h3 className="mb-2.5 font-display text-[clamp(1.28rem,5vw,4.2rem)] font-semibold uppercase leading-[1.05] tracking-[-0.005em] sm:mb-4 lg:mb-6">
            <Words text={c.title} />
          </h3>
          <p className="t-fade max-w-xl font-serif text-[clamp(0.84rem,3.2vw,1.32rem)] leading-[1.3] text-bone/85 sm:leading-[1.38]">
            {c.text}
          </p>
          <div className="t-fade mt-3.5 max-w-md border-l-2 pl-3 sm:mt-5 sm:pl-4 lg:mt-7" style={{ borderColor: c.accent }}>
            <div className="mb-0.5 font-mono text-[9px] uppercase tracking-[0.28em] text-bone/50 sm:mb-1 sm:text-[10px] sm:tracking-[0.3em]">
              Remember
            </div>
            <div className="font-serif text-[14px] italic leading-snug text-marble sm:text-lg lg:text-xl">{c.fact}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Timeline() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const distRef = useRef(0);
  const leftsRef = useRef<number[]>([]);

  useGSAP(
    () => {
      const trackEl = track.current!;
      const sectionEl = section.current!;
      const panels = gsap.utils.toArray<HTMLElement>(".t-chapter", trackEl);
      const ticks = gsap.utils.toArray<HTMLElement>(".t-tick", sectionEl);
      const years = chapters.map((c) => c.year);
      const ease = gsap.parseEase("power3.inOut");
      let centers: number[] = [];

      const getDist = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
      const measure = () => {
        distRef.current = getDist();
        centers = panels.map((p) => p.offsetLeft + p.offsetWidth / 2);
        leftsRef.current = panels.map((p) => p.offsetLeft);
      };
      measure();

      const setActive = (i: number) => {
        if (counter.current) {
          counter.current.textContent = `${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
        }
        ticks.forEach((t, k) => {
          t.dataset.active = String(k === i);
          t.dataset.past = String(k < i);
        });
      };
      setActive(-1);

      const yearAt = (pos: number) => {
        if (pos <= centers[0]) return years[0];
        if (pos >= centers[N - 1]) return years[N - 1];
        for (let i = 0; i < N - 1; i++) {
          if (pos < centers[i + 1]) {
            const t = (pos - centers[i]) / (centers[i + 1] - centers[i]);
            return years[i] + (years[i + 1] - years[i]) * ease(t);
          }
        }
        return years[N - 1];
      };

      const scrub = gsap.to(trackEl, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => "+=" + getDist(),
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: measure,
          onToggle: (self) => setTicker({ visible: self.isActive }),
          onUpdate: (self) => {
            if (fill.current) fill.current.style.transform = `scaleX(${self.progress})`;
            const pos = self.progress * distRef.current + window.innerWidth / 2;
            setTicker({ year: yearAt(pos) });
          },
        },
      });
      stRef.current = scrub.scrollTrigger ?? null;

      panels.forEach((panel, i) => {
        const c = chapters[i];
        const frame = panel.querySelector(".t-frame");
        const img = panel.querySelector(".t-img");
        const art = panel.querySelectorAll(".t-art .draw");
        const words = panel.querySelectorAll(".w-in");
        const fades = panel.querySelectorAll(".t-fade");
        const year = panel.querySelector(".t-year");
        const range = { trigger: panel, containerAnimation: scrub };

        // Active chapter → section background, counter, ticks
        ScrollTrigger.create({
          ...range,
          start: "left 60%",
          end: "right 60%",
          onToggle: (self) => {
            if (!self.isActive) return;
            gsap.to(sectionEl, { backgroundColor: c.bg, duration: 1, ease: "power2.out", overwrite: "auto" });
            setActive(i);
          },
        });

        // Entrance
        const tl = gsap.timeline({
          scrollTrigger: { ...range, start: "left 75%", toggleActions: "play none none none" },
        });
        tl.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
          0,
        )
          .from(words, { yPercent: 118, duration: 1.2, stagger: 0.07, ease: "expo.out" }, 0.35)
          .from(fades, { y: 36, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out" }, 0.45);
        if (img) tl.from(img, { scale: 1.35, duration: 2, ease: "power3.out" }, 0);
        if (art.length) {
          tl.fromTo(art, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.18, ease: "power2.inOut" }, 0.4);
        }

        // Parallax inside the frame + the giant year
        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -9 },
            {
              xPercent: 9,
              ease: "none",
              scrollTrigger: { ...range, start: "left right", end: "right left", scrub: true },
            },
          );
        }
        if (year) {
          gsap.fromTo(
            year,
            { xPercent: 22 },
            {
              xPercent: -22,
              ease: "none",
              scrollTrigger: { ...range, start: "left right", end: "right left", scrub: true },
            },
          );
        }
      });

      // Intro panel
      gsap.from(".t-intro .w-in", { yPercent: 118, duration: 1.4, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: sectionEl, start: "top 60%", once: true } });
      gsap.from(".t-intro .t-fade", { y: 30, opacity: 0, duration: 1.2, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionEl, start: "top 55%", once: true } });
      gsap.to(".t-arrow", { x: 14, duration: 0.9, ease: "power2.inOut", repeat: -1, yoyo: true });
    },
    { scope: section },
  );

  const jump = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const frac = leftsRef.current[i] / Math.max(1, distRef.current);
    lenis.scrollTo(st.start + frac * (st.end - st.start), { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
  };

  // Drag the rail to scrub twelve centuries by hand (mouse / pen only)
  const rail = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const scrubTo = (clientX: number) => {
    const st = stRef.current;
    const el = rail.current;
    if (!st || !el) return;
    const r = el.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (clientX - r.left) / Math.max(1, r.width)));
    lenis.scrollTo(st.start + frac * (st.end - st.start), { immediate: true });
  };

  return (
    <div id="chronicle" data-chapter="IV — The Chronicle">
      <section ref={section} className="relative h-[100svh] w-full overflow-hidden bg-coal text-marble">
        <div ref={track} className="flex h-full w-max will-change-transform">
          {/* Intro panel */}
          <div className="t-panel t-intro relative flex h-full w-screen shrink-0 items-center px-5 pb-[5.5rem] pt-[4.5rem] sm:px-8 sm:pb-24 sm:pt-20 lg:w-[75vw] lg:px-[6vw] lg:pb-28 lg:pt-24">
            <div className="max-w-5xl">
              <div className="t-fade mb-4 font-mono text-[10px] uppercase tracking-[0.35em] text-gold sm:mb-6 sm:text-[11px] sm:tracking-[0.4em]">
                The Chronicle
              </div>
              <h2 className="font-display text-[clamp(2.3rem,10.5vw,9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] sm:text-[clamp(2.6rem,8.4vw,9rem)]">
                <Words text="Eight moments that *made* Rome" />
              </h2>
              <div className="t-fade mt-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-bone/70 sm:mt-10 sm:gap-5 sm:text-[11px] sm:tracking-[0.35em]">
                Keep scrolling
                <span className="t-arrow inline-block text-xl text-gold">&rarr;</span>
              </div>
            </div>
          </div>

          {chapters.map((c, i) => (
            <Panel key={c.id} c={c} i={i} />
          ))}
        </div>

        {/* Progress rail */}
        <div className="safe-b absolute inset-x-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-20 sm:inset-x-8 lg:inset-x-[6vw] lg:bottom-11">
          <div className="mb-2 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-bone/60 sm:mb-3 sm:text-[10px] sm:tracking-[0.3em]">
            <span ref={counter}>{`00 / ${String(N).padStart(2, "0")}`}</span>
            <span className="sm:hidden">Swipe &middot; or drag the line</span>
            <span className="hidden sm:inline">Scroll to travel through time</span>
          </div>
          <div className="relative h-px w-full bg-marble/20">
            <div ref={rail} className="absolute inset-x-[-14px] -top-5 bottom-[-16px] cursor-grab active:cursor-grabbing sm:-top-6 sm:bottom-[-22px]"
            data-cursor="Scrub"
            onPointerDown={(e) => {
              if (e.pointerType === "touch") return;
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubTo(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging.current) scrubTo(e.clientX);
            }}
            onPointerUp={(e) => {
              dragging.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              dragging.current = false;
            }}
          />
          <div ref={fill} className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gold" />
            {chapters.map((c, i) => (
              <button
                key={c.id}
                onClick={() => jump(i)}
                onPointerDown={(e) => e.stopPropagation()}
                data-cursor="Jump"
                aria-label={`Jump to ${c.label}`}
                className="t-tick group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-1.5 sm:p-2"
                style={{ left: `${(i / (N - 1)) * 100}%` }}
              >
                <span className="block h-1.5 w-1.5 rotate-45 border border-marble/50 bg-coal transition-all duration-500 group-data-[active=true]:scale-150 group-data-[active=true]:border-gold group-data-[active=true]:bg-gold group-data-[past=true]:border-gold group-data-[past=true]:bg-gold/70 sm:h-2 sm:w-2" />
                <span className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-bone/40 transition-colors duration-500 group-data-[active=true]:text-gold sm:block">
                  {c.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
