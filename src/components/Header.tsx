"use client";

import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { leaders, nav, office, site } from "@/lib/content";

// Full-width navbar. It slides up out of view while you scroll down and slides back in as
// soon as you scroll up.
//
// Its colour contrasts with the section underneath it. Each section is tagged with
// data-nav="light" (white or light green background) or data-nav="dark" (dark green or a
// dark photo):
//   over a light section -> green bar, white text
//   over a dark section  -> white bar, green text
//   over the hero photo  -> no bar at all, white text (data-nav="hero")
//
// Below the lg breakpoint the links move into a full-screen menu opened by the hamburger.
type Tone = "light" | "dark" | "hero";

// Which kind of section sits under the bar. When sections overlap (the About panel slides
// over the hero), the later one in the page is the one on top.
function toneUnderBar(): Tone {
  const probe = 32; // px from the top of the window: the middle of the bar
  let tone: Tone = "dark";
  document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) {
      const t = el.dataset.nav;
      tone = t === "light" || t === "hero" ? t : "dark";
    }
  });
  return tone;
}

const email = leaders.find((l) => l.email)?.email;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [under, setUnder] = useState<Tone>("dark");
  const lastY = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 4) {
        // Keep it visible near the top of the page.
        setHidden(delta > 0 && y > 80);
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

  // While the menu is open the page behind it can't scroll, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  // A link in the menu: let scrolling run again first, so the jump to the section works.
  const closeMenu = () => {
    lenis?.start();
    setOpen(false);
  };

  const clear = under === "hero";
  const green = under === "light";
  const bar = clear
    ? "border-transparent bg-transparent text-white"
    : green
      ? "border-white/10 bg-forest text-white"
      : "border-line bg-white text-forest";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${bar}`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-6 md:px-16 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-32">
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
                green || clear ? "bg-white text-forest" : "bg-forest text-white"
              }`}
            >
              Contact us
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-1 flex h-10 w-10 flex-col items-end justify-center gap-[5px] p-1 lg:hidden"
            >
              <span className="sr-only">Open menu</span>
              <span className="h-[2px] w-6 bg-current" />
              <span className="h-[2px] w-6 bg-current" />
              <span className="h-[2px] w-6 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu for phones and tablets. It lives outside the header: the header's
          slide transform would otherwise trap this fixed layer inside the 64px bar. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-60 flex flex-col bg-white text-forest transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-6 md:px-16">
          <Link href="#top" onClick={closeMenu} aria-label={`${site.shortName} home`} className="flex items-center gap-3">
            <Image src={site.logo} alt="" width={36} height={36} />
            <span className="font-display text-sm font-semibold">{site.shortName}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="-mr-2 grid h-10 w-10 place-items-center transition-colors hover:text-leaf"
          >
            <span className="sr-only">Close menu</span>
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-6 md:px-16">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                className={`transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block py-2.5 font-display text-heading transition-colors hover:text-leaf"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 space-y-1 border-t border-line px-6 py-8 text-body text-ink md:px-16">
          {email && (
            <a href={`mailto:${email}`} className="block transition-colors hover:text-leaf">
              {email}
            </a>
          )}
          <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="block transition-colors hover:text-leaf">
            {office.phone}
          </a>
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-6 inline-flex bg-forest px-6 py-3.5 text-label text-white transition-colors hover:bg-leaf"
          >
            Contact us
          </a>
        </div>
      </div>
    </>
  );
}
