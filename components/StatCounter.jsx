"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCounter({ target, suffix = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(el);
          if (reduceMotion) {
            setValue(target);
            return;
          }
          const duration = 1300;
          const start = performance.now();
          function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            // power1.out-ish easing
            const eased = 1 - Math.pow(1 - progress, 1.8);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-3xl font-extrabold text-primary">
      {value}
      {suffix}
    </div>
  );
}
