"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/herosection/herosection.webp", alt: "City skyline at dusk" },
  { src: "/images/herosection/herosection2.png", alt: "City skyline above a park at sunrise" },
  { src: "/images/herosection/herosection3.png", alt: "Workers in hard hats silhouetted at sunset" },
];

const INTERVAL = 6000; // ms each slide stays on screen

// Background slideshow for the hero: slides cross-fade, the visible one slowly zooms in,
// and the bars at the bottom right show progress and let you jump to a slide.
export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active]);

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-1200 ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover transition-transform ease-out motion-reduce:transition-none ${
                // The outgoing slide keeps its zoom while it fades, then resets out of sight.
                i === active ? "scale-[1.08] duration-7000" : "scale-100 delay-1200 duration-0"
              }`}
            />
          </div>
        ))}
      </div>

      <div className="absolute bottom-12 right-6 z-10 flex items-center gap-3 md:right-16 lg:right-32">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            className="group py-3"
          >
            <span className="block h-0.5 w-10 overflow-hidden bg-white/35 transition-colors group-hover:bg-white/60 md:w-14">
              {i === active && (
                <span
                  key={active}
                  className="block h-full origin-left bg-white motion-reduce:animate-none"
                  style={{ animation: `hero-progress ${INTERVAL}ms linear forwards` }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
