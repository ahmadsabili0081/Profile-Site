"use client";

import { useState } from "react";
import { useLang } from "@/lib/LangProvider";
import RevealEl from "../RevealEl";
import { profile } from "@/lib/data";
import { EmailIcon, InstagramIcon, LocationIcon, GithubIcon } from "../Icons";

export default function ContactPage() {
  const { dict } = useLang();
  const c = dict.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <article className="relative">
      <span
        className="pointer-events-none absolute left-[-100px] top-0 h-[300px] w-[300px] rounded-full opacity-20 blur-[85px]"
        style={{ background: "var(--accent)" }}
      />
      <RevealEl as="span" className="mb-2.5 block font-mono text-xs text-accent">
        {c.eyebrow}
      </RevealEl>
      <RevealEl as="h2" className="mb-2 text-[clamp(24px,3vw,32px)] font-extrabold text-ink">
        {c.title}
      </RevealEl>
      <RevealEl as="p" className="mb-9 max-w-[640px] text-[15.5px] text-ink-dim">
        {c.intro}
      </RevealEl>

      <div className="grid grid-cols-[0.8fr_1.2fr] gap-[30px] max-[980px]:grid-cols-1">
        <RevealEl className="relative flex flex-col gap-1.5 overflow-hidden rounded-card border border-border bg-surface p-[26px_26px_26px_30px] shadow-card transition-all hover:-translate-y-1.5 hover:border-primary before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-primary">
          <InfoRow icon={<EmailIcon className="h-4 w-4" />} label="Email" value={profile.email} />
          <InfoRow icon={<InstagramIcon className="h-4 w-4" />} label="Instagram" value={profile.instagramHandle} />
          <InfoRow icon={<LocationIcon className="h-4 w-4" />} label={dict.common.location} value={profile.location} />
          <InfoRow icon={<GithubIcon className="h-4 w-4" />} label="GitHub" value={profile.githubHandle} />
        </RevealEl>

        <RevealEl className="rounded-card border border-border bg-surface p-[26px] shadow-card transition-colors hover:border-primary">
          <form onSubmit={handleSubmit}>
            <Field label={c.form.name}>
              <input
                type="text"
                required
                placeholder={c.form.namePh}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field label={c.form.email}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>
            <Field label={c.form.message}>
              <textarea
                required
                placeholder={c.form.messagePh}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </Field>
            <button
              type="submit"
              className="block w-full rounded-[11px] bg-primary p-3 text-center font-display text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-2"
            >
              {c.form.submit}
            </button>
          </form>
        </RevealEl>
      </div>
    </article>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="group -mx-3.5 flex items-start gap-3 rounded-2xl px-3.5 py-3 transition-all hover:bg-surface-2">
      <div className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-[10px] bg-surface-2 text-primary transition-all group-hover:scale-105 group-hover:-rotate-[8deg] group-hover:shadow-[0_8px_20px_-6px_rgba(139,92,246,0.55)]">
        {icon}
      </div>
      <div>
        <div className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">{label}</div>
        <div className="mt-0.5 break-words text-[13px] text-ink-dim">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-[18px]">
      <label className="mb-2 block text-[12.5px] font-semibold text-ink-dim">{label}</label>
      <div className="[&>input]:w-full [&>input]:rounded-[10px] [&>input]:border [&>input]:border-border [&>input]:bg-bg [&>input]:p-[13px_15px] [&>input]:text-sm [&>input]:text-ink [&>input]:transition-all [&>input:focus]:border-primary [&>input:focus]:outline-none [&>input:focus]:shadow-[0_0_0_3px_rgba(139,92,246,0.15)] [&>textarea]:min-h-[120px] [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:rounded-[10px] [&>textarea]:border [&>textarea]:border-border [&>textarea]:bg-bg [&>textarea]:p-[13px_15px] [&>textarea]:text-sm [&>textarea]:text-ink [&>textarea]:transition-all [&>textarea:focus]:border-primary [&>textarea:focus]:outline-none [&>textarea:focus]:shadow-[0_0_0_3px_rgba(139,92,246,0.15)]">
        {children}
      </div>
    </div>
  );
}
