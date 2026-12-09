"use client";

import { useEffect } from "react";

/**
 * Fades elements marked with `data-reveal` in as they scroll into view.
 * Content stays fully visible without JavaScript; the effect only switches on
 * once this runs, and it also picks up elements added by client navigation.
 */
export function RevealRoot() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible):not([data-observed])").forEach((el) => {
        el.dataset.observed = "";
        const r = el.getBoundingClientRect();
        // Already on screen: show immediately so nothing flashes.
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-visible");
        else io.observe(el);
      });
    };

    scan();
    root.classList.add("js-reveal");
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
