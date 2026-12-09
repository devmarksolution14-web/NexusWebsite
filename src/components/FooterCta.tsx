"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Scroll-driven photo call to action, placed just above the footer.
// The section is tall and its stage is pinned; scroll position drives:
//   - the photo: it starts zoomed in and slowly pulls back (1.3 -> 1.05) while drifting
//     upwards, like a camera move, eased so it glides after the scroll,
//   - a dark overlay (from 58% of the way through),
//   - the heading, which wipes up into view (from 64%),
//   - the button (from 74%).
// A white fade at the top blends it into the page above, and a fade at the bottom
// runs into the footer colour.
//
// Photo: public/images/Nexus/FooterImage.png. The always-on green fade at the bottom
// of the stage carries it into the dark green footer.

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);
const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);
const easeInCubic = (v: number) => Math.pow(v, 3);
const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

export default function FooterCta() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    const stage = stageRef.current;
    const photo = photoRef.current;
    const content = contentRef.current;
    const button = buttonRef.current;
    if (!scroller || !stage || !photo || !content || !button) return;

    const progress = () => {
      const rect = scroller.getBoundingClientRect();
      const distance = Math.max(1, scroller.offsetHeight - window.innerHeight);
      return clamp(-rect.top / distance);
    };

    const render = (p: number) => {
      const vh = window.innerHeight;
      const edge = Math.min(42, vh * 0.05);
      const drift = (1 - easeOutCubic(clamp(p / 0.12)) - easeInCubic(clamp((p - 0.88) / 0.12))) * edge;

      // Camera move: pull back and rise across the whole scroll.
      const move = easeInOut(p);
      const scale = 1.3 - 0.25 * move;
      const rise = 4 - 8 * move; // percent of the stage height
      photo.style.transform = `translate3d(0, calc(${rise}% + ${drift}px), 0) scale(${scale})`;

      const overlay = easeOutCubic(clamp((p - 0.58) / 0.34)) * 0.6;
      const text = easeOutCubic(clamp((p - 0.64) / 0.24));
      const btn = easeOutCubic(clamp((p - 0.74) / 0.16));
      stage.style.setProperty("--overlay", overlay.toFixed(3));
      content.style.opacity = String(text);
      content.style.transform = `translate3d(0, ${26 - 26 * text + drift}px, 0) scale(${0.98 + 0.02 * text})`;
      content.style.clipPath = `inset(${18 - 18 * text}% 0 0 0)`;
      button.style.opacity = String(btn);
      button.style.transform = `translate3d(0, ${18 - 18 * btn}px, 0)`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      return;
    }

    // The shown position eases towards the scroll position; faster when it is far behind.
    let shown = progress();
    let raf = 0;
    render(shown);

    const tick = () => {
      const goal = progress();
      const gap = Math.abs(goal - shown);
      const k = gap > 0.2 ? 0.1 : gap > 0.06 ? 0.075 : 0.055;
      shown += (goal - shown) * k;
      if (Math.abs(goal - shown) < 0.0004) shown = goal;
      render(shown);
      raf = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <div ref={scrollRef} data-nav="dark" className="relative isolate h-[300vh] min-h-[1900px] bg-forest-deep text-white">
      {/* Blends in from the white section above. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[clamp(180px,28vh,260px)] bg-linear-to-b from-white via-white/70 to-transparent md:h-[clamp(100px,16vh,190px)]"
      />

      <section
        ref={stageRef}
        aria-label="Start hiring with Nexus HR"
        className="sticky top-0 h-svh min-h-[600px] overflow-hidden md:min-h-[620px]"
        style={{ "--overlay": 0 } as React.CSSProperties}
      >
        <div
          ref={photoRef}
          aria-hidden
          className="absolute inset-0 will-change-transform"
          style={{ transform: "translate3d(0, 4%, 0) scale(1.3)" }}
        >
          <Image src="/images/Nexus/FooterImage.png" alt="" fill sizes="100vw" className="object-cover" />
        </div>

        {/* Dark green wash that deepens as the text arrives, so the text reads and the
            whole scene settles into the brand green. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-1 bg-linear-to-b from-forest-deep/70 via-forest-deep/90 to-forest"
          style={{ opacity: "var(--overlay)" }}
        />
        {/* Always-on fade at the bottom of the photo into the footer green. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[45%] bg-linear-to-b from-transparent via-forest/60 to-forest"
        />

        <div
          ref={contentRef}
          className="relative z-2 mx-auto flex h-full w-[min(92vw,780px)] flex-col items-center justify-center px-6 text-center will-change-transform"
          style={{ opacity: 0, transform: "translateY(26px) scale(0.98)", clipPath: "inset(18% 0 0 0)" }}
        >
          <p className="text-label">Start hiring</p>
          <h2 className="mt-5 font-display text-display">
            Your next team is waiting
            <span className="block font-light">in Nepal</span>
          </h2>

          <a
            ref={buttonRef}
            href="#contact"
            style={{ opacity: 0, transform: "translateY(18px)" }}
            className="group relative isolate mt-10 inline-flex min-h-12 min-w-44 items-center justify-center overflow-hidden border border-white/80 bg-white px-7 text-label text-black transition-[color,border-color,translate] duration-500 hover:-translate-y-0.5 hover:border-white hover:text-white"
          >
            {/* Green fill that rises like water on hover. */}
            <span
              aria-hidden
              className="absolute inset-x-0 top-full -z-10 h-[120%] rounded-t-[50%_18%] bg-forest transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[96%]"
            />
            Talk to our team
          </a>
        </div>
      </section>

      {/* Runs into the footer colour below. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-0.5 z-3 h-[calc(clamp(96px,14vh,180px)+3px)] bg-linear-to-b from-transparent to-forest"
      />
    </div>
  );
}
