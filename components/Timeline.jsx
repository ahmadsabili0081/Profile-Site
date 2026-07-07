"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangProvider";
import { experience } from "@/lib/data";
import useAnyScroll from "@/hooks/useAnyScroll";

function calcDurationMonths(startStr, endStr, isPresent) {
  const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, mei: 4, may: 4, jun: 5, jul: 6, agu: 7, aug: 7, sep: 8, okt: 9, oct: 9, nov: 10, des: 11, dec: 11 };
  function parse(str) {
    const lower = str.trim().toLowerCase();
    if (isPresent) {
      const today = new Date();
      return { month: today.getMonth(), year: today.getFullYear() };
    }
    const parts = lower.split(/\s+/);
    const yearMatch = lower.match(/\d{4}/);
    return { month: MONTHS[parts[0].slice(0, 3)], year: yearMatch ? parseInt(yearMatch[0], 10) : NaN };
  }
  const s = parse(startStr);
  const e = isPresent ? { month: new Date().getMonth(), year: new Date().getFullYear() } : parse(endStr);
  const months = (e.year - s.year) * 12 + (e.month - s.month);
  return months < 1 ? 1 : months;
}

function formatDuration(totalMonths, dict) {
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;
  const parts = [];
  if (y > 0) parts.push(`${y} ${dict.duration.year}`);
  if (m > 0) parts.push(`${m} ${dict.duration.month}`);
  if (!parts.length) parts.push(dict.duration.minOneMonth);
  return parts.join(" ");
}

function TimelineItem({ item, index, dict, lang }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;
  const isPresent = /saat|present|now|current/i.test(item.dateEnd);
  const months = calcDurationMonths(item.dateStart, item.dateEnd, isPresent);
  const duration = formatDuration(months, dict);

  const dateStart = lang === "id" ? item.dateStart : item.dateStartEn || item.dateStart;
  const dateEnd = lang === "id" ? item.dateEnd : item.dateEndEn || item.dateEnd;
  const badge = lang === "id" ? item.badge : item.badgeEn;
  const title = lang === "id" ? item.title : item.titleEn || item.title;
  const list = lang === "id" ? item.list : item.listEn;

  function handleMouseMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: py * -7, ry: px * 7, y: -4 });
  }
  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, y: 0 });
  }

  return (
    <div ref={ref} className="relative mb-[34px] last:mb-0" style={{ perspective: "900px" }}>
      <div
        className="absolute -left-[30px] top-1 h-[11px] w-[11px] rounded-full border-2 border-primary bg-bg-alt transition-all duration-500"
        style={{
          transitionTimingFunction: "cubic-bezier(.34,1.56,.64,1)",
          transform: revealed ? "scale(1)" : "scale(0)",
          opacity: revealed ? 1 : 0,
        }}
      />
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="rounded-card border border-border bg-surface p-[22px_24px] shadow-card transition-colors duration-300 hover:border-primary hover:shadow-[0_26px_60px_-26px_rgba(139,92,246,0.4)]"
        style={{
          transformStyle: "preserve-3d",
          transition: revealed
            ? "transform .5s ease-out, border-color .3s ease, box-shadow .3s ease"
            : "opacity .75s ease-out, transform .75s ease-out, filter .75s ease-out",
          opacity: revealed ? 1 : 0,
          filter: revealed ? "blur(0px)" : "blur(5px)",
          transform: revealed
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.y}px) scale(1)`
            : `translate(${isEven ? "-46px" : "46px"}, 16px) scale(.94)`,
        }}
      >
        <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[11.5px] text-ink-faint">
            {dateStart} – {dateEnd}
          </span>
          <span className="rounded-2xl border border-border px-2.5 py-[3px] font-mono text-[10.5px] text-primary">{badge}</span>
          <span className="inline-flex items-center gap-1.5 rounded-2xl border border-border px-2.5 py-[3px] font-mono text-[10.5px] text-accent before:block before:h-[5px] before:w-[5px] before:rounded-full before:bg-accent">
            {duration}
          </span>
        </div>
        <div className="mb-1 text-[13px] font-semibold text-ink-dim">{item.org}</div>
        <div className="mb-3 text-[17.5px] font-bold">{title}</div>
        <ul className="flex flex-col gap-[7px]">
          {list.map((li, i) => (
            <li key={i} className="relative pl-[18px] text-[13.5px] text-ink-dim before:absolute before:left-0 before:font-bold before:text-accent before:content-['›']">
              {li}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Timeline() {
  const { lang, dict } = useLang();
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useAnyScroll(() => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.parentElement.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.75;
    const end = vh * 0.35;
    const total = r.top - end + r.height - (start - end);
    // progress: 0 when top hits 75%vh, 1 when bottom hits 65%vh
    const raw = (start - r.top) / (start - end + r.height);
    setProgress(Math.min(1, Math.max(0, raw)));
  });

  return (
    <div className="relative mb-[46px] pl-[30px]">
      <div className="absolute left-[5px] top-1.5 bottom-1.5 w-0.5 overflow-hidden rounded bg-border">
        <div ref={trackRef} className="absolute left-0 top-0 w-full bg-primary" style={{ height: `${progress * 100}%` }} />
      </div>
      {experience.map((item, i) => (
        <TimelineItem key={item.org + item.dateStart} item={item} index={i} dict={dict} lang={lang} />
      ))}
    </div>
  );
}
