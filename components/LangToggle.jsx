"use client";

import { useLang } from "@/lib/LangProvider";

export default function LangToggle() {
  const { lang, toggleLang } = useLang();

  return (
    <button
      onClick={toggleLang}
      aria-label="Ganti bahasa / Switch language"
      title="ID / EN"
      className="relative flex h-[26px] w-16 flex-shrink-0 items-center rounded-full border border-border bg-surface-2 p-0.5 transition-colors hover:border-primary"
    >
      <span
        className={`relative z-10 flex-1 text-center font-mono text-[9.5px] font-bold tracking-wide transition-colors ${
          lang === "id" ? "text-white" : "text-ink-faint"
        }`}
      >
        ID
      </span>
      <span
        className={`relative z-10 flex-1 text-center font-mono text-[9.5px] font-bold tracking-wide transition-colors ${
          lang === "en" ? "text-white" : "text-ink-faint"
        }`}
      >
        EN
      </span>
      <span
        className={`absolute left-0.5 top-0.5 h-[calc(100%-4px)] w-[calc(50%-2px)] rounded-2xl transition-transform duration-300 ${
          lang === "en" ? "translate-x-full bg-accent" : "translate-x-0 bg-primary"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(.2,.8,.3,1.2)" }}
        aria-hidden="true"
      />
    </button>
  );
}
