"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const MIN_MS = 450;
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      const elapsed = Date.now() - start;
      const wait = Math.max(0, MIN_MS - elapsed);
      setTimeout(() => {
        setHidden(true);
        setTimeout(() => setRemoved(true), 450);
      }, wait);
    });
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[500] flex items-center justify-center bg-bg transition-[opacity,visibility] duration-400 ${
        hidden ? "invisible opacity-0" : "visible opacity-100"
      }`}
    >
      <div className="h-[46px] w-[46px] animate-spin rounded-full border-[3px] border-border border-t-primary" />
    </div>
  );
}
