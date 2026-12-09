"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";

// Full-width, opaque navbar. It slides up out of view while you scroll down and slides
// back in as soon as you scroll up.
//
// Its colour contrasts with the section underneath it. Each section is tagged with
// data-nav="light" (white or light green background) or data-nav="dark" (dark green or a
// dark photo):
//   over a light section -> green bar, white text
//   over a dark section  -> white bar, green text
type Tone = "light" | "dark";

// Which kind of section sits under the bar. When sections overlap (the About panel slides
// over the hero), the later one in the page is the one on top.
function toneUnderBar(): Tone {
  const probe = 32; // px from the top of the window: the middle of the bar
  let tone: Tone = "dark";
  document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) tone = el.dataset.nav === "light" ? "light" : "dark";
  });
  return tone;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [under, setUnder] = useState<Tone>("dark");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 4) {
        // Keep it visible near the top of the page.
        const goingDown = delta > 0 && y > 80;
        setHidden(goingDown);
        if (goingDown) setOpen(false);
        lastY.current = y;
      }
      setUnder(toneUnderBar());
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const green = under === "light"; // green bar over light sections, white bar over dark ones

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${green ? "border-white/10 bg-forest text-white" : "border-line bg-white text-forest"}`}
    >
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 md:px-16 lg:px-32">
        <Link href="#top" aria-label={`${site.shortName} home`} className="flex items-center gap-3">
          {/* White disc so the badge reads on the green bar too. */}
          <span className="rounded-full bg-white p-0.5">
            <Image src={site.logo} alt="" width={36} height={36} />
          </span>
          <span className="font-display text-sm font-semibold">{site.shortName}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm transition-opacity hover:opacity-60">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-4">
          <a
            href="#contact"
            className={`hidden px-5 py-2.5 text-sm font-medium transition hover:bg-leaf hover:text-white sm:inline-flex ${
              green ? "bg-white text-forest" : "bg-forest text-white"
            }`}
          >
            Contact us
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-8 w-8 flex-col items-end justify-center gap-[5px] lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <span className={`h-[2px] w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-[2px] w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-[2px] w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className={`border-t px-6 py-3 md:px-16 lg:hidden ${green ? "border-white/15" : "border-line"}`}>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm transition-opacity hover:opacity-60"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
