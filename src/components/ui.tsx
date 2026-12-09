import Link from "next/link";
import type { ReactNode } from "react";
import { faqs as defaultFaqs, firm, whatsappLink } from "@/lib/site";
import { ArrowRight, Plus, WhatsApp } from "./icons";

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
      <h2 className={`display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] ${tone === "light" ? "text-cream" : "text-forest-900"}`}>{title}</h2>
      {intro ? (
        <p className={`mt-6 text-[1.05rem] leading-relaxed ${tone === "light" ? "text-cream/65" : "text-stone-text"}`}>{intro}</p>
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
    <section className="glow-cream relative overflow-hidden pb-20 pt-40 sm:pb-24 lg:pt-52">
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <Arches className="pointer-events-none absolute -right-24 top-24 hidden h-[30rem] text-gold-500/35 lg:block" />
      <div className="container-x relative">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-forest-900/50">
            <Link href="/" className="transition hover:text-forest-800">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <span className="h-1 w-1 rotate-45 bg-gold-500" />
                <Link href={c.href} className="transition hover:text-forest-800">{c.label}</Link>
              </span>
            ))}
          </nav>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl text-5xl text-forest-900 sm:text-6xl lg:text-[4.75rem] [&_em]:font-normal [&_em]:text-gold-700">{title}</h1>
        {intro ? <p className="mt-7 max-w-2xl text-lg leading-relaxed text-stone-text">{intro}</p> : null}
        {children}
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
    <section className="bg-cream px-4 py-20 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-forest-800 px-6 py-20 text-cream shadow-[0_40px_90px_-40px_rgba(11,46,34,0.7)] sm:px-12 sm:py-24">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-20 -top-32 h-[28rem] w-[28rem] rounded-full bg-gold-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-forest-500/40 blur-3xl" />
        <Arches className="pointer-events-none absolute -bottom-10 left-1/2 h-[26rem] -translate-x-1/2 text-gold-400/15" />
        <div className="relative text-center" data-reveal>
          <p className="eyebrow eyebrow-light justify-center">Get in touch</p>
          <h2 className="display mx-auto mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            Facing a regulatory or compliance <em className="font-normal text-gold-300">challenge?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
            Speak with our team in confidence. We will assess your matter and give you clear, strategic guidance.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-gold">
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
    <div className="divide-y divide-forest-900/10 border-y border-forest-900/10">
      {items.map((f, i) => (
        <details key={f.q} className="group" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left">
            <span className="font-serif text-xl font-medium text-forest-900 sm:text-2xl">{f.q}</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest-900/15 text-gold-700 transition duration-300 group-open:rotate-45 group-open:border-gold-500 group-open:bg-gold-500 group-open:text-forest-950">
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
export function Monogram({ name, className = "" }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest-700 via-forest-800 to-forest-900 ${className}`}>
      <div className="hairline-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,169,110,0.18),transparent_60%)]" />
      <span className="relative grid aspect-square w-[46%] place-items-center rounded-full border border-gold-500/40 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-medium italic text-gold-300">
        {initials}
      </span>
    </div>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello, I would like to discuss a legal matter.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp: ${firm.whatsapp}`}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1faa59] p-3.5 text-white shadow-[0_15px_40px_-10px_rgba(31,170,89,0.7)] transition hover:-translate-y-0.5 hover:bg-[#1c9a51] sm:bottom-7 sm:right-7"
    >
      <WhatsApp className="h-6 w-6" />
      <span className="hidden pr-1.5 text-sm font-semibold sm:group-hover:inline">Chat with us</span>
    </a>
  );
}
