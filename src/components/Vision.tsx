import Image from "next/image";
import ExistenceBanner from "./ExistenceBanner";
import SectionIntro from "./SectionIntro";
import SwipeHint from "./SwipeHint";
import { existence, existenceIntro } from "@/lib/content";

// Two photos per row: a wider one first, then a narrower one.
// Objective borrows the hero and footer photos until it has its own.
const photos: Record<string, { src: string; alt: string }[]> = {
  Vision: [
    { src: "/images/Nexus/4.png", alt: "Hands holding up a pair of glasses against the sky" },
    { src: "/images/Nexus/1.png", alt: "Glass office tower against a blue sky" },
  ],
  Mission: [
    { src: "/images/Nexus/5.png", alt: "Vision, mission and values sketched on paper" },
    { src: "/images/Nexus/3.png", alt: "Office towers seen from below" },
  ],
  Objective: [
    { src: "/images/herosection/herosection2.png", alt: "City skyline above a park at sunrise" },
    { src: "/images/footer-cta.jpg", alt: "Green hills under a misty sky" },
  ],
};

const pad = "px-6 md:px-16 lg:px-32";

export default function Vision() {
  return (
    <section id="vision" data-nav="dark" className="bg-forest pb-28 text-white">
      <ExistenceBanner />

      <div id="existence-list" className={`pt-28 ${pad}`}>
        <SectionIntro label="Our existence" title="Vision, mission and objective" text={existenceIntro} />
        <SwipeHint />
      </div>

      {/* Phones and tablets: a sideways swipe carousel of cards (photos on top) that snap into
          place, with the next card peeking in. Desktop: full-width rows. */}
      <div
        className={`no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 pb-2 md:scroll-px-16 lg:mt-16 lg:block lg:overflow-visible lg:border-b lg:border-white/20 lg:px-0 lg:pb-0 px-6 md:px-16`}
      >
        {existence.map((e) => (
          <article
            key={e.title}
            className="flex w-[85%] shrink-0 snap-start flex-col gap-6 rounded-2xl bg-white/5 p-4 sm:w-[60%] lg:grid lg:w-auto lg:grid-cols-12 lg:items-start lg:gap-8 lg:rounded-none lg:border-t lg:border-white/20 lg:bg-transparent lg:px-32 lg:py-6"
          >
            <h3 className="font-display text-title lg:col-span-3 lg:pt-2">{e.title}</h3>

            <div className="lg:col-span-4">
              <ul className="flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <li key={t} className="bg-white px-3 py-1.5 text-label text-forest">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-sm text-body text-white/85 lg:mt-8">{e.text}</p>
            </div>

            <div className="order-first flex h-44 gap-3 lg:order-0 lg:col-span-5 lg:gap-4">
              {(photos[e.title] ?? []).map((p, i) => (
                <div key={p.src} className={`relative overflow-hidden bg-white/10 ${i === 0 ? "flex-[1.6]" : "flex-1"}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 22vw, 50vw" : "(min-width: 1024px) 14vw, 30vw"}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
