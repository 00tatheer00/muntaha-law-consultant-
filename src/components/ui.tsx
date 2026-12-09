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
      <h2 className={`display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] ${tone === "light" ? "text-ivory" : "text-ink-900"}`}>{title}</h2>
      {intro ? (
        <p className={`mt-6 text-[1.05rem] leading-relaxed ${tone === "light" ? "text-ivory/65" : "text-stone-text"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Dark hero band used at the top of inner pages. */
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
    <section className="relative overflow-hidden bg-ink-900 pb-20 pt-40 text-ivory sm:pb-24 lg:pt-48">
      <div className="hairline-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brass-500/10 blur-3xl" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="container-x relative">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/45">
            <Link href="/" className="transition hover:text-brass-300">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <span className="text-brass-500">/</span>
                <Link href={c.href} className="transition hover:text-brass-300">{c.label}</Link>
              </span>
            ))}
          </nav>
        ) : null}
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
        {intro ? <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/65">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 text-ivory sm:py-28">
      <div className="hairline-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-500/10 blur-3xl" />
      <div className="container-x relative text-center" data-reveal>
        <p className="eyebrow eyebrow-light justify-center">Get in touch</p>
        <h2 className="display mx-auto mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          Facing a regulatory or compliance <em className="text-brass-300">challenge?</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/65">
          Speak with our team in confidence. We will assess your matter and give you clear, strategic guidance.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contact" className="btn-brass">
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={whatsappLink("Hello, I would like to discuss a legal matter.")} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
            <WhatsApp className="h-4 w-4" /> {firm.whatsapp}
          </a>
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
            <span className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">{f.q}</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-900/15 text-brass-600 transition duration-300 group-open:rotate-45 group-open:border-brass-500 group-open:bg-brass-500 group-open:text-ink-950">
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
    <div className={`relative flex items-center justify-center overflow-hidden bg-ink-800 ${className}`}>
      <div className="hairline-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(210,180,123,0.18),transparent_60%)]" />
      <span className="relative grid aspect-square w-[46%] place-items-center rounded-full border border-brass-500/40 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-medium italic text-brass-300">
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
