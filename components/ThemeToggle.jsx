"use client";

import { useTheme } from "@/lib/ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  function handleClick(e) {
    const x = e.clientX;
    const y = e.clientY;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      toggleTheme();
      return;
    }

    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.style.setProperty("--vt-r", `${radius}px`);

    document.startViewTransition(() => {
      toggleTheme();
    });
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Toggle theme"
      className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-card transition-transform active:scale-90 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`absolute h-[19px] w-[19px] text-accent transition-all duration-500 ${
          isDark ? "scale-40 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
        }`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`absolute h-[19px] w-[19px] text-accent transition-all duration-500 ${
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-40 -rotate-90 opacity-0"
        }`}
      >
        <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
