import Image from "next/image";
import { hero, site } from "@/lib/content";
import HeroCarousel from "./HeroCarousel";

export default function Hero() {
  return (
    <section id="top" data-nav="dark" className="sticky top-0 isolate min-h-svh overflow-hidden bg-black">
      <HeroCarousel />
      {/* Darkens the photos so the white text stays readable. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/25 to-black/40" />

      <div className="relative flex min-h-svh flex-col justify-between px-6 pb-12 pt-40 md:px-16 lg:px-32">
        <div className="ml-auto max-w-md animate-fade-up">
          <p className="text-lead text-white">
            Executive search and selection for employers and candidates, licensed by the Government of Nepal.
          </p>

          <a
            href="#contact"
            className="mt-8 flex items-center gap-4 rounded-md bg-white p-2 pr-6 text-black transition hover:bg-forest hover:text-white"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-sm bg-white ring-1 ring-line">
              <Image src={site.logo} alt="" width={44} height={44} />
            </span>
            <span className="text-label">Talk to our team</span>
          </a>
        </div>

        <div className="mt-auto animate-fade-up">
          <h1 className="max-w-3xl font-display text-display text-white">
            {hero.headline}
          </h1>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 bg-white px-6 py-4 text-label text-black transition hover:bg-forest hover:text-white"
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
