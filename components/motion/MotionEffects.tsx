"use client";

import { animate, inView } from "motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isMotionDisabled } from "@/lib/motion-flags";

const CARD_SELECTOR = "main article, main [data-motion-card]";
const CARD_INNER_SELECTOR = "article, [data-motion-card]";
const SECTION_SELECTOR = "main section";

/**
 * Animasi masuk untuk kartu/section + hover lift kartu.
 * Berjalan di semua halaman lewat root layout masing-masing.
 */
export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (isMotionDisabled(pathname)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hoverAllowed = window.matchMedia("(hover: hover)").matches;
    const cleanups: Array<() => void> = [];
    const animated = new Set<HTMLElement>();

    const reveal = (el: HTMLElement, index: number) => {
      if (animated.has(el)) return;
      animated.add(el);

      el.style.opacity = "0";

      let stopInView = () => {};
      stopInView = inView(
        el,
        () => {
          const controls = animate(
            el,
            { opacity: [0, 1], y: [26, 0] },
            {
              duration: 0.6,
              delay: Math.min((index % 6) * 0.06, 0.3),
              ease: [0.22, 1, 0.36, 1],
            },
          );
          Promise.resolve(controls).then(() => {
            el.dataset.motionShown = "true";
          });
          cleanups.push(() => controls.stop());
          stopInView();
        },
        { amount: 0.15 },
      );
      cleanups.push(stopInView);
    };

    // Kartu (article / data-motion-card) — hanya elemen terluar.
    const cards = Array.from(document.querySelectorAll<HTMLElement>(CARD_SELECTOR)).filter(
      (el) => !el.parentElement?.closest(CARD_SELECTOR),
    );

    cards.forEach((card, index) => {
      reveal(card, index);

      if (!hoverAllowed) return;
      if (card.hasAttribute("data-motion-no-hover")) return;
      if (card.getBoundingClientRect().height > 520) return;

      let hover: { stop: () => void } | null = null;
      const enter = () => {
        if (card.dataset.motionShown !== "true") return;
        hover?.stop();
        hover = animate(card, { y: -6, scale: 1.012 }, { duration: 0.25, ease: "easeOut" });
      };
      const leave = () => {
        hover?.stop();
        hover = animate(card, { y: 0, scale: 1 }, { duration: 0.3, ease: "easeOut" });
      };

      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
        hover?.stop();
      });
    });

    // Section yang tidak berisi kartu (mis. hero non-GSAP, panel form).
    // Di halaman beranda, animasi section ditangani GSAP agar tidak tumpang tindih.
    const gsapPage = Boolean(document.querySelector("[data-gsap-hero]"));
    const sections = gsapPage
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR)).filter(
          (section) =>
            !section.querySelector(CARD_INNER_SELECTOR) &&
            !section.closest("[data-motion-skip]") &&
            !section.hasAttribute("data-motion-skip") &&
            !section.closest(CARD_INNER_SELECTOR) &&
            !section.parentElement?.closest(SECTION_SELECTOR),
        );

    sections.forEach((section, index) => reveal(section, index));

    return () => {
      cleanups.forEach((fn) => fn());
      animated.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        delete el.dataset.motionShown;
      });
    };
  }, [pathname]);

  return null;
}
