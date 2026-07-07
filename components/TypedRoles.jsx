"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/LangProvider";
import { typedStrings } from "@/lib/data";

const TYPE_SPEED = 42;
const BACK_SPEED = 24;
const BACK_DELAY = 1400;
const START_DELAY = 300;

export default function TypedRoles() {
  const { lang } = useLang();
  const [text, setText] = useState("");

  useEffect(() => {
    const strings = typedStrings[lang];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setText(strings[0]);
      return;
    }

    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;
    let cancelled = false;

    function tick() {
      if (cancelled) return;
      const current = strings[stringIndex];

      if (!deleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, BACK_DELAY);
          return;
        }
        timeoutId = setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          stringIndex = (stringIndex + 1) % strings.length;
        }
        timeoutId = setTimeout(tick, BACK_SPEED);
      }
    }

    timeoutId = setTimeout(tick, START_DELAY);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [lang]);

  return (
    <span className="font-bold text-primary">
      {text}
      <span className="ml-0.5 font-normal text-accent [animation:typedBlink_1s_step-end_infinite]">|</span>
    </span>
  );
}
