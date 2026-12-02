import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { legacy, type LegacyItem } from "@/data/history";
import { useReveal } from "@/lib/reveal";
import { Words } from "./SplitText";

/* ---------------------------- Visuals ---------------------------- */

const dr = { pathLength: 1, strokeDasharray: 1, strokeLinecap: "round" as const, fill: "none" };

function Roads({ accent }: { accent: string }) {
  const rays = Array.from({ length: 16 }).map((_, i) => {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    const len = 150 + ((i * 53) % 40);
    const bend = (i % 2 ? 1 : -1) * (14 + (i % 3) * 8);
    const ex = 200 + Math.cos(a) * len;
    const ey = 200 + Math.sin(a) * len;
    const cx = 200 + Math.cos(a) * (len / 2) + Math.cos(a + Math.PI / 2) * bend;
    const cy = 200 + Math.sin(a) * (len / 2) + Math.sin(a + Math.PI / 2) * bend;
    return { d: `M200 200 Q${cx} ${cy} ${ex} ${ey}`, ex, ey };
  });
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" style={{ color: accent }}>
      <g stroke="currentColor" strokeWidth="1.6">
        {rays.map((r, i) => (
          <path key={i} className="draw" d={r.d} {...dr} />
        ))}
      </g>
      {rays.map((r, i) => (
        <circle key={i} className="pop" cx={r.ex} cy={r.ey} r="3.5" fill="currentColor" />
      ))}
      <circle className="pop" cx="200" cy="200" r="16" fill="currentColor" />
      <circle cx="200" cy="200" r="30" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text x="200" y="256" textAnchor="middle" fontSize="11" letterSpacing="5" fill="currentColor" fontFamily="DM Mono, monospace">
        ROMA
      </text>
    </svg>
  );
}

function Law({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" style={{ color: accent }}>
      <rect className="draw" x="60" y="40" width="280" height="320" rx="6" stroke="currentColor" strokeWidth="2" {...dr} />
      <text x="200" y="86" textAnchor="middle" fontSize="26" letterSpacing="8" fill="currentColor" fontFamily="Cinzel, serif" className="pop">
        TABVLAE XII
      </text>
      {Array.from({ length: 12 }).map((_, i) => {
        const w = 150 + ((i * 47) % 90);
        const y = 114 + i * 19;
        return <path key={i} className="draw" d={`M${100} ${y} h${w}`} stroke="currentColor" strokeWidth="2.2" opacity={0.85} {...dr} />;
      })}
    </svg>
  );
}

function Concrete({ accent }: { accent: string }) {
  const ribs = Array.from({ length: 9 }).map((_, i) => {
    const a = Math.PI + (i / 8) * Math.PI;
    return `M200 330 L${200 + Math.cos(a) * 160} ${330 + Math.sin(a) * 160}`;
  });
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" style={{ color: accent }}>
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon className="beam" points="184,170 216,170 290,350 110,350" fill="url(#beam)" opacity="0.55" />
      <g stroke="currentColor" strokeWidth="2">
        <path className="draw" d="M40 330 A160 160 0 0 1 360 330" {...dr} />
        <path className="draw" d="M80 330 A120 120 0 0 1 320 330" {...dr} />
        <path className="draw" d="M120 330 A80 80 0 0 1 280 330" {...dr} />
        <path className="draw" d="M160 330 A40 40 0 0 1 240 330" {...dr} />
        {ribs.map((d, i) => (
          <path key={i} className="draw" d={d} opacity="0.5" strokeWidth="1.2" {...dr} />
        ))}
        <path className="draw" d="M30 330 H370" {...dr} />
        <path className="draw" d="M60 330 V370 M340 330 V370" {...dr} />
      </g>
      <circle className="pop" cx="200" cy="170" r="16" fill="currentColor" opacity="0.15" />
      <circle className="draw" cx="200" cy="170" r="16" stroke="currentColor" strokeWidth="2.5" {...dr} />
    </svg>
  );
}

