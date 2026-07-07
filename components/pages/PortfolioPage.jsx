"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LangProvider";
import RevealEl from "../RevealEl";
import { projects } from "@/lib/data";

const VISIBLE_STEP = 6;

function ProjectCard({ project, dict, delay = 0 }) {
  const [loaded, setLoaded] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [pressed, setPressed] = useState(false);

  function handleClick(e) {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const clickX = e.clientX || rect.left + rect.width / 2;
    const clickY = e.clientY || rect.top + rect.height / 2;
    const id = Date.now();

    setRipples((prev) => [
      ...prev,
      { id, x: clickX - rect.left - size / 2, y: clickY - rect.top - size / 2, size },
    ]);
    setPressed(true);

    setTimeout(() => setPressed(false), 180);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
    setTimeout(() => window.open(project.url, "_blank", "noopener"), 220);
  }

  return (
    <RevealEl
      as="a"
      href={project.url}
      target="_blank"
      rel="noopener"
      onClick={handleClick}
      delay={delay}
      className={`group relative block overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-[7px] hover:border-primary hover:shadow-[0_30px_60px_-24px_rgba(139,92,246,0.4)] ${
        pressed ? "scale-[0.97]" : "scale-100"
      }`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute z-10 rounded-full bg-primary/25"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation: "ripple-expand 650ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        />
      ))}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        <Image
          src={project.img}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={`object-cover transition-all duration-500 group-hover:scale-[1.06] ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 to-transparent to-55% p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 font-mono text-[11.5px] text-white">{dict.portfolio.view}</span>
        </div>
      </div>
      <div className="p-[15px_17px_19px]">
        <div className="font-mono text-[10px] uppercase tracking-wide text-accent">{dict.portfolio.tags[project.tag]}</div>
        <div className="mt-1.5 text-[14.5px] font-bold">{project.title}</div>
      </div>
    </RevealEl>
  );
}

function FilterTabs({ filter, onChange, filters }) {
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  function measure() {
    const btn = btnRefs.current[filter];
    if (btn) setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
  }

  useEffect(() => {
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative mb-[30px] flex flex-wrap gap-[9px]">
      <span
        className="absolute top-0 z-0 h-full rounded-[9px] bg-primary transition-all duration-300 ease-out"
        style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
      />
      {["all", "internship", "exercise"].map((key) => (
        <button
          key={key}
          ref={(el) => (btnRefs.current[key] = el)}
          onClick={() => onChange(key)}
          className={`relative z-[1] rounded-[9px] border px-[18px] py-[9px] font-display text-[13px] font-bold transition-colors duration-300 active:scale-95 ${
            filter === key ? "border-transparent text-white" : "border-border bg-surface text-ink-dim"
          }`}
        >
          {filters[key]}
        </button>
      ))}
    </div>
  );
}

export default function PortfolioPage() {
  const { dict } = useLang();
  const p = dict.portfolio;
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(VISIBLE_STEP);

  const filtered = useMemo(
    () => projects.filter((proj) => filter === "all" || proj.tag === filter),
    [filter]
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  function handleFilter(key) {
    setFilter(key);
    setVisibleCount(VISIBLE_STEP);
  }

  return (
    <article className="relative">
      <span
        className="pointer-events-none absolute bottom-0 right-[-100px] h-[320px] w-[320px] rounded-full opacity-20 blur-[85px]"
        style={{ background: "var(--primary)" }}
      />
      <RevealEl as="span" className="mb-2.5 block font-mono text-xs text-accent">
        {p.eyebrow}
      </RevealEl>
      <RevealEl as="h2" className="mb-2 text-[clamp(24px,3vw,32px)] font-extrabold text-ink">
        {p.title}
      </RevealEl>
      <RevealEl as="p" className="mb-9 max-w-[640px] text-[15.5px] text-ink-dim">
        {p.intro}
      </RevealEl>

      <RevealEl as="div">
        <FilterTabs filter={filter} onChange={handleFilter} filters={p.filters} />
      </RevealEl>

      <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-[600px]:grid-cols-1">
        {visible.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            dict={dict}
            delay={(i % VISIBLE_STEP) * 60}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-[34px] flex justify-center">
          <button
            onClick={() => setVisibleCount((v) => v + VISIBLE_STEP)}
            className="rounded-[10px] border border-border bg-surface px-6 py-[11px] font-display text-[13.5px] font-bold text-ink transition-all hover:-translate-y-[3px] hover:border-primary hover:bg-surface-2"
          >
            {p.showMore}
          </button>
        </div>
      )}
    </article>
  );
}
