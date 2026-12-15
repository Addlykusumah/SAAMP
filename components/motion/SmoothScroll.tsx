"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setLenis } from "@/lib/lenis";
import { isMotionDisabled } from "@/lib/motion-flags";

/** Smooth scroll berbasis Lenis untuk seluruh halaman (kecuali halaman autentikasi). */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (isMotionDisabled(pathname)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    });

    setLenis(lenis);

    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
