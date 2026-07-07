'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLang } from '@/lib/LangProvider';
import LangToggle from './LangToggle';
import { profile } from '@/lib/data';
import {
  EmailIcon,
  LocationIcon,
  InstagramIcon,
  GithubIcon,
  LinkedinIcon,
} from './Icons';

function ContactRow({ icon, label, value }) {
  return (
    <div className="group flex items-start gap-3 rounded-xl px-2.5 py-2 -mx-2.5 transition-all hover:translate-x-1 hover:bg-surface-2">
      <div className="flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-[10px] bg-surface-2 text-primary transition-all group-hover:-rotate-[8deg] group-hover:bg-primary group-hover:text-white">
        {icon}
      </div>
      <div>
        <div className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">
          {label}
        </div>
        <div className="mt-0.5 break-words text-[13px] text-ink-dim">
          {value}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { dict } = useLang();
  const [contactsOpen, setContactsOpen] = useState(false);

  return (
    <aside className="relative flex w-[300px] flex-shrink-0 flex-col gap-[22px] overflow-y-auto border-r border-border bg-surface p-[34px_26px] max-[980px]:sticky max-[980px]:top-0 max-[980px]:h-auto max-[980px]:w-full max-[980px]:flex-row max-[980px]:flex-wrap max-[980px]:items-center max-[980px]:gap-3.5 max-[980px]:overflow-hidden max-[980px]:p-[40px_20px] lg:sticky lg:top-0 lg:h-screen [scrollbar-width:none]">
      <span
        className="pointer-events-none absolute -left-[60px] -top-10 h-[220px] w-[220px] rounded-full opacity-35 blur-[70px]"
        style={{ background: 'var(--primary)' }}
      />
      <span
        className="pointer-events-none absolute -right-[70px] -bottom-[30px] h-[220px] w-[220px] rounded-full opacity-35 blur-[70px]"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative z-[1] flex flex-col items-center gap-0 max-[980px]:flex-1 max-[980px]:flex-row max-[980px]:items-center max-[980px]:gap-3.5">
        <div className="relative mx-auto h-[118px] w-[118px] max-[980px]:mx-0 max-[980px]:h-16 max-[980px]:w-16">
          <div className="absolute -inset-[5px] rounded-[26%] bg-primary" />
          <Image
            src="/images/profile.png"
            alt={profile.name}
            width={118}
            height={118}
            className="relative z-[1] h-full w-full rounded-[22%] border-4 border-surface object-cover"
          />
        </div>
        <div className="relative z-[1] min-w-0">
          <h1 className="mt-1 text-center text-[19px] font-extrabold text-ink max-[980px]:mt-0 max-[980px]:overflow-hidden max-[980px]:text-ellipsis max-[980px]:whitespace-nowrap max-[980px]:text-left max-[980px]:text-base">
            {profile.name}
          </h1>
          <span className="mx-auto mt-2 block w-fit rounded-[20px] bg-surface-2 px-3.5 py-[5px] text-center font-mono text-[11.5px] font-semibold text-accent max-[980px]:mx-0 max-[980px]:mt-1.5 max-[980px]:text-left">
            {dict.common.title}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 max-[980px]:order-2 max-[980px]:mt-[-6px] max-[980px]:w-full max-[980px]:flex-none max-[980px]:justify-end">
        <div className="hidden w-fit items-center gap-2 rounded-[20px] border border-border bg-surface-2 px-3 py-[7px] font-mono text-[11px] text-success max-[980px]:!hidden lg:flex">
          <span className="relative h-1.5 w-1.5 flex-shrink-0 rounded-full bg-success">
            <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-60" />
          </span>
          {dict.common.available}
        </div>
        <LangToggle />
      </div>

      <hr className="my-0.5 h-px border-none bg-border max-[980px]:hidden" />

      <button
        onClick={() => setContactsOpen((o) => !o)}
        className="hidden w-full items-center justify-between border-t border-border px-0 py-1 pt-3.5 font-display text-sm font-bold text-ink max-[980px]:order-3 max-[980px]:mt-2.5 max-[980px]:flex max-[980px]:w-full max-[980px]:flex-none"
      >
        <span>{dict.common.contactInfo}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`h-4 w-4 transition-transform duration-300 ${contactsOpen ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        className={`flex flex-col gap-1.5 max-[980px]:order-4 max-[980px]:flex-none max-[980px]:basis-full max-[980px]:gap-3.5 max-[980px]:overflow-hidden max-[980px]:transition-[max-height] max-[980px]:duration-400 ${
          contactsOpen
            ? 'max-[980px]:max-h-[600px] max-[980px]:pt-3.5'
            : 'max-[980px]:max-h-0'
        }`}
      >
        <ContactRow
          icon={<EmailIcon className="h-4 w-4" />}
          label="Email"
          value={profile.email}
        />
        <ContactRow
          icon={<LocationIcon className="h-4 w-4" />}
          label={dict.common.location}
          value={profile.location}
        />
        <ContactRow
          icon={<InstagramIcon className="h-4 w-4" />}
          label="Instagram"
          value={profile.instagramHandle}
        />
        <ContactRow
          icon={<GithubIcon className="h-4 w-4" />}
          label="GitHub"
          value={profile.githubHandle}
        />
      </div>

      <div className="mt-0.5 flex justify-center gap-2.5 max-[980px]:hidden">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener"
          aria-label="GitHub"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-surface-2 text-ink-dim transition-all hover:-translate-y-[3px] hover:border-transparent hover:bg-primary hover:text-white"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-surface-2 text-ink-dim transition-all hover:-translate-y-[3px] hover:border-transparent hover:bg-primary hover:text-white"
        >
          <EmailIcon className="h-4 w-4" />
        </a>
        <a
          href={profile.instagramUrl}
          target="_blank"
          rel="noopener"
          aria-label="Instagram"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-surface-2 text-ink-dim transition-all hover:-translate-y-[3px] hover:border-transparent hover:bg-primary hover:text-white"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener"
          aria-label="LinkedIn"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-surface-2 text-ink-dim transition-all hover:-translate-y-[3px] hover:border-transparent hover:bg-primary hover:text-white"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
      </div>

      <a
        href={profile.cvPath}
        download="AhmadSabili_CV.pdf"
        className="block rounded-[11px] bg-primary p-3 text-center font-display text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-2 max-[980px]:hidden"
      >
        {dict.common.downloadCv}
      </a>
    </aside>
  );
}
