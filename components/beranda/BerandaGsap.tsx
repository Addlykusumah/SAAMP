"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { getLenis } from "@/lib/lenis";

/**
 * GSAP + ScrollTrigger untuk halaman beranda:
 * hero masuk bertahap, parallax foto hero, dan reveal judul section.
 */
export default function BerandaGsap() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = getLenis();
    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis?.on("scroll", syncScrollTrigger);

    const ctx = gsap.context(() => {
      const hero = document.querySelector<HTMLElement>("[data-gsap-hero]");

      if (hero) {
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
          .from("[data-hero-badge]", { y: 18, opacity: 0 })
          .from("[data-hero-title]", { y: 26, opacity: 0 }, "-=0.55")
          .from("[data-hero-copy]", { y: 22, opacity: 0 }, "-=0.5")
          .from("[data-hero-actions]", { y: 18, opacity: 0 }, "-=0.5")
          .from("[data-hero-stats] > *", { y: 16, opacity: 0, stagger: 0.08 }, "-=0.45");

        gsap.fromTo(
          "[data-hero-image]",
          { scale: 1.14, yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("main section:not([data-gsap-hero]) h2").forEach((heading) => {
        gsap.from(heading, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
      });
    });

    ScrollTrigger.refresh();

    return () => {
      lenis?.off("scroll", syncScrollTrigger);
      ctx.revert();
    };
  }, []);

  return null;
}
