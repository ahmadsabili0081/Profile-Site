'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/LangProvider';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  {
    key: 'about',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5" />
      </svg>
    ),
  },
  {
    key: 'resume',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5A1.5 1.5 0 0 1 7 3.5Z" />
        <path d="M14 3.5V8h4" />
        <path d="M9 12.5h6M9 15.5h6M9 9.5h2.5" />
      </svg>
    ),
  },
  {
    key: 'portfolio',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.5" />
        <rect x="13" y="13" width="7.5" height="7.5" rx="1.5" />
      </svg>
    ),
  },
  {
    key: 'contact',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.2" />
        <path d="M3 6.5 12 13l9-6.5" />
      </svg>
    ),
  },
];

export default function Navbar({ activePage, onChange }) {
  const { dict } = useLang();
  const scrollRef = useRef(null);
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  function measure() {
    const btn = btnRefs.current[activePage];
    if (btn) setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
  }

  useEffect(() => {
    measure();
  }, [activePage]);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    return () => window.removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      id="navbar"
      className="sticky top-0 z-30 flex items-center border-b border-border bg-bg-alt px-10 max-[980px]:fixed max-[980px]:bottom-4 max-[980px]:left-4 max-[980px]:right-4 max-[980px]:top-auto max-[980px]:z-50 max-[980px]:rounded-[20px] max-[980px]:border max-[980px]:border-border max-[980px]:bg-surface max-[980px]:px-1.5 max-[980px]:py-2 max-[980px]:shadow-card"
    >
      <div
        ref={scrollRef}
        className="relative flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] max-[980px]:justify-around max-[980px]:overflow-x-visible"
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            ref={(el) => (btnRefs.current[item.key] = el)}
            onClick={() => onChange(item.key)}
            className={`relative z-[2] flex flex-shrink-0 items-center justify-center gap-2 py-5 px-[22px] font-display text-[14.5px] font-bold transition-all active:scale-90 max-[980px]:flex-1 max-[980px]:flex-col max-[980px]:gap-1 max-[980px]:px-1 max-[980px]:py-2 max-[980px]:text-[10.5px] ${
              activePage === item.key ? 'text-primary' : 'text-ink-faint'
            }`}
          >
            <span className="hidden h-[18px] w-[18px] flex-shrink-0 max-[980px]:block">
              {item.icon}
            </span>
            <span>{dict.common.nav[item.key]}</span>
          </button>
        ))}
        <span
          className="absolute bottom-0 left-0 z-[1] h-[2.5px] rounded-[3px] bg-primary transition-all duration-300 ease-out max-[980px]:hidden"
          style={{
            transform: `translateX(${indicator.left}px)`,
            width: `${indicator.width}px`,
          }}
        />
      </div>
      <ThemeToggle className="ml-3.5 max-[980px]:fixed max-[980px]:bottom-24 max-[980px]:right-5 max-[980px]:z-[60] max-[980px]:h-[38px] max-[980px]:w-[38px]" />
    </nav>
  );
}
