"use client";

import { createContext, useContext, useState } from "react";
import { dictionary } from "./data";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState("id");

  function toggleLang() {
    setLang((l) => (l === "id" ? "en" : "id"));
  }

  const value = { lang, setLang, toggleLang, dict: dictionary[lang] };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
