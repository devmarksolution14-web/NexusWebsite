import type { CSSProperties } from "react";
import Image from "next/image";
import SectionIntro from "./SectionIntro";
import SwipeHint from "./SwipeHint";
import { areas } from "@/lib/content";

// One photo per area, in the same order as `areas` in content.ts.
const photos = [
  "/images/RecruitmentAreas/Engineering.png",
  "/images/RecruitmentAreas/ConstructionWorker.png",
  "/images/RecruitmentAreas/Hotel.png",
  "/images/RecruitmentAreas/Shopping.png",
];

// Stacking rows: on large screens each row is sticky, and each one pins STEP px lower
// than the row before it. As you scroll, the next row slides over the previous one and
// leaves a STEP-high strip of it (number and title) visible above.
const FIRST_TOP = 104;
const STEP = 72;

export default function Expertise() {
  const n = areas.length;

  return (
    <section id="expertise" data-nav="light" className="bg-mint px-6 py-28 md:px-16 lg:px-32">
      <SectionIntro
        label="Expertise"
        title="Our recruitment areas"
        text="We currently focus on these four areas and expand based on the demand of our clients."
      />

      <SwipeHint />

      {/* Phones and tablets: a sideways swipe carousel of cards that snap into place, with the
          next card peeking in. Desktop: the stacking sticky rows. */}
      <ol
        className="no-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:-mx-16 md:scroll-px-16 md:px-16 lg:mx-0 lg:mt-16 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
        aria-label="Recruitment areas"
      >
        {areas.map((a, i) => (
          <li
            key={a.title}
            style={{ "--top": `${FIRST_TOP + i * STEP}px`, "--gap": `${(n - 1 - i) * STEP}px` } as CSSProperties}
            className="w-[85%] shrink-0 snap-start rounded-2xl bg-white p-4 sm:w-[60%] lg:sticky lg:top-(--top) lg:mb-(--gap) lg:w-auto lg:rounded-none lg:border-t lg:border-mint-line lg:bg-mint lg:p-0"
          >
            <article className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:py-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mint-line lg:col-span-3 lg:aspect-square">
                <Image
                  src={photos[i]}
                  alt={a.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-9 lg:grid lg:grid-cols-9 lg:gap-x-6">
                <p className="text-label lg:col-span-1">0{i + 1}</p>

                <div className="mt-2 lg:col-span-4 lg:mt-0">
                  <h3 className="font-display text-title">{a.title}</h3>
                  <p className="mt-4 max-w-sm text-body">{a.text}</p>
                </div>

                <div className="mt-8 lg:col-span-4 lg:mt-0">
                  <p className="text-label">Includes</p>
                  <ul className="mt-4">
                    {a.roles.map((r) => (
                      <li key={r} className="flex items-center gap-3 border-b border-mint-line py-3 text-body">
                        <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-paper" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
