import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const WORD = "ROMA";
const TARGET = 12000; // desired particle count
const LIFE = 0.5; // fraction of scroll a particle takes to finish
const COLORS = ["#efe7d6", "#e8c874", "#e8863a", "#ff5f2e"];
const ALPHAS = [1, 0.72, 0.46, 0.24];

interface P {
  ox: number;
  oy: number;
  ang: number;
  dist: number;
  fall: number;
  delay: number;
}

/**
 * "The Fall" — the word ROMA is rendered to a canvas, sampled into ~12k cells,
 * and blown apart as you scroll: each cell detaches on its own delay, drifts,
 * heats from marble → gold → ember, and disappears. All work happens on scroll
 * updates only, so nothing animates while the page is idle.
 */
export default function Disintegration() {
  const section = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [staticMode, setStaticMode] = useState(false);

  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const textRef = useRef<HTMLCanvasElement | null>(null);
  const W = useRef(0);
  const H = useRef(0);
  const cell = useRef(6);
  const parts = useRef<P[]>([]);
  const buckets = useRef<number[][]>(Array.from({ length: 16 }, () => []));
  const prog = useRef(0);

  const draw = () => {
    const ctx = ctxRef.current;
    const textLayer = textRef.current;
    if (!ctx || !textLayer || typeof Path2D === "undefined") return;
    const w = W.current;
    const h = H.current;
    if (w < 2 || h < 2) return;

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(textLayer, 0, 0);

    const p = prog.current;
    const ps = parts.current;
    const step = cell.current;
    const bs = buckets.current;
    for (let i = 0; i < bs.length; i++) bs[i].length = 0;

    const erase = new Path2D();
    let started = 0;

    for (let i = 0; i < ps.length; i++) {
      const q = ps[i];
      const local = (p - q.delay) / LIFE;
      if (local <= 0) continue;
      const t = local >= 1 ? 1 : local;
      started++;
      erase.rect(q.ox, q.oy, step, step);
      if (t >= 1) continue;

      const e = t * t * (3 - 2 * t);
      const d = e * q.dist;
      const x = q.ox + Math.cos(q.ang) * d;
      const y = q.oy + Math.sin(q.ang) * d + e * e * q.fall;
      const a = 1 - Math.pow(t, 1.7);
      if (a <= 0.03) continue;

      const ci = t < 0.22 ? 0 : t < 0.48 ? 1 : t < 0.74 ? 2 : 3;
      const ai = a > 0.85 ? 0 : a > 0.6 ? 1 : a > 0.35 ? 2 : 3;
      const arr = bs[ci * 4 + ai];
      arr.push(x, y);
    }

    if (started) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "#000";
      ctx.fill(erase);
      ctx.globalCompositeOperation = "source-over";
    }

    for (let b = 0; b < 16; b++) {
      const arr = bs[b];
      if (!arr.length) continue;
      ctx.globalAlpha = ALPHAS[b & 3];
      ctx.fillStyle = COLORS[b >> 2];
      ctx.beginPath();
      for (let i = 0; i < arr.length; i += 2) ctx.rect(arr[i], arr[i + 1], step, step);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const build = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx || typeof Path2D === "undefined" || typeof ResizeObserver === "undefined") {
      setStaticMode(true);
      return;
    }
    const w = Math.round(cv.clientWidth);
    const h = Math.round(cv.clientHeight);
    if (w < 40 || h < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctxRef.current = ctx;
    W.current = cv.width;
    H.current = cv.height;

    const off = textRef.current ?? (textRef.current = document.createElement("canvas"));
    off.width = cv.width;
    off.height = cv.height;
    const oc = off.getContext("2d");
    if (!oc) {
      setStaticMode(true);
      return;
    }
    oc.setTransform(dpr, 0, 0, dpr, 0, 0);

    try {
      // Fit the word
      let size = Math.min(h * 0.4, w * 0.3);
      oc.font = `700 ${size}px Cinzel, Georgia, serif`;
      const maxW = w * 0.86;
      const first = oc.measureText(WORD).width;
      if (first > maxW) size = size * (maxW / first);
      size = Math.max(36, size);
      oc.font = `700 ${size}px Cinzel, Georgia, serif`;

      const m = oc.measureText(WORD);
      const bw = m.width;
      const ascent = (m as TextMetrics).actualBoundingBoxAscent ?? size * 0.72;
      const descent = (m as TextMetrics).actualBoundingBoxDescent ?? size * 0.04;
      const baselineY = h * 0.45 + ascent / 2;
      const left = (w - bw) / 2;

      oc.textAlign = "left";
      oc.textBaseline = "alphabetic";
      oc.fillStyle = "#ffffff";
      oc.fillText(WORD, left, baselineY);

      // Sample
      const stepCss = Math.max(3, Math.min(8, Math.sqrt((bw * (ascent + descent)) / TARGET)));
      const stepDev = Math.max(2, Math.round(stepCss * dpr));
      cell.current = stepDev;

      const sx = Math.max(0, Math.round(left * dpr));
      const sy = Math.max(0, Math.round((baselineY - ascent) * dpr));
      const sw = Math.min(off.width - sx, Math.round(bw * dpr));
      const sh = Math.min(off.height - sy, Math.round((ascent + descent) * dpr));
      if (sw < 4 || sh < 4) throw new Error("bad sample rect");

      const img = oc.getImageData(sx, sy, sw, sh).data;
      const cx = off.width / 2;
      const cy = (baselineY - ascent / 2) * dpr;
      const maxD = Math.hypot(sw / 2, sh / 2) || 1;

      const list: P[] = [];
      for (let y = 0; y < sh; y += stepDev) {
        for (let x = 0; x < sw; x += stepDev) {
          if (img[(y * sw + x) * 4 + 3] < 140) continue;
          const ox = sx + x;
          const oy = sy + y;
          const dx = ox - cx;
          const dy = oy - cy;
          const d = Math.hypot(dx, dy) || 1;
          list.push({
            ox,
            oy,
            ang: Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.2,
            dist: 60 + Math.pow(Math.random(), 1.7) * 900 * dpr,
            fall: (40 + Math.random() * 260) * dpr,
            delay: 0.03 + 0.33 * (d / maxD) + Math.random() * 0.13,
          });
        }
      }
      if (!list.length) throw new Error("no particles");
      parts.current = list;
      setStaticMode(false);
      draw();
    } catch {
      setStaticMode(true);
    }
  };

  // Canvas lifecycle
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStaticMode(true);
      return;
    }
    let ro: ResizeObserver | null = null;
    const start = () => {
      build();
      const cv = canvasRef.current;
      if (cv && "ResizeObserver" in window) {
        ro = new ResizeObserver(() => {
          build();
          draw();
        });
        ro.observe(cv);
      }
    };
    if (document.fonts?.ready) document.fonts.ready.then(start).catch(start);
    else start();
    return () => ro?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll scrub
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          prog.current = self.progress;
          draw();
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.35 },
      });
      tl.to(".di-top", { opacity: 0, y: -40, ease: "none", duration: 0.22 }, 0)
        .to(".di-caption", { opacity: 0, y: -20, ease: "none", duration: 0.16 }, 0)
        .fromTo(".di-copy", { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: "none", duration: 0.24 }, 0.6)
        .fromTo(".di-rule", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.2 }, 0.62)
        .fromTo(".di-vignette", { opacity: 0.2 }, { opacity: 1, ease: "none", duration: 0.35 }, 0.5);
    },
    { scope: section },
  );

  return (
    <section ref={section} data-chapter="V — The Fall" className="relative h-[260vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />

        {/* Accessible / reduced-motion fallback */}
        <h2 className={staticMode ? "relative z-10 text-center font-display text-[clamp(4rem,26vw,20rem)] font-black uppercase leading-none text-marble" : "sr-only"}>
          The Fall &mdash; AD 476
        </h2>

        <div className="di-vignette pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink/85 opacity-20" />

        <div className="di-top pointer-events-none absolute left-4 top-[13vh] z-10 sm:left-8 sm:top-[16vh]">
          <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-rosso sm:text-[11px] sm:tracking-[0.4em]">AD 476</div>
          <div className="mt-2.5 h-px w-14 bg-rosso sm:mt-3 sm:w-16" />
          <div className="mt-2.5 font-display text-base uppercase tracking-[0.24em] text-marble/80 sm:mt-3 sm:text-lg sm:tracking-[0.3em]">
            The Fall
          </div>
        </div>

        <div className="di-caption pointer-events-none absolute inset-x-0 bottom-[42vh] z-10 text-center font-mono text-[9px] uppercase tracking-[0.42em] text-bone/45 sm:bottom-[38vh] sm:text-[11px] sm:tracking-[0.5em]">
          Twelve centuries &middot; one word
        </div>

        <div className="di-copy pointer-events-none absolute inset-x-0 bottom-[5vh] z-10 px-4 opacity-0 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="di-rule mx-auto mb-5 h-px w-20 origin-center bg-gold sm:mb-7 sm:w-24" />
            <p className="font-serif text-[clamp(0.98rem,3.6vw,2.5rem)] font-light leading-[1.28] text-marble sm:leading-[1.25]">
              There was no last day. The Senate still met, the granaries still shipped, the roads still carried the
              mail &mdash; until one spring a general sent the boy-emperor home to a villa in Campania and kept the
              crown for himself.
            </p>
            <p className="mt-3.5 font-serif text-[clamp(0.9rem,2.8vw,1.5rem)] font-light italic leading-snug text-gold-hi/90 sm:mt-5">
              Rome did not burn. It was left behind &mdash; slowly, in the language of everyone it had conquered.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
