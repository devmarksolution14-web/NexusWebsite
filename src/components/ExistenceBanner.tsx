"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Scroll banner that opens the "Our existence" section. It follows the reference timeline:
//   1. The full-screen box pins once it fills the screen, for one screen height of scrolling.
//   2. The whole box scales down (1 -> 0.6 on desktop, 0.7 on tablet, 0.6 on phones).
//   3. Then the content inside the box rises in, one block after another.
// Times are in the reference's own units: scale runs 0-0.5, each content block takes 0.5
// and starts 0.3 after the previous one. The scroll position drives the timeline, and the
// shown position eases towards it (like a 1 second scrub) so the motion glides.

const SPAN = 1.3;
// Seconds; how quickly the animation catches up with the scroll. Kept short because the
// page scroll itself is already smoothed by Lenis (SmoothScroll.tsx).
const SMOOTHING = 0.12;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (x: number) => 1 - (1 - x) * (1 - x);
const segment = (t: number, start: number, length: number) => easeOut(clamp01((t - start) / length));
const minScale = () => (window.innerWidth >= 1024 ? 0.6 : window.innerWidth >= 768 ? 0.7 : 0.6);

export default function ExistenceBanner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const box = boxRef.current;
    if (!wrap || !box) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const target = () => {
      const r = wrap.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      return range > 0 ? clamp01(-r.top / range) : 0;
    };

    const render = (p: number) => {
      const t = p * SPAN;
      const s = 1 - (1 - minScale()) * segment(t, 0, 0.5);
      box.style.transform = `scale(${s})`;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const k = segment(t, 0.5 + i * 0.3, 0.5);
        el.style.opacity = String(k);
        el.style.transform = `translateY(${(1 - k) * 100}px)`;
      });
    };

    // Start where the page already is, so a reload part-way down doesn't replay the animation.
    let shown = target();
    let raf = 0;
    let last = 0;
    render(shown);

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const goal = target();
      shown = reduce ? goal : shown + (goal - shown) * (1 - Math.exp(-dt / SMOOTHING));
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      render(shown);
      // Keep animating only until the shown position has caught up.
      raf = shown === goal ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
    };
  }, []);

  const hidden = { opacity: 0, transform: "translateY(100px)" };

  return (
    // 200svh tall: one screen for the banner itself plus one screen of pinned scrolling.
    <div ref={wrapRef} className="relative h-[200svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          ref={boxRef}
          className="relative flex h-full w-full origin-center flex-col items-center justify-center overflow-hidden bg-forest-deep px-6 text-center will-change-transform"
        >
          <Image
            src="/images/Nexus/MapImage.png"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* Darkens the map so the white text reads on the light land areas. */}
          <div aria-hidden className="absolute inset-0 bg-black/45" />

          {/* The box is scaled to 0.6 when this text appears, so it is set larger than other headings. */}
          <div
            ref={(el) => {
              itemRefs.current[0] = el;
            }}
            style={hidden}
            className="relative text-white"
          >
            <p className="text-[clamp(1rem,1.3vw,1.25rem)] font-medium">Why Nexus</p>
            <h2 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.03em]">
              Qualified. Trusted. Ready.
            </h2>
          </div>

          <div
            ref={(el) => {
              itemRefs.current[1] = el;
            }}
            style={hidden}
            className="relative mt-6 flex flex-col items-center gap-8"
          >
            <p className="max-w-2xl text-[clamp(1.125rem,1.6vw,1.5rem)] leading-relaxed text-white/70">
              We recruit skilled Nepalese talent for employers across the Middle East and beyond, with
              transparency and ethics at every step.
            </p>
            <a
              href="#existence-list"
              aria-label="Read about our vision, mission and objective"
              className="grid h-16 w-16 place-items-center bg-white text-forest transition hover:bg-leaf hover:text-white"
            >
              <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
