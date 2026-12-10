import Image from "next/image";
import { hero, site } from "@/lib/content";
import HeroCarousel from "./HeroCarousel";

// Desktop: the intro and "Talk to our team" sit top right, the headline bottom left.
// Phones: everything is grouped at the bottom, headline first, with smaller type, and the
// slide bars sit underneath it.
export default function Hero() {
  return (
    <section id="top" data-nav="hero" className="sticky top-0 isolate min-h-svh overflow-hidden bg-black">
      <HeroCarousel />
      {/* Darkens the photos so the white text stays readable. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/30 to-black/45" />

      <div className="relative flex min-h-svh flex-col justify-end px-6 pb-24 pt-32 md:justify-between md:px-16 md:pb-12 md:pt-40 lg:px-32">
        <div className="order-2 mt-6 max-w-md animate-fade-up md:order-0 md:mt-0 md:ml-auto">
          <p className="text-body text-white/85 md:text-lead md:text-white">
            Executive search and selection for employers and candidates, licensed by the Government of Nepal.
          </p>

          <a
            href="#contact"
            className="mt-6 flex items-center gap-3 rounded-md bg-white p-1.5 pr-5 text-black transition hover:bg-forest hover:text-white md:mt-8 md:gap-4 md:p-2 md:pr-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-white ring-1 ring-line md:h-14 md:w-14">
              <Image src={site.logo} alt="" width={44} height={44} className="h-8 w-8 md:h-11 md:w-11" />
            </span>
            <span className="text-label">Talk to our team</span>
          </a>
        </div>

        <div className="order-1 animate-fade-up md:order-0 md:mt-auto">
          <h1 className="max-w-3xl font-display text-[1.875rem] leading-[1.1] font-medium tracking-[-0.025em] text-white md:text-display">
            {hero.headline}
          </h1>

          {/* On phones "Talk to our team" is the call to action, so this one is desktop only. */}
          <a
            href="#contact"
            className="mt-10 hidden items-center gap-3 bg-white px-6 py-4 text-label text-black transition hover:bg-forest hover:text-white md:inline-flex"
          >
            Get started
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
