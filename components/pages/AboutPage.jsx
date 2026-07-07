"use client";

import Image from "next/image";
import { useLang } from "@/lib/LangProvider";
import RevealEl from "../RevealEl";
import TypedRoles from "../TypedRoles";
import StatCounter from "../StatCounter";
import { tools } from "@/lib/data";
import { NextjsIcon, NodejsIcon, LaravelIcon } from "../Icons";

function ToolChip({ tool }) {
  return (
    <div className="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-border bg-surface py-[9px] pl-2.5 pr-[15px] text-[13px] font-semibold text-ink-dim transition-all hover:-translate-y-[3px] hover:border-primary hover:text-ink">
      {tool.icon === "nextjs" && <NextjsIcon className="h-[18px] w-[18px] text-ink" />}
      {tool.icon === "nodejs" && <NodejsIcon className="h-[18px] w-[18px]" />}
      {tool.icon === "laravel" && <LaravelIcon className="h-[18px] w-[18px]" />}
      {tool.img && <Image src={tool.img} alt="" width={18} height={18} className="rounded object-contain" />}
      {tool.name}
    </div>
  );
}

export default function AboutPage() {
  const { dict } = useLang();
  const a = dict.about;
  const doubledTools = [...tools, ...tools];

  return (
    <article className="relative">
      <span
        className="pointer-events-none absolute -right-[100px] top-0 h-[340px] w-[340px] rounded-full opacity-20 blur-[85px]"
        style={{ background: "var(--primary)" }}
      />

      <RevealEl as="span" className="mb-2.5 block font-mono text-xs text-accent">
        {a.eyebrow}
      </RevealEl>
      <RevealEl
        as="h2"
        className="mb-2 text-[clamp(24px,3vw,32px)] font-extrabold text-ink [&_.grad-text]:bg-gradient-to-r [&_.grad-text]:from-primary [&_.grad-text]:to-accent [&_.grad-text]:bg-clip-text [&_.grad-text]:text-transparent"
        dangerouslySetInnerHTML={{ __html: a.titleHtml }}
      />
      <RevealEl
        as="p"
        className="mb-9 max-w-[640px] text-[15.5px] text-ink-dim [&_strong]:font-bold [&_strong]:text-ink"
        dangerouslySetInnerHTML={{ __html: a.introHtml }}
      />

      <RevealEl as="div" className="mb-9 -mt-4 flex flex-wrap items-center gap-2 font-mono text-[13.5px] text-ink-dim">
        <span className="font-semibold text-ink-faint">{a.focus}</span>
        <TypedRoles />
      </RevealEl>

      <RevealEl
        as="h3"
        className="mb-[18px] flex items-center gap-2.5 text-[17px] font-extrabold before:block before:h-0.5 before:w-5 before:bg-primary"
      >
        {a.doingHeading}
      </RevealEl>
      <div className="mb-11 grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[18px]">
        {a.services.map((s, i) => (
          <RevealEl
            key={s.title}
            delay={i * 60}
            className="rounded-card border border-border bg-surface p-6 shadow-card transition-all hover:-translate-y-1.5 hover:border-primary"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-primary">
              <ServiceIcon index={i} />
            </div>
            <div className="mb-2 text-[15px] font-bold">{s.title}</div>
            <div className="text-[13.5px] text-ink-dim">{s.desc}</div>
          </RevealEl>
        ))}
      </div>

      <RevealEl
        as="h3"
        className="mb-[18px] flex items-center gap-2.5 text-[17px] font-extrabold before:block before:h-0.5 before:w-5 before:bg-primary"
      >
        {a.toolsHeading}
      </RevealEl>
      <RevealEl
        as="div"
        className="mb-11 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <div className="flex w-max animate-[tools-scroll_24s_linear_infinite] gap-3 hover:[animation-play-state:paused]">
          {doubledTools.map((tool, i) => (
            <ToolChip key={`${tool.name}-${i}`} tool={tool} />
          ))}
        </div>
      </RevealEl>

      <RevealEl
        as="h3"
        className="mb-[18px] flex items-center gap-2.5 text-[17px] font-extrabold before:block before:h-0.5 before:w-5 before:bg-primary"
      >
        {a.numbersHeading}
      </RevealEl>
      <div className="mb-11 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-[18px]">
        {a.stats.map((s, i) => (
          <RevealEl
            key={s.label}
            delay={i * 60}
            className="rounded-card border border-border bg-surface px-[18px] py-[22px] text-center shadow-card transition-all hover:-translate-y-1.5 hover:border-primary"
          >
            <StatCounter target={s.target} suffix={s.suffix} />
            <div className="mt-1.5 text-xs text-ink-dim">{s.label}</div>
          </RevealEl>
        ))}
      </div>
    </article>
  );
}

function ServiceIcon({ index }) {
  const cls = "h-[21px] w-[21px]";
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 21h8M12 18v3" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
          <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
  }
}
