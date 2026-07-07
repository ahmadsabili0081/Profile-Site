"use client";

import { useEffect } from "react";

/**
 * Runs `onScroll` whenever the window OR any scrollable ancestor/descendant
 * scrolls. Scroll events don't bubble by default, but registering the
 * listener on `window` with `capture: true` still catches them, which is
 * what lets this work whether the document itself scrolls (mobile) or an
 * inner `overflow-y:auto` panel scrolls (desktop sidebar layout).
 */
export default function useAnyScroll(onScroll, deps = []) {
  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