const COGNATES: [string, string[]][] = [
  ["AQVA", ["agua", "eau", "acqua", "água", "apă"]],
  ["LVNA", ["luna", "lune", "luna", "lua", "lună"]],
  ["NOCTE", ["noche", "nuit", "notte", "noite", "noapte"]],
  ["STELLA", ["estrella", "étoile", "stella", "estrela", "stea"]],
];
const LANGS = ["ES", "FR", "IT", "PT", "RO"];

function Language({ accent }: { accent: string }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 font-mono" style={{ color: accent }}>
      <div className="grid grid-cols-6 gap-2 text-[10px] tracking-[0.25em] opacity-60 sm:text-xs">
        <span>LAT</span>
        {LANGS.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      {COGNATES.map(([lat, words]) => (
        <div key={lat} className="pop grid grid-cols-6 items-baseline gap-2 border-t border-current/20 pt-3">
          <span className="font-display text-sm font-semibold tracking-wider text-marble sm:text-lg">{lat}</span>
          {words.map((w, i) => (
            <span key={i} className="text-[11px] sm:text-sm">
              {w}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

const MONTHS = ["IAN", "FEB", "MAR", "APR", "MAI", "IVN", "IVL", "AVG", "SEP", "OCT", "NOV", "DEC"];

function Calendar({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      <circle className="draw" cx="200" cy="200" r="150" stroke={accent} strokeWidth="1.5" {...dr} />
      <circle className="draw" cx="200" cy="200" r="98" stroke={accent} strokeWidth="1" opacity="0.5" {...dr} />
      <circle
        className="cal-spin"
        cx="200"
        cy="200"
        r="192"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeDasharray="1.5 11"
        strokeLinecap="round"
        opacity="0.55"
        style={{ transformOrigin: "200px 200px" }}
      />
      <g>
        {MONTHS.map((m, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const x = 200 + Math.cos(a) * 124;
          const y = 200 + Math.sin(a) * 124;
          const hot = m === "IVL" || m === "AVG";
          return (
            <g key={m} className="pop">
              <circle cx={x} cy={y} r={hot ? 24 : 4} fill={hot ? accent : "none"} stroke={accent} strokeWidth="1" />
              <text
                x={200 + Math.cos(a) * 176}
                y={200 + Math.sin(a) * 176 + 4}
                textAnchor="middle"
                fontSize="12"
                letterSpacing="2"
                fill={hot ? accent : "#efe7d6"}
                fontFamily="DM Mono, monospace"
                opacity={hot ? 1 : 0.6}
              >
                {m}
              </text>
              {hot && (
                <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="#14100c" fontFamily="Cinzel, serif" fontWeight="700">
                  {m === "IVL" ? "IVL" : "AVG"}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <text x="200" y="196" textAnchor="middle" fontSize="38" fill={accent} fontFamily="Cinzel, serif" fontWeight="600">
        46
      </text>
      <text x="200" y="222" textAnchor="middle" fontSize="12" letterSpacing="6" fill="#efe7d6" fontFamily="DM Mono, monospace" opacity="0.7">
        BC
      </text>
    </svg>
  );
}

function Visual({ item }: { item: LegacyItem }) {
  switch (item.kind) {
    case "roads":
      return <Roads accent={item.accent} />;
    case "law":
      return <Law accent={item.accent} />;
    case "concrete":
      return <Concrete accent={item.accent} />;
    case "language":
      return <Language accent={item.accent} />;
    case "calendar":
      return <Calendar accent={item.accent} />;
  }
}

/* ----------------------------- Section --------------------------- */

export default function Legacy() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".lg-card");
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      cards.forEach((card, i) => {
        const inner = card.querySelector(".lg-inner");

        // Stack effect: previous card shrinks & dims as the next one arrives
        if (isDesktop && i < cards.length - 1) {
          gsap.to(inner, {
            scale: 0.9,
            filter: "brightness(0.45)",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 92%",
              end: "top 14%",
              scrub: true,
            },
          });
        }

        // Visual draws itself when the card arrives
        const draws = card.querySelectorAll(".draw");
        const pops = card.querySelectorAll(".pop");
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 62%", once: true } });
        if (draws.length) tl.fromTo(draws, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, stagger: 0.04, ease: "power2.inOut" }, 0);
        if (pops.length) tl.from(pops, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.9, stagger: 0.04, ease: "back.out(2)" }, 0.5);
        tl.from(card.querySelectorAll(".lg-text"), { y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out" }, 0.1);

        // Parallax for the huge numeral
        gsap.fromTo(
          card.querySelector(".lg-num"),
          { yPercent: 12 },
          { yPercent: -12, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      gsap.to(".cal-spin", { rotation: 360, duration: 90, ease: "none", repeat: -1, transformOrigin: "200px 200px" });
      gsap.to(".beam", { opacity: 0.2, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true });
    },
    { scope: root },
  );

  return (
    <section id="legacy" ref={root} data-chapter="VII — Legacy" className="relative bg-ink px-4 pb-[11vh] pt-[11vh] sm:px-8 sm:pb-[14vh] sm:pt-[14vh]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
          <div data-fade className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold lg:col-span-4">
            What Rome left behind
          </div>
          <h2
            data-reveal
            className="font-display text-[clamp(1.85rem,7vw,6rem)] font-medium uppercase leading-[1.02] lg:col-span-7"
          >
            <Words text="You still live inside *Roman* ideas" />
          </h2>
        </div>

        <div>
          {legacy.map((item, i) => (
            <div
              key={item.num}
              className="lg-card relative mb-6 last:mb-0 lg:sticky lg:top-[var(--stick)] lg:mb-[12vh]"
              style={{ ["--stick" as string]: `calc(11vh + ${i * 1.1}rem)` }}
            >
              <div
                className="lg-inner relative grid min-h-0 grid-cols-1 gap-5 overflow-hidden rounded-[6px] p-5 shadow-[0_-30px_60px_rgba(0,0,0,0.45)] will-change-transform sm:min-h-[68svh] sm:gap-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14"
                style={{ background: item.bg, color: item.fg, transformOrigin: "50% 0%" }}
              >
                {/* giant numeral */}
                <div
                  className="lg-num pointer-events-none absolute -right-[2vw] -top-[4vw] select-none font-display font-black leading-none text-outline opacity-[0.12]"
                  style={{ fontSize: "clamp(6.5rem, 28vw, 30rem)" }}
                >
                  {item.num}
                </div>

                <div className="relative z-10 flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="lg-text mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.35em] opacity-70">
                      <span>{item.num}</span>
                      <span className="h-px w-10 bg-current" />
                      <span>{item.latin}</span>
                    </div>
                    <h3 className="lg-text font-display text-[clamp(1.75rem,6.2vw,5.6rem)] font-semibold uppercase leading-[1] tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="lg-text mt-4 max-w-lg font-serif text-[clamp(0.95rem,3.6vw,1.4rem)] leading-[1.36] opacity-85 sm:mt-6">
                      {item.text}
                    </p>
                  </div>
                  <div className="lg-text mt-8 flex items-end gap-4 border-t border-current/25 pt-5">
                    <span className="font-display text-[clamp(2.2rem,4.2vw,4.4rem)] font-semibold leading-none" style={{ color: item.accent }}>
                      {item.stat}
                    </span>
                    <span className="pb-1 font-mono text-[10px] uppercase tracking-[0.25em] opacity-70">{item.statLabel}</span>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-center lg:col-span-6">
                  <div className="aspect-square w-full max-w-[230px] sm:max-w-[330px] lg:max-h-[52svh] lg:max-w-[460px]">
                    <Visual item={item} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
