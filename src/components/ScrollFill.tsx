"use client";

import { useEffect, useRef } from "react";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// The wrapper is tall, and the inner box is pinned (sticky) while you scroll through it.
// Scroll progress 0 to 1 is written to --p on the wrapper; HighlightText reads it to fill the words.
// With slideUp, the pinned box first slides up from the bottom of the screen as a panel.
export default function ScrollFill({
  id,
  className,
  height = "h-[200svh]",
  slideUp = false,
  clip = false,
  nav,
  children,
}: {
  id?: string;
  nav?: "light" | "dark"; // background tone, read by the navbar to pick its colour
  className?: string;
  height?: string;
  slideUp?: boolean;
  clip?: boolean; // hide overflow, for content that starts off-screen
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const panel = panelRef.current;
    if (!wrap || !panel) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const range = wrap.offsetHeight - window.innerHeight;
      const raw = range > 0 ? clamp01(-wrap.getBoundingClientRect().top / range) : 1;

      if (slideUp) {
        // Slide starts as soon as the section enters from the bottom of the screen,
        // and finishes when its top reaches the top of the screen.
        const vh = window.innerHeight;
        const entering = clamp01((vh - wrap.getBoundingClientRect().top) / vh);
        const slide = reduce.matches ? 1 : easeOut(entering);
        panel.style.transform = `translate3d(0, ${((1 - slide) * 100).toFixed(2)}%, 0)`;
      }

      const fill = reduce.matches ? 1 : slideUp ? clamp01((raw - 0.25) / 0.6) : raw;
      wrap.style.setProperty("--p", fill.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [slideUp]);

  return (
    <div
      ref={wrapRef}
      id={id}
      className={`relative ${height}`}
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div
        ref={panelRef}
        data-nav={nav}
        className={`sticky top-0 flex h-svh items-center will-change-transform ${clip ? "overflow-hidden" : "overflow-y-auto"} ${className ?? ""}`}
      >
        {children}
      </div>
    </div>
  );
}
