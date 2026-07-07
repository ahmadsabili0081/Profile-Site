"use client";

import { useRef, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import ChatWidget from "./ChatWidget";
import AboutPage from "./pages/AboutPage";
import ResumePage from "./pages/ResumePage";
import PortfolioPage from "./pages/PortfolioPage";
import ContactPage from "./pages/ContactPage";

const PAGES = {
  about: AboutPage,
  resume: ResumePage,
  portfolio: PortfolioPage,
  contact: ContactPage,
};

// Order used to figure out which way to nudge the transition (left/right).
const TAB_ORDER = ["about", "resume", "portfolio", "contact"];
const TRANSITION_MS = 380;

export default function PageShell() {
  const [activePage, setActivePage] = useState("about");
  const [fading, setFading] = useState(false);
  const [direction, setDirection] = useState(1);
  const mainRef = useRef(null);

  function switchPage(name) {
    if (name === activePage || fading) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function scrollToTop() {
      const mobileMQ = window.matchMedia("(max-width:980px)");
      if (mobileMQ.matches) {
        window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else if (mainRef.current) {
        mainRef.current.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }

    if (reduceMotion) {
      scrollToTop();
      setActivePage(name);
      return;
    }

    const oldIndex = TAB_ORDER.indexOf(activePage);
    const newIndex = TAB_ORDER.indexOf(name);
    setDirection(newIndex >= oldIndex ? 1 : -1);

    setFading(true);
    scrollToTop();
    setTimeout(() => {
      setActivePage(name);
      setFading(false);
    }, TRANSITION_MS);
  }

  const ActiveComponent = PAGES[activePage];

  return (
    <div className="flex min-h-screen max-[980px]:flex-col">
      <Sidebar />

      <div
        ref={mainRef}
        id="mainContent"
        className="relative h-screen flex-1 overflow-y-auto overflow-x-hidden scroll-smooth [scrollbar-width:none] max-[980px]:h-auto max-[980px]:overflow-visible"
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <span className="absolute -top-[60px] left-[8%] h-[360px] w-[360px] rounded-full bg-primary opacity-[.16] blur-[90px] [animation:driftA_22s_ease-in-out_infinite]" />
          <span className="absolute right-[6%] top-[55%] h-[300px] w-[300px] rounded-full bg-accent opacity-[.16] blur-[90px] [animation:driftB_26s_ease-in-out_infinite]" />
          <span className="absolute left-[55%] top-[30%] h-[260px] w-[260px] rounded-full bg-success opacity-[.16] blur-[90px] [animation:driftC_30s_ease-in-out_infinite]" />
        </div>

        <Navbar activePage={activePage} onChange={switchPage} />

        <div
          className="relative z-[1] p-[44px_40px_80px] max-[980px]:p-[30px_20px_110px]"
          style={{
            opacity: fading ? 0 : 1,
            filter: fading ? "blur(4px)" : "blur(0px)",
            transform: fading
              ? `translate3d(${direction * 10}px, 6px, 0)`
              : "translate3d(0, 0, 0)",
            transition: `opacity ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            willChange: "opacity, filter, transform",
          }}
        >
          <ActiveComponent />
        </div>

        <ChatWidget />
      </div>
    </div>
  );
}
