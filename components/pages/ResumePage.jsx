"use client";

import { useLang } from "@/lib/LangProvider";
import RevealEl from "../RevealEl";
import Timeline from "../Timeline";

export default function ResumePage() {
  const { dict } = useLang();
  const r = dict.resume;

  return (
    <article className="relative">
      <span
        className="pointer-events-none absolute left-[-100px] top-[10%] h-[300px] w-[300px] rounded-full opacity-20 blur-[85px]"
        style={{ background: "var(--accent)" }}
      />
      <RevealEl as="span" className="mb-2.5 block font-mono text-xs text-accent">
        {r.eyebrow}
      </RevealEl>
      <RevealEl as="h2" className="mb-2 text-[clamp(24px,3vw,32px)] font-extrabold text-ink">
        {r.title}
      </RevealEl>
      <RevealEl as="p" className="mb-9 max-w-[640px] text-[15.5px] text-ink-dim">
        {r.intro}
      </RevealEl>

      <Timeline />
    </article>
  );
}
