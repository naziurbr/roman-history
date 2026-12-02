import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { images, manifesto } from "@/data/history";

type Token = { type: "word" | "em" | "pill"; text: string };

/** Tokenise: [[image]] → pill, *multi word spans* → emphasis */
function withEmphasis(src: string): Token[] {
  const raw = src.split(" ");
  let em = false;
  return raw.map((w) => {
    if (w.startsWith("[[") && w.endsWith("]]")) return { type: "pill", text: w.slice(2, -2) } as Token;
    if (w.startsWith("*")) em = true;
    const isEm = em;
    if (w.endsWith("*") || /\*[,.;:!?]*$/.test(w)) em = false;
    return { type: isEm ? "em" : "word", text: w.replace(/\*/g, "") } as Token;
  });
}

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const tokens = withEmphasis(manifesto);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>(".mf-word");
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".mf-text",
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".mf-pill").forEach((pill) => {
        gsap.fromTo(
          pill,
          { clipPath: "inset(0% 100% 0% 0% round 999px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 999px)",
            ease: "none",
            scrollTrigger: { trigger: pill, start: "top 80%", end: "top 40%", scrub: true },
          },
        );
        gsap.fromTo(
          pill.querySelector("img"),
          { scale: 1.6 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: pill, start: "top 80%", end: "top 30%", scrub: true },
          },
        );
      });

      gsap.fromTo(
        ".mf-orb",
        { yPercent: 40 },
        {
          yPercent: -40,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} data-chapter="II — The Idea" className="relative overflow-hidden bg-ink px-5 py-[15vh] sm:px-8 sm:py-[22vh]">
      <div
        className="mf-orb pointer-events-none absolute -right-[20vw] top-[10%] h-[60vw] w-[60vw] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(92,15,20,0.9), transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-gold sm:mb-12 sm:gap-4 sm:text-[11px] sm:tracking-[0.4em]">
          <span className="h-px w-9 bg-gold sm:w-12" /> Prologue
        </div>
        <p className="mf-text font-display text-[clamp(1.5rem,5.6vw,5.6rem)] font-medium uppercase leading-[1.14] tracking-[-0.01em]">
          {tokens.map((t, i) => {
            if (t.type === "pill") {
              return (
                <span
                  key={i}
                  className="mf-pill relative mx-[0.12em] inline-block h-[0.82em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline"
                >
                  <img
                    src={images[t.text as keyof typeof images]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </span>
              );
            }
            return (
              <span
                key={i}
                className={`mf-word inline-block ${
                  t.type === "em"
                    ? "font-serif text-[1.14em] font-light normal-case italic leading-none tracking-normal text-gold-hi"
                    : ""
                }`}
              >
                {t.text}
                {i < tokens.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
