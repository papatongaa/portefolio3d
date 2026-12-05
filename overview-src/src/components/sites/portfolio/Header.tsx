"use client";

import { Mail, Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Content } from "./content";

export function Wordmark({ className, c }: { className?: string; c: Content }) {
  const { profile } = c;
  return (
    <a href="#top" className={cn("flex items-center gap-2.5", className)} aria-label={`${profile.firstName} ${profile.lastName}, ${c.ui.topOfPage}`}>
      <span className="grid h-8 w-11 -skew-x-12 place-items-center bg-pf-green text-[15px] font-bold text-white">
        <span className="skew-x-12">TP</span>
      </span>
      <span className="pf-display text-[20px] text-white sm:text-[22px]">
        {profile.firstName} <span className="text-pf-green-bright">{profile.lastName}</span>
      </span>
    </a>
  );
}

function Drawer({ open, onClose, c }: { open: boolean; onClose: () => void; c: Content }) {
  const { nav, profile } = c;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div className={cn("fixed inset-0 z-50 md:hidden", !open && "pointer-events-none")} aria-hidden={!open}>
      <div className={cn("absolute inset-0 bg-black/60 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={onClose} />
      <nav
        aria-label={c.ui.mobileMenu}
        className={cn(
          "pf-stripes absolute inset-y-0 right-0 flex w-[min(360px,88vw)] flex-col bg-pf-night-2 px-6 pt-5 pb-8 transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <button type="button" onClick={onClose} className="mb-6 self-end rounded-full p-2 text-white hover:bg-white/10" aria-label={c.ui.closeMenu} tabIndex={open ? 0 : -1}>
          <X className="size-6" />
        </button>
        <ul className="flex flex-col">
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={onClose} tabIndex={open ? 0 : -1} className="pf-display block border-b border-white/10 py-5 text-[26px] text-white hover:text-pf-green-bright">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pf-green font-bold text-white">
          <Mail className="size-4" /> {c.ui.contactMe}
        </a>
        <div className="mt-4 flex justify-center gap-6 text-[15px] font-semibold text-white/80">
          <a href="/" tabIndex={open ? 0 : -1} className="hover:text-white">{c.ui.site3d}</a>
          <a href={c.ui.switchHref} hrefLang={c.lang === "en" ? "fr" : "en"} title={c.ui.switchTitle} tabIndex={open ? 0 : -1} className="hover:text-white">{c.ui.switchLabel}</a>
        </div>
      </nav>
    </div>
  );
}

export function Header({ c }: { c: Content }) {
  const { nav, profile, statusBar } = c;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-40">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        {c.ui.skipToContent}
      </a>
      <div className="pf-stripes border-b border-white/10 bg-pf-night">
        <div className="pf-container flex h-[60px] items-center justify-between gap-6 md:h-[68px]">
          <Wordmark c={c} />
          <nav aria-label={c.ui.mainNav} className="hidden h-full md:block">
            <ul className="flex h-full items-stretch gap-1 lg:gap-4">
              {nav.map((l) => (
                <li key={l.href} className="flex">
                  <a
                    href={l.href}
                    className="relative flex items-center px-3 text-[16px] font-semibold text-white/85 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-pf-green-bright after:transition-transform hover:text-white hover:after:scale-x-100"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto hidden items-center gap-4 text-[15px] font-semibold text-white/80 md:flex">
            <a href="/" className="hover:text-white">{c.ui.site3d}</a>
            <a href={c.ui.switchHref} hrefLang={c.lang === "en" ? "fr" : "en"} title={c.ui.switchTitle} className="rounded border border-white/30 px-2 py-0.5 hover:border-white hover:text-white">{c.ui.switchLabel}</a>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="hidden h-10 items-center gap-2 rounded-full bg-pf-green px-5 text-[15px] font-bold text-white transition-colors hover:bg-pf-green-bright hover:text-pf-night lg:inline-flex"
          >
            <Mail className="size-4" /> {c.ui.contactMe}
          </a>
          <button type="button" onClick={() => setOpen(true)} className="rounded-full p-2 text-white hover:bg-white/10 md:hidden" aria-label={c.ui.openMenu} aria-expanded={open}>
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      <div className="border-b border-white/10 bg-pf-night-2 text-white">
        <div className="pf-container flex h-12 items-center justify-between gap-4 text-[13px] sm:h-[52px] sm:text-[14px]">
          <p className="flex min-w-0 items-center gap-2">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-pf-green-bright opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-pf-green-bright" />
            </span>
            <span className="font-bold tracking-wide text-pf-green-bright uppercase">{statusBar.label}</span>
            <span className="truncate font-semibold">
              {statusBar.title} <span className="hidden text-white/60 sm:inline">· {statusBar.place}</span>
            </span>
          </p>
          <a href="#carzero" className="hidden shrink-0 items-center gap-2 font-semibold hover:underline sm:flex">
            <span className="font-bold tracking-wide text-white/50 uppercase">{statusBar.projectLabel}</span>
            {statusBar.project}
          </a>
        </div>
      </div>
      <Drawer open={open} onClose={close} c={c} />
    </header>
  );
}
