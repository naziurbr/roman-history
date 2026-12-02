import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { marqueeA, marqueeB } from "@/data/history";
import { scrollToTarget } from "@/lib/scroll";
import { useMagnetic } from "@/lib/magnetic";
import { Chars, Words } from "./SplitText";
import Marquee from "./Marquee";

interface Ember {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  hue: number;
}

function Embers() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let visible = false;

    const resize = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (init: boolean): Ember => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      hue: 18 + Math.random() * 32,
    });
    const embers = Array.from({ length: 90 }, () => spawn(true));

    const tick = (time: number) => {
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y -= e.vy;
        e.x += e.vx + Math.sin(time * 0.8 + e.phase) * 0.35;
        if (e.y < -10) embers[i] = spawn(false);
        const life = Math.max(0, Math.min(1, e.y / h));
        const flicker = 0.6 + Math.sin(time * 6 + e.phase * 3) * 0.4;
        const a = life * flicker;
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 5);
        g.addColorStop(0, `hsla(${e.hue},100%,62%,${a})`);
        g.addColorStop(1, `hsla(${e.hue},100%,50%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(cv);
    gsap.ticker.add(tick);
    window.addEventListener("resize", resize);
    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export default function Finale() {
  const root = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useMagnetic(btn, 0.4);

  useGSAP(
    () => {
      // Giant words: letters rise as they enter, scrubbed
      gsap.utils.toArray<HTMLElement>(".fn-line").forEach((line) => {
        gsap.from(line.querySelectorAll(".c-in"), {
          yPercent: 120,
          rotate: 8,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: line, start: "top 95%", end: "top 45%", scrub: 0.8 },
        });
      });

      gsap.fromTo(
        ".fn-glow",
        { opacity: 0.2, scale: 0.8 },
        {
          opacity: 1,
          scale: 1.15,
          ease: "none",
          scrollTrigger: { trigger: ".fn-stage", start: "top 80%", end: "bottom bottom", scrub: true },
        },
      );

      gsap.from(".fn-copy .w-in", {
        yPercent: 118,
        duration: 1.3,
        stagger: 0.035,
        ease: "expo.out",
        scrollTrigger: { trigger: ".fn-copy", start: "top 85%", once: true },
      });
      gsap.from(".fn-fade", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fn-fade", start: "top 92%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section id="finale" ref={root} data-chapter="VIII — Roma Aeterna" className="relative overflow-hidden bg-ink">
      {/* Crossing marquee bands */}
      <div className="relative h-[38vw] min-h-[168px] overflow-hidden sm:h-[22vw] sm:min-h-[220px]">
        <Marquee
          items={marqueeA}
          duration={46}
          className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-3 bg-gold py-3 font-display text-[clamp(1.1rem,3vw,3.2rem)] font-semibold uppercase tracking-[0.12em] text-ink shadow-2xl sm:py-4"
        />
        <div className="absolute inset-0 flex items-center">
          <Marquee
            items={marqueeB}
            reverse
            duration={52}
            className="relative left-[-5%] z-10 w-[110%] rotate-3 bg-rosso py-3 font-display text-[clamp(1.1rem,3vw,3.2rem)] font-semibold uppercase tracking-[0.12em] text-marble shadow-2xl sm:py-4"
          />
        </div>
      </div>

      {/* Stage */}
      <div
        className="fn-stage relative px-5 pt-[13vh] sm:px-8 sm:pt-[16vh]"
        style={{ paddingBottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <div
          className="fn-glow pointer-events-none absolute bottom-0 left-1/2 h-[90vw] w-[90vw] -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,120,40,0.45) 0%, rgba(179,32,42,0.28) 35%, transparent 68%)" }}
        />
        <Embers />

        <div className="relative z-10 mx-auto max-w-[1500px]">
          <div className="fn-copy mb-10 grid grid-cols-1 gap-5 sm:mb-14 sm:gap-8 lg:grid-cols-12">
            <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold sm:text-[11px] sm:tracking-[0.4em] lg:col-span-4">
              Epilogue
            </div>
            <p className="font-serif text-[clamp(1.25rem,4vw,3.2rem)] font-light leading-[1.18] lg:col-span-8">
              <Words text="Rome fell in 476. Or in 1453, when Constantinople did. Or *never*, depending on who you ask. What is certain is that it never really left." />
            </p>
          </div>

          <h2
            className="font-display font-black uppercase leading-[0.84] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.9rem, 16vw, 24rem)" }}
          >
            <div className="fn-line text-marble">
              <Chars text="Roma" />
            </div>
            <div className="fn-line text-outline-2 text-gold md:text-right">
              <Chars text="Aeterna" />
            </div>
          </h2>

          <div className="fn-fade mt-12 flex flex-col items-start justify-between gap-8 border-t border-marble/20 pt-8 sm:mt-20 sm:gap-10 sm:pt-10 md:flex-row md:items-center">
            <div className="max-w-md font-serif text-[17px] italic leading-snug text-bone/80 sm:text-xl">
              Every road still leads somewhere. Walk it again, from the first stone.
            </div>
            <button
              ref={btn}
              onClick={() => scrollToTarget(0)}
              data-cursor="Begin"
              className="group relative flex h-32 w-32 shrink-0 items-center justify-center self-center rounded-full border border-gold/60 font-mono text-[10px] uppercase tracking-[0.24em] text-gold transition-colors duration-500 hover:bg-gold hover:text-ink sm:h-44 sm:w-44 sm:text-[11px] sm:tracking-[0.3em]"
            >
              <span className="flex flex-col items-center gap-2">
                <span className="text-xl transition-transform duration-500 group-hover:-translate-y-1">&uarr;</span>
                Begin again
              </span>
            </button>
          </div>

          <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-marble/10 pt-6 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/45 sm:mt-20 sm:flex-row sm:gap-4 sm:text-[10px] sm:tracking-[0.3em]">
            <span>&copy; MMXXVI &mdash; A concept study of the History of Rome</span>
            <span>Built with React &middot; Tailwind CSS &middot; GSAP</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
