"use client";

import { useScrolledPast } from "@/hooks/use-scrolled-past";
import styles from "./back-to-top.module.css";

const showAfter = (viewportHeight: number) => viewportHeight * 0.8;

export function BackToTop() {
  const visible = useScrolledPast(showAfter);

  return (
    <a
      href="#top"
      className={styles.button}
      data-visible={visible || undefined}
      inert={!visible}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <path d="M8 13V3M4 7l4-4 4 4" />
      </svg>
    </a>
  );
}
