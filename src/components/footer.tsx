import Link from "next/link";
import { firm, nav, practiceAreas, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";
import { Aurora } from "./motion";
import { Clock, LinkedIn, Mail, MapPin, WhatsApp } from "./icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white/70">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-fuchsia-500 via-60% to-amber-400" />
      <Aurora soft className="opacity-60" />
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-white/10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
              Focused legal counsel for Pakistan&apos;s pharmaceutical, nutraceutical, herbal and homeopathic industries since {firm.founded}.
            </p>
            <div className="mt-8 flex gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:border-brand-400 hover:text-brand-300">
                <WhatsApp className="h-4.5 w-4.5" />
              </a>
              <a href={`mailto:${firm.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:border-brand-400 hover:text-brand-300">
                <Mail className="h-4.5 w-4.5" />
              </a>
              {firm.linkedin ? (
                <a href={firm.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:border-brand-400 hover:text-brand-300">
                  <LinkedIn className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-brand-300">Firm</h3>
            <ul className="mt-4 space-y-1 text-[0.92rem] sm:mt-6 sm:space-y-1.5">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="inline-block py-1.5 transition hover:text-brand-300">{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-brand-300">Practice Areas</h3>
            <ul className="mt-4 space-y-1 text-[0.92rem] sm:mt-6 sm:space-y-1.5">
              {practiceAreas.map((p) => (
                <li key={p.slug}><Link href={`/practice-areas/${p.slug}`} className="inline-block py-1.5 transition hover:text-brand-300">{p.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-brand-300">Office</h3>
            <ul className="mt-6 space-y-4 text-[0.92rem]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{firm.address.line1}<br />{firm.address.line2}<br />{firm.address.city}, {firm.address.country}</span>
              </li>
              <li className="flex gap-3">
                <WhatsApp className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-300">{firm.whatsapp}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${firm.email}`} className="break-all transition hover:text-brand-300">{firm.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{firm.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-[0.78rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {firm.name}. {firm.principal}, {firm.principalTitle} · {firm.address.city}, {firm.address.country}</p>
          <div className="flex gap-6">
            <Link href="/disclaimer" className="py-2 transition hover:text-brand-300">Legal Disclaimer</Link>
            <Link href="/privacy" className="py-2 transition hover:text-brand-300">Privacy Notice</Link>
          </div>
        </div>
        <p className="pb-10 text-[0.74rem] leading-relaxed text-white/35">
          The information on this website is for general guidance only and does not constitute legal advice. Contacting the firm does not by itself create a lawyer–client relationship.
        </p>
      </div>
    </footer>
  );
}
