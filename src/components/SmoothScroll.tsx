"use client";

import { ReactLenis } from "lenis/react";

// Weighted, eased scrolling for the whole page, with the same settings as the reference site:
// lerp 0.08 gives the glide, wheelMultiplier 0.9 adds a little weight to each wheel step,
// and in-page links (#about, #contact ...) scroll smoothly too.
// Lenis turns itself off for visitors who prefer reduced motion.
export default function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.08, wheelMultiplier: 0.9, anchors: true, stopInertiaOnNavigate: true }}
    />
  );
}
