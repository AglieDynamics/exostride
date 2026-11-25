"use client";

import { useEffect } from "react";

/**
 * Fades `[data-reveal]` elements in the first time they scroll into view.
 * One observer for the whole page keeps the sections as Server Components;
 * the hidden starting state lives in globals.css and only applies when scripting is on.
 */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
