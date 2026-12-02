import { useCallback, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { lenis } from "@/lib/scroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import YearTicker from "@/components/YearTicker";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import { marqueeA } from "@/data/history";
import Timeline from "@/components/Timeline";
import Disintegration from "@/components/Disintegration";
import Figures from "@/components/Figures";
import Archway from "@/components/Archway";
import Legacy from "@/components/Legacy";
import Finale from "@/components/Finale";

export default function App() {
  const [ready, setReady] = useState(false);

  // Lenis ↔ GSAP ticker ↔ ScrollTrigger
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis.stop();

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Layout can shift once web fonts arrive
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
    };
  }, []);

  const handleDone = useCallback(() => {
    setReady(true);
    lenis.start();
    window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }, []);

  return (
    <>
      <div className="grain" aria-hidden />
      <Cursor />
      <Preloader onDone={handleDone} />
      <Nav ready={ready} />
      <YearTicker />

      <main>
        <Hero ready={ready} />
        <Manifesto />
        <Stats />
        <div className="relative z-10 border-y border-ink/15 bg-marble py-3 text-ink sm:py-4">
          <Marquee
            items={marqueeA}
            duration={54}
            className="font-display text-[clamp(1.3rem,3.6vw,3.4rem)] font-semibold uppercase tracking-[0.1em]"
          />
        </div>
        <Timeline />
        <Disintegration />
        <Figures />
        <Archway />
        <Legacy />
        <Finale />
      </main>
    </>
  );
}
