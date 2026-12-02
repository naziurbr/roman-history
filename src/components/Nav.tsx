import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { lenis, scrollToTarget } from "@/lib/scroll";
import { toRoman } from "@/lib/roman";
import { useMagnetic } from "@/lib/magnetic";
import { startAmbient, stopAmbient } from "@/lib/audio";

const LINKS = [
  { id: "top", label: "Prologue", sub: "Seven hills, one idea" },
  { id: "chronicle", label: "Chronicle", sub: "753 BC \u2192 AD 476" },
  { id: "faces", label: "Faces", sub: "Eight lives, eight voices" },
  { id: "legacy", label: "Legacy", sub: "What Rome left behind" },
  { id: "finale", label: "Aeterna", sub: "The city that never ended" },
];

export default function Nav({ ready }: { ready: boolean }) {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const logo = useRef<HTMLAnchorElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const [sound, setSound] = useState(false);

  useMagnetic(btn, 0.3);
  useMagnetic(logo, 0.3);

  // Menu timeline
  useGSAP(
    () => {
      gsap.set(menu.current, { clipPath: "circle(0% at calc(100% - 3.2rem) 2.6rem)", visibility: "hidden" });
      const t = gsap.timeline({ paused: true });
      t.set(menu.current, { visibility: "visible" })
        .to(menu.current, {
          clipPath: "circle(150% at calc(100% - 3.2rem) 2.6rem)",
          duration: 1.1,
          ease: "expo.inOut",
        })
        .from(".menu-line", { yPercent: 115, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.45)
        .from(".menu-meta", { opacity: 0, y: 14, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.7);
      t.eventCallback("onReverseComplete", () => {
        gsap.set(menu.current, { visibility: "hidden" });
      });
      tl.current = t;
    },
    { scope: menu },
  );

  // Intro animation
  useGSAP(
    () => {
      gsap.set(".nav-item", { y: -28, opacity: 0 });
    },
    { scope: header },
  );
  useEffect(() => {
    if (!ready) return;
    gsap.to(".nav-item", { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: "expo.out", delay: 0.5 });
  }, [ready]);

  // Scroll progress (native scroll event; Lenis drives real scroll position)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleY(${Math.min(1, Math.max(0, p))})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Current chapter label (IntersectionObserver crossing viewport middle)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const text = (en.target as HTMLElement).dataset.chapter ?? "";
          const el = chapterRef.current;
          if (!el || el.textContent === text) return;
          gsap.timeline()
            .to(el, { yPercent: -110, opacity: 0, duration: 0.3, ease: "power2.in" })
            .add(() => {
              el.textContent = text;
            })
            .fromTo(el, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const toggle = useCallback((next: boolean) => {
    openRef.current = next;
    setOpen(next);
    if (next) {
      lenis.stop();
      tl.current?.timeScale(1).play();
    } else {
      lenis.start();
      tl.current?.timeScale(1.4).reverse();
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) toggle(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const go = (id: string) => {
    toggle(false);
    window.setTimeout(
      () => {
        if (id === "top") scrollToTarget(0);
        else {
          const el = document.getElementById(id);
          if (el) scrollToTarget(el);
        }
      },
      450,
    );
  };

  const aucNow = new Date().getFullYear() + 753;

  return (
    <>
      <header
        ref={header}
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-5 text-white mix-blend-difference sm:px-8 sm:py-6"
      >
        <a
          ref={logo}
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(0);
          }}
          className="nav-item pointer-events-auto flex items-center gap-3"
        >
          <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="20" cy="20" r="18" />
            <path d="M20 6v28M12 14c0 4 3 6 8 6s8-2 8-6M12 26c0-4 3-6 8-6s8 2 8 6" />
          </svg>
          <span className="font-display text-lg font-semibold tracking-[0.35em]">SPQR</span>
        </a>

        <div className="nav-item pointer-events-none hidden overflow-hidden md:block">
          <span
            ref={chapterRef}
            className="block font-mono text-[11px] uppercase tracking-[0.35em]"
          >
            I &mdash; Prologue
          </span>
        </div>

        <div className="nav-item flex items-center gap-5 sm:gap-7">
        <button
          onClick={async () => {
            setSound(sound ? stopAmbient() : await startAmbient());
          }}
          aria-pressed={sound}
          aria-label={sound ? "Mute ambient sound" : "Play ambient sound"}
          title={sound ? "Ambient: on" : "Ambient: off"}
          data-cursor={sound ? "Sound on" : "Sound off"}
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:border-gold"
        >
          <span className="flex h-4 items-end gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={sound ? "eq-bar w-[2px] bg-current" : "w-[2px] bg-current opacity-45"}
                style={sound ? { animationDelay: `${i * 0.16}s`, height: "3px" } : { height: "3px" }}
              />
            ))}
          </span>
        </button>

        <button
          ref={btn}
          onClick={() => toggle(!openRef.current)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="nav-item pointer-events-auto group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em]"
        >
          <span className="relative h-[1.2em] overflow-hidden">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-aria-expanded:-translate-y-full">
              Menu
            </span>
            <span className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-aria-expanded:-translate-y-full">
              Close
            </span>
          </span>
          <span className="relative flex h-6 w-6 flex-col items-center justify-center gap-[6px]">
            <span className="block h-px w-6 bg-current transition-transform duration-500 group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
            <span className="block h-px w-6 bg-current transition-transform duration-500 group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
          </span>
        </button>
        </div>
      </header>

      {/* Scroll progress rail */}
      <div className="pointer-events-none fixed right-0 top-0 z-[65] h-full w-[3px] bg-white/5">
        <div ref={bar} className="h-full w-full origin-top scale-y-0 bg-gold" />
      </div>

      {/* Full-screen menu */}
      <div
        ref={menu}
        data-lenis-prevent
        className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-marble px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-24 text-ink sm:px-8 sm:pt-28"
      >
        <nav className="flex flex-col">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(l.id);
              }}
              className="group relative flex items-baseline gap-3 border-b border-ink/15 py-2.5 sm:gap-8 sm:py-3"
            >
              <span className="menu-meta w-8 font-mono text-[11px] tracking-widest text-rosso sm:w-12">
                {toRoman(i + 1)}
              </span>
              <span className="mask flex-1">
                <span className="menu-line block font-display text-[clamp(2.1rem,10vw,8rem)] font-semibold uppercase leading-[1] tracking-tight transition-all duration-500 group-hover:translate-x-4 group-hover:italic group-hover:text-rosso">
                  {l.label}
                </span>
              </span>
              <span className="menu-meta hidden text-right font-serif text-xl italic text-ink/60 md:block">
                {l.sub}
              </span>
            </a>
          ))}
        </nav>

        <div className="menu-meta mt-8 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.24em] sm:mt-10 sm:flex-row sm:items-end sm:text-[11px] sm:tracking-[0.3em]">
          <div>
            <div className="text-ink/50">Today is</div>
            <div className="mt-1 font-display text-2xl tracking-[0.15em] text-rosso">
              {toRoman(aucNow)} <span className="font-mono text-[11px] tracking-[0.3em] text-ink/60">A.U.C.</span>
            </div>
          </div>
          <div className="max-w-xs text-ink/60 sm:text-right">
            Rome counted its years from the founding of the city. By that clock, it is still early.
          </div>
        </div>
      </div>
    </>
  );
}
