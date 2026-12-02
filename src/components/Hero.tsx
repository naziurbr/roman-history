import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images } from "@/data/history";
import { Words } from "./SplitText";

const LETTERS = ["R", "O", "M", "A"];

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      /* ---- Intro (plays once the preloader opens) ---- */
      const t = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      t.from(".hero-img", { scale: 1.55, duration: 2.8, ease: "power3.out" }, 0)
        .from(".hero-veil", { opacity: 0, duration: 2 }, 0)
        .from(".hero-letter", { yPercent: 120, rotate: 7, duration: 1.7, stagger: 0.09 }, 0.15)
        .from(".hero-sub .w-in", { yPercent: 120, duration: 1.3, stagger: 0.07 }, 0.65)
        .from(".hero-badge", { scale: 0.3, opacity: 0, rotate: -120, duration: 1.8 }, 0.6)
        .from(".hero-fade", { opacity: 0, y: 24, duration: 1.3, stagger: 0.12 }, 1)
        .from(".hero-rule", { scaleX: 0, transformOrigin: "left center", duration: 1.8, ease: "expo.inOut" }, 0.9);
      intro.current = t;

      /* ---- Scroll-out ---- */
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-parallax", { yPercent: 22, ease: "none", scrollTrigger: st });
      gsap.to(".hero-content", { yPercent: -12, opacity: 0.0, ease: "none", scrollTrigger: { ...st, end: "bottom 30%" } });
      gsap.to(".hero-mask", {
        xPercent: (i) => (i - 1.5) * 38,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to(".hero-badge-scroll", { rotate: 220, ease: "none", scrollTrigger: st });
      gsap.to(".hero-badge-spin", { rotate: 360, duration: 26, ease: "none", repeat: -1 });

      /* ---- Mouse parallax + torch glow ---- */
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const mx = gsap.quickTo(".hero-mouse", "x", { duration: 1.2, ease: "power3" });
        const my = gsap.quickTo(".hero-mouse", "y", { duration: 1.2, ease: "power3" });
        const gx = gsap.quickTo(".hero-glow", "x", { duration: 0.9, ease: "power3" });
        const gy = gsap.quickTo(".hero-glow", "y", { duration: 0.9, ease: "power3" });
        gsap.set(".hero-glow", { xPercent: -50, yPercent: -50 });

        const move = (e: MouseEvent) => {
          const rect = root.current!.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          mx(nx * -34);
          my(ny * -24);
          gx(e.clientX - rect.left);
          gy(e.clientY - rect.top);
        };
        root.current!.addEventListener("mousemove", move);
        return () => root.current?.removeEventListener("mousemove", move);
      }
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      data-chapter={"I \u2014 Prologue"}
      className="relative flex h-[100svh] min-h-[540px] w-full flex-col justify-between overflow-hidden bg-ink sm:min-h-[620px]"
    >
      {/* Background */}
      <div className="hero-parallax absolute inset-[-8%] will-change-transform">
        <div className="hero-mouse absolute inset-0 will-change-transform">
          <img
            src={images.colosseum}
            alt="The Colosseum beneath a burning sky"
            className="hero-img h-full w-full object-cover saturate-[0.85] contrast-110 brightness-[0.62]"
          />
        </div>
      </div>
      <div className="hero-veil pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/10 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,8,6,0.85)_100%)]" />
        <div className="absolute inset-0 bg-oxblood/30 mix-blend-multiply" />
      </div>
      <div
        className="hero-glow pointer-events-none absolute left-0 top-0 hidden h-[700px] w-[700px] rounded-full opacity-60 mix-blend-screen lg:block"
        style={{ background: "radial-gradient(circle, rgba(236,206,126,0.28) 0%, rgba(179,32,42,0.08) 40%, transparent 70%)" }}
      />

      {/* Rotating SPQR seal */}
      <div className="hero-badge pointer-events-none absolute right-3.5 top-[12vh] z-10 sm:right-[5vw] sm:top-[18vh]">
        <div className="hero-badge-scroll">
          <div className="hero-badge-spin relative h-[84px] w-[84px] sm:h-[150px] sm:w-[150px] lg:h-[190px] lg:w-[190px]">
            <svg viewBox="0 0 200 200" className="h-full w-full text-marble">
              <defs>
                <path id="seal-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text className="font-mono" fill="currentColor" fontSize="12.5" letterSpacing="3">
                <textPath href="#seal-path" textLength="498" lengthAdjust="spacing">
                  SENATVS • POPVLVSQVE • ROMANVS •
                </textPath>
              </text>
            </svg>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-hi sm:text-xl lg:text-2xl">
              SPQR
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="hero-content relative z-10 flex flex-1 flex-col justify-end px-5 pt-24 sm:px-8 sm:pt-28"
        style={{ paddingBottom: "calc(6vh + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="hero-fade mb-4 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.4em] text-gold sm:text-xs">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-rosso" />
          Chapter 00 &mdash; An interactive chronicle
        </div>

        <p className="hero-sub mb-[1vh] font-serif text-[clamp(1.6rem,4.2vw,4.4rem)] font-light italic leading-none text-marble/90">
          <Words text="The History of" />
        </p>

        <h1
          aria-label="Roma"
          className="flex select-none justify-between font-display font-black uppercase leading-[0.78] tracking-[-0.02em] text-marble"
          style={{ fontSize: "min(27vw, 46vh)" }}
        >
          {LETTERS.map((l, i) => (
            <span key={i} className="hero-mask mask will-change-transform" style={{ padding: "0.05em 0.02em 0.1em" }}>
              <span className="hero-letter inline-block">{l}</span>
            </span>
          ))}
        </h1>

        <div className="hero-rule mt-[3vh] h-px w-full bg-marble/25" />

        <div className="hero-fade mt-5 flex items-end justify-between gap-4 sm:grid sm:grid-cols-3 sm:gap-6">
          <p className="max-w-[21rem] flex-1 font-serif text-[15px] leading-snug text-bone/90 sm:max-w-sm sm:text-xl">
            Seven hills. Twelve centuries. One city that became the world.
          </p>
          <div className="hidden flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-marble/70 sm:flex">
            Scroll
            <span className="scroll-line block h-14 w-px bg-marble/20 text-gold" />
          </div>
          <div className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-marble/70 sm:text-xs sm:tracking-[0.3em]">
            753 BC <span className="mx-1 text-gold sm:mx-2">&rarr;</span> AD 476
          </div>
        </div>
      </div>
    </section>
  );
}
