import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** True once the page has scrolled past `threshold(viewportHeight)` pixels. Always false on the server. */
export function useScrolledPast(threshold: (viewportHeight: number) => number): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold(window.innerHeight),
    () => false,
  );
}
