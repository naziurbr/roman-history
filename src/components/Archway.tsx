import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const ARCHES = [0, 1, 2, 3, 4, 5, 6];
const RING =
  "M-14 552 V250 A214 214 0 0 1 414 250 V552 H370 V250 A170 170 0 0 0 30 250 V552 Z";
const INNER = "M30 552 V250 A170 170 0 0 1 370 250 V552";
const VOLUTE = "M8 552 V250 A192 192 0 0 1 392 250 V552";
const KEYSTONE = "M184 82 L216 82 L226 34 L174 34 Z";

/** Radial joints between the voussoirs of the arch ring (no clip-path needed). */
const VOUSSOIRS = Array.from({ length: 13 }, (_, i) => {
  const a = ((180 + i * 15) * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const p = (r: number) => `${(200 + r * c).toFixed(1)} ${(250 + r * s).toFixed(1)}`;
  return `M${p(170)} L${p(214)}`;
});
const PIER_JOINTS = [300, 356, 412, 468, 524].flatMap((y) => [`M-14 ${y} H30`, `M370 ${y} H414`]);

/**
 * A scroll-driven flight through a triumphal arch: seven arches scale past the
 * camera while a light grows at the end of the tunnel. Pure CSS 3D + GSAP.
 */
export default function Archway() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>(".arch-el");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.7 },
      });

      els.forEach((el, i) => {
        const s = i * 0.145 - 0.06;
        tl.fromTo(
          el,
          { scale: 0.16, opacity: 0, rotateZ: i % 2 ? 1.4 : -1.4 },
          { opacity: 1, duration: 0.14, ease: "none" },
          s,
        )
          .to(el, { opacity: 0, duration: 0.26, ease: "none" }, s + 0.52)
          .to(el, { scale: 3.6, rotateZ: 0, duration: 0.9, ease: "power1.in" }, s);
      });

      tl.fromTo(".arch-glow", { scale: 0.2, opacity: 0.15 }, { scale: 2.6, opacity: 0.9, ease: "none", duration: 1.15 }, 0.1)
        .fromTo(".arch-copy", { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: "none", duration: 0.16 }, 0.8)
        .fromTo(".arch-copy .rule", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.14 }, 0.84);
    },
    { scope: section },
  );

  return (
    <section ref={section} data-chapter="Interlude — The Arch" className="relative h-[230vh] bg-coal">
      <div
        className="arch-stage sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden"
        style={{ perspective: "900px" }}
      >
        {/* Reusable arch geometry */}
        <svg aria-hidden width="0" height="0" className="absolute" focusable="false">
          <defs>
            <g id="roman-arch">
              <path d={RING} fill="rgba(239,231,214,0.055)" stroke="#efe7d6" strokeWidth="7" strokeLinejoin="round" />
              <g fill="none" stroke="#efe7d6" strokeWidth="1.5" opacity="0.34">
                {VOUSSOIRS.map((d, i) => (
                  <path key={`v${i}`} d={d} />
                ))}
                {PIER_JOINTS.map((d, i) => (
                  <path key={`p${i}`} d={d} />
                ))}
              </g>
              <path d={INNER} fill="none" stroke="#efe7d6" strokeWidth="4" opacity="0.95" />
              <path d={VOLUTE} fill="none" stroke="#c9a24b" strokeWidth="2" strokeDasharray="14 9" opacity="0.75" />
              <path d={KEYSTONE} fill="none" stroke="#c9a24b" strokeWidth="3" />
              <path d="M-14 552 H414" stroke="#efe7d6" strokeWidth="7" />
              <path d="M-30 540 H430" stroke="#c9a24b" strokeWidth="2" opacity="0.6" />
            </g>
          </defs>
        </svg>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 52%, rgba(201,162,75,0.16), rgba(11,8,6,0.92) 58%, #0b0806 100%)",
          }}
        />
        <div
          className="arch-glow pointer-events-none absolute left-1/2 top-1/2 h-[46vw] w-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(255,238,200,0.95) 0%, rgba(236,206,126,0.5) 32%, rgba(201,162,75,0.12) 60%, transparent 75%)",
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          {ARCHES.map((i) => (
            <div
              key={i}
              className="arch-el absolute aspect-[480/560] w-[min(64vh,86vw)] will-change-transform"
              style={{ opacity: 0 }}
            >
              <svg viewBox="-40 0 480 560" className="h-full w-full overflow-visible" aria-hidden>
                <use href="#roman-arch" />
              </svg>
            </div>
          ))}
        </div>

        <div
          className="arch-copy pointer-events-none absolute inset-x-0 bottom-[10vh] z-10 px-5 text-center opacity-0 sm:px-6"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="rule mx-auto mb-4 h-px w-16 origin-center bg-gold sm:mb-6 sm:w-20" />
          <div className="mb-3 font-mono text-[9px] uppercase tracking-[0.38em] text-gold sm:mb-4 sm:text-[10px] sm:tracking-[0.45em]">
            Interlude
          </div>
          <p className="mx-auto max-w-2xl font-serif text-[clamp(1.15rem,3.8vw,2.6rem)] font-light leading-[1.25] text-marble">
            Rome built the arch &mdash; then taught the world to build under it.
          </p>
        </div>
      </div>
    </section>
  );
}
