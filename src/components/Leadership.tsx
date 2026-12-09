"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { leaders } from "@/lib/content";
import SectionIntro from "./SectionIntro";

// Placeholder photos for now. Replace these files with the real portraits.
const photos = [
  "/images/leaders/mohan-gautam.jpg",
  "/images/leaders/cp-gautam.jpg",
  "/images/leaders/margali-max.jpg",
];

const n = leaders.length;
const ease = "duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]";

// Pinned slider. The wrapper is n screens tall and the stage inside it is sticky.
// Scroll progress (0 to 1) is written to --p, which fills the progress bars.
// The active message changes at each 1/n of the scroll: the new photo wipes in
// from the bottom, the big number rolls up, and the quote and name fade across.
export default function Leadership() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const range = wrap.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / range)) : 0;
      wrap.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(n - 1, Math.floor(p * n)));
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
  }, []);

  return (
    <section id="leadership" data-nav="light" className="bg-ink">
      <div
        ref={wrapRef}
        className="relative"
        style={{ height: `${n * 100}svh`, "--p": 0 } as CSSProperties}
      >
        {/* Heading and slider share one screen: the frame takes whatever height is left. */}
        <div className="sticky top-0 flex h-svh flex-col px-6 pb-6 pt-20 md:px-16 md:pb-8 md:pt-24 lg:px-32">
          <SectionIntro
            label="Leadership"
            title="A message from our founders"
            text="Words from the leadership of Nexus Human Resource."
          />

          {/* On phones the photo takes whatever height the card leaves, so it all fits one screen. */}
          <div className="mt-6 flex min-h-0 w-full flex-1 flex-col gap-3 md:mt-8 md:grid md:grid-cols-12 md:gap-4">
            {/* Photos: each one wipes in from the bottom over the previous one. */}
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-panel md:col-span-8">
              {leaders.map((l, i) => (
                <div
                  key={l.name}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[clip-path] ${ease} motion-reduce:transition-none`}
                  style={{ clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)", zIndex: i }}
                >
                  <Image
                    src={photos[i]}
                    alt={l.name}
                    fill
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Card */}
            <div className="flex shrink-0 flex-col rounded-2xl bg-panel p-5 md:col-span-4 md:p-8">
              <div className="flex gap-3" aria-hidden>
                {leaders.map((l, i) => (
                  <div key={l.name} className="h-0.5 flex-1 bg-line">
                    <div
                      className="h-full bg-paper"
                      style={{ width: `calc(clamp(0, var(--p) * ${n} - ${i}, 1) * 100%)` }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start justify-between md:mt-8">
                <div className="h-9 overflow-hidden md:h-24">
                  <div
                    className={`transition-transform ${ease} motion-reduce:transition-none`}
                    style={{ transform: `translateY(-${(active * 100) / n}%)` }}
                  >
                    {leaders.map((l, i) => (
                      <p
                        key={l.name}
                        className="h-9 font-display text-4xl font-light leading-none md:h-24 md:text-8xl"
                      >
                        {i + 1}
                      </p>
                    ))}
                  </div>
                </div>
                <p className="text-label">/ {n}</p>
              </div>

              <div className="relative mt-3 min-h-20 md:mt-auto md:min-h-28">
                {leaders.map((l, i) => (
                  <p
                    key={l.name}
                    aria-hidden={i !== active}
                    className={`absolute inset-x-0 bottom-0 text-body md:text-lead transition-[opacity,translate] ${ease} motion-reduce:transition-none ${
                      i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                    }`}
                  >
                    &ldquo;{l.message}&rdquo;
                  </p>
                ))}
              </div>

              <div className="relative mt-4 h-16 overflow-hidden rounded-lg bg-ink md:mt-6 md:h-20">
                {leaders.map((l, i) => (
                  <div
                    key={l.name}
                    aria-hidden={i !== active}
                    className={`absolute inset-0 flex flex-col justify-center px-5 transition-[opacity,translate] ${ease} motion-reduce:transition-none ${
                      i === active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    <p className="font-display text-base font-semibold">{l.name}</p>
                    <p className="text-label font-normal">{l.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
