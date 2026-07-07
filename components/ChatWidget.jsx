"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/LangProvider";
import { CHAT_API_URL } from "@/lib/data";

export default function ChatWidget() {
  const { dict } = useLang();
  const c = dict.chat;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([{ role: "bot", text: c.greeting }]);
  const historyRef = useRef([]);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  function toggleOpen() {
    setOpen((o) => {
      const next = !o;
      if (next) setTimeout(() => inputRef.current?.focus(), 250);
      return next;
    });
  }

  async function sendMessage() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    historyRef.current = [...historyRef.current, { role: "user", content: text }];
    setSending(true);
    setMessages((m) => [...m, { role: "bot", text: c.typing, loading: true }]);

    try {
      const res = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historyRef.current.slice(0, -1) }),
      });
      const data = await res.json();
      setMessages((m) => m.filter((msg) => !msg.loading));
      if (data && data.reply) {
        setMessages((m) => [...m, { role: "bot", text: data.reply }]);
        historyRef.current = [...historyRef.current, { role: "assistant", content: data.reply }];
      } else {
        setMessages((m) => [...m, { role: "bot", text: c.error }]);
      }
    } catch (err) {
      setMessages((m) => m.filter((msg) => !msg.loading));
      setMessages((m) => [...m, { role: "bot", text: c.failed }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={`fixed bottom-6 right-6 z-[200] max-[980px]:bottom-[calc(4rem+4.5rem)] max-[980px]:right-4`}>
      <div
        className={`absolute bottom-full right-0 mb-4 w-[340px] max-w-[calc(100vw-48px)] origin-bottom-right overflow-hidden rounded-[18px] border border-border bg-surface shadow-[0_26px_60px_-20px_rgba(0,0,0,0.35)] transition-all duration-200 max-[980px]:fixed max-[980px]:bottom-[9rem] max-[980px]:left-3 max-[980px]:right-3 max-[980px]:w-auto max-[980px]:max-w-none max-[980px]:max-h-[70vh] ${
          open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="bg-gradient-to-r from-primary to-primary-2 p-[16px_18px] text-white">
          <div className="flex items-center gap-2.5">
            <span className="h-[9px] w-[9px] flex-shrink-0 rounded-full bg-success shadow-[0_0_0_3px_rgba(255,255,255,0.25)]" />
            <div>
              <div className="font-display text-[14.5px] font-bold">{c.title}</div>
              <div className="mt-px text-[11.5px] opacity-85">{c.subtitle}</div>
            </div>
          </div>
        </div>
        <div ref={scrollRef} className="flex max-h-80 min-h-[180px] flex-col gap-2.5 overflow-y-auto bg-bg p-[16px_16px_6px]">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] animate-[message-in_320ms_cubic-bezier(0.22,1,0.36,1)_both] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                m.role === "user"
                  ? "self-end rounded-br-[3px] bg-primary text-white"
                  : `self-start rounded-bl-[3px] bg-surface-2 text-ink ${m.loading ? "italic text-ink-faint" : ""}`
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>
        <div className="flex gap-2 border-t border-border bg-bg p-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={c.placeholder}
            className="flex-1 rounded-[10px] border border-border bg-surface px-[13px] py-2.5 text-[13.5px] text-ink focus:border-primary focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)] focus:outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={sending}
            aria-label="Kirim"
            className="w-[38px] flex-shrink-0 rounded-[10px] bg-primary text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            →
          </button>
        </div>
      </div>

      <div className="relative">
        {!open && (
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-primary/50 [animation:chat-pulse_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
        )}
        <button
          onClick={toggleOpen}
          aria-label="Buka chat"
          className="relative flex h-[58px] w-[58px] items-center justify-center rounded-full bg-primary text-white shadow-[0_14px_34px_-10px_rgba(139,92,246,0.55)] transition-all hover:-translate-y-[3px] hover:scale-[1.04] hover:bg-primary-2 active:scale-95 max-[980px]:h-[52px] max-[980px]:w-[52px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`absolute h-6 w-6 transition-all duration-300 ${open ? "scale-50 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100"}`}
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`absolute h-6 w-6 transition-all duration-300 ${open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0"}`}
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
