"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { firm, nav, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";
import { ArrowRight, Close, Mail, Menu, WhatsApp } from "./icons";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({ pathname, onNavigate, mobile = false }: { pathname: string | null; onNavigate?: () => void; mobile?: boolean }) {
  return (
    <>
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return mobile ? (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-between border-b border-white/10 py-5 font-serif text-3xl transition ${active ? "text-brand-300" : "text-paper hover:text-brand-300"}`}
          >
            {item.label}
            <ArrowRight className="h-5 w-5 opacity-50" />
          </Link>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative py-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gradient-to-r after:from-brand-500 after:to-fuchsia-500 after:h-0.5 after:transition-all after:duration-300 ${active ? "text-brand-700 after:w-full" : "text-ink-900/70 after:w-0 hover:text-ink-900 hover:after:w-full"}`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function ActiveNavLinks(props: { onNavigate?: () => void; mobile?: boolean }) {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} {...props} />;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className={`hidden overflow-hidden bg-gradient-to-r from-ink-950 via-brand-900 to-ink-950 text-white/75 transition-all duration-500 lg:block ${scrolled ? "max-h-0" : "max-h-10"}`}>
        <div className="container-x flex h-10 items-center justify-between text-[0.72rem] tracking-wide">
          <p>Regulatory counsel to Pakistan&apos;s pharmaceutical &amp; allied health industries since {firm.founded}</p>
          <div className="flex items-center gap-6">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-brand-300">
              <WhatsApp className="h-3.5 w-3.5" /> {firm.whatsapp}
            </a>
            <a href={`mailto:${firm.email}`} className="inline-flex items-center gap-2 transition hover:text-brand-300">
              <Mail className="h-3.5 w-3.5" /> {firm.email}
            </a>
          </div>
        </div>
      </div>

      <div className={`transition-all duration-500 ${scrolled ? "border-b border-brand-500/10 bg-white/85 shadow-[0_12px_40px_-24px_rgba(60,40,160,0.35)] backdrop-blur-xl" : "bg-transparent"}`}>
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[72px]" : "h-[88px]"}`}>
          <Logo tone="dark" />
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            <Suspense fallback={<NavLinks pathname={null} />}>
              <ActiveNavLinks />
            </Suspense>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-primary hidden !px-6 !py-3 sm:inline-flex">
              Book a Consultation
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink-900/15 text-ink-900 transition hover:border-brand-500 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 bg-ink-950 transition-[opacity,visibility] duration-300 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="hairline-grid absolute inset-0 opacity-60" />
        <div className="container-x relative flex h-full flex-col">
          <div className="flex h-[88px] items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition hover:border-brand-400"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            <Suspense fallback={<NavLinks pathname={null} mobile />}>
              <ActiveNavLinks mobile onNavigate={() => setOpen(false)} />
            </Suspense>
          </nav>
          <div className="mt-auto space-y-3 pb-10 pt-8">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
              Book a Consultation
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light w-full">
              <WhatsApp className="h-4 w-4" /> WhatsApp {firm.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
