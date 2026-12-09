import Link from "next/link";
import type { ReactNode } from "react";
import { faqs as defaultFaqs, firm, whatsappLink } from "@/lib/site";
import { ArrowRight, Phone, Plus, WhatsApp } from "./icons";
import { Aurora } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const center = align === "center";
  return (
    <div data-reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow ${tone === "light" ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className={`display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] ${tone === "light" ? "text-paper" : "text-ink-900"}`}>{title}</h2>
      {intro ? (
        <p className={`mt-6 text-[1.05rem] leading-relaxed ${tone === "light" ? "text-paper/65" : "text-stone-text"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Light hero band used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="glow-paper relative overflow-hidden pb-14 pt-32 sm:pb-24 sm:pt-40 lg:pt-52">
      <Aurora soft />
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <Arches className="pointer-events-none absolute -right-24 top-24 hidden h-[30rem] text-brand-400/40 lg:block" />
      <div className="container-x relative">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-7 flex animate-fade-in flex-wrap items-center gap-x-2 text-[0.7rem] sm:mb-9 font-medium uppercase tracking-[0.18em] text-ink-900/50">
            <Link href="/" className="py-2 transition hover:text-brand-700">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500" />
                <Link href={c.href} className="py-2 transition hover:text-brand-700">{c.label}</Link>
              </span>
            ))}
          </nav>
        ) : null}
        <p className="eyebrow animate-fade-in">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl animate-fade-in text-5xl text-ink-900 [animation-delay:120ms] sm:text-6xl lg:text-[4.75rem] [&_em]:font-normal [&_em]:text-gradient">{title}</h1>
        {intro ? <p className="mt-7 max-w-2xl animate-fade-in text-lg leading-relaxed text-stone-text [animation-delay:240ms]">{intro}</p> : null}
        {children ? <div className="animate-fade-in [animation-delay:360ms]">{children}</div> : null}
      </div>
    </section>
  );
}

/** Decorative nested arches (line art) in the current text colour. */
export function Arches({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 480" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className={className}>
      <path d="M20 480V200a180 180 0 0 1 360 0v280" />
      <path d="M60 480V210a140 140 0 0 1 280 0v270" />
      <path d="M100 480V220a100 100 0 0 1 200 0v260" />
      <path d="M200 40v40M180 60h40" />
    </svg>
  );
}

export function CtaBand() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-fuchsia-700 to-orange-500 px-6 py-20 text-white shadow-[0_40px_90px_-40px_rgba(162,28,175,0.8)] sm:px-12 sm:py-24" data-reveal="zoom">
        <Aurora />
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />
        <Arches className="pointer-events-none absolute -bottom-10 left-1/2 h-[26rem] -translate-x-1/2 text-white/15" />
        <div className="relative text-center">
          <p className="eyebrow justify-center text-white/85">Get in touch</p>
          <h2 className="display mx-auto mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            Facing a regulatory or compliance <em className="font-normal">challenge?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Speak with our team in confidence. We will assess your matter and give you clear, strategic guidance.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn bg-white text-ink-900 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:bg-ink-950 hover:text-white">
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={whatsappLink("Hello, I would like to discuss a legal matter.")} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <WhatsApp className="h-4 w-4" /> {firm.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items = defaultFaqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
      {items.map((f, i) => (
        <details key={f.q} className="group" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left">
            <span className="font-serif text-xl font-medium text-ink-900 transition group-hover:text-brand-700 sm:text-2xl">{f.q}</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-900/15 text-brand-700 transition duration-300 group-open:rotate-45 group-open:border-transparent group-open:bg-gradient-to-br group-open:from-brand-500 group-open:to-fuchsia-500 group-open:text-white">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pr-14 text-[1.02rem] leading-relaxed text-stone-text">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Initials avatar used where no professional photograph is available yet. */
export function Monogram({ name, accent = "from-brand-500 to-fuchsia-500", className = "" }: { name: string; accent?: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${accent} ${className}`}>
      <div className="hairline-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <span className="relative grid aspect-square w-[46%] place-items-center rounded-full border border-white/50 bg-white/10 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-medium italic text-white backdrop-blur-sm">
        {initials}
      </span>
    </div>
  );
}

export function WhatsAppFloat() {
  return (
    <>
      {/* Tablet & desktop: floating bubble */}
      <a
        href={whatsappLink("Hello, I would like to discuss a legal matter.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp: ${firm.whatsapp}`}
        className="group fixed bottom-7 right-7 z-40 hidden items-center gap-3 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 p-3.5 text-white shadow-[0_15px_40px_-10px_rgba(16,185,129,0.8)] transition hover:-translate-y-0.5 sm:flex"
      >
        <WhatsApp className="h-6 w-6" />
        <span className="hidden pr-1.5 text-sm font-semibold sm:group-hover:inline">Chat with us</span>
      </a>

      {/* Phones: thumb-friendly action bar */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/10 bg-white/90 px-3 pt-2 shadow-[0_-12px_30px_-18px_rgba(40,20,120,0.45)] backdrop-blur-xl sm:hidden"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-[auto_auto_1fr] gap-2">
          <a href={`tel:+${firm.whatsappE164}`} aria-label={`Call ${firm.whatsapp}`} className="grid h-12 w-12 place-items-center rounded-2xl bg-lilac text-brand-700 ring-1 ring-brand-200 active:scale-95">
            <Phone className="h-5 w-5" />
          </a>
          <a
            href={whatsappLink("Hello, I would like to discuss a legal matter.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-lg shadow-emerald-500/30 active:scale-95"
          >
            <WhatsApp className="h-5 w-5" />
          </a>
          <Link href="/contact" className="btn-primary h-12 w-full justify-center px-4! text-[0.72rem] active:scale-[0.98]">
            Book a consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>
    </>
  );
}

/** Small "swipe" cue shown above card rails on phones. */
export function SwipeHint({ light = false }: { light?: boolean }) {
  return (
    <p aria-hidden="true" className={`swipe-hint mt-8 flex items-center justify-end gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] ${light ? "text-white/50" : "text-ink-900/40"}`}>
      Swipe <ArrowRight className="h-3.5 w-3.5 animate-pulse" />
    </p>
  );
}
