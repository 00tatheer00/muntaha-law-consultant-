import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { firm, fullAddress, whatsappLink } from "@/lib/site";
import { ArrowUpRight, Clock, Globe, LinkedIn, Mail, MapPin, WhatsApp } from "@/components/icons";
import { InquiryForm } from "@/components/inquiry-form";
import { Aurora } from "@/components/motion";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Contact & Consultations",
  description: `Book a confidential consultation with ${firm.name}. ${fullAddress}. WhatsApp ${firm.whatsapp}.`,
  path: "/contact",
});

export default function ContactPage() {
  const details = [
    { icon: MapPin, label: "Office", value: fullAddress, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`, external: true },
    { icon: WhatsApp, label: "WhatsApp", value: firm.whatsapp, href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: firm.email, href: `mailto:${firm.email}` },
    { icon: Globe, label: "Website", value: firm.websiteDisplay, href: firm.url, external: true },
    { icon: Clock, label: "Hours", value: firm.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Begin the <em className="text-brand-300">conversation</em></>}
        intro="Confidential inquiries welcomed. Reach us by phone, WhatsApp or email — or send the form below. Our team responds within one business day."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section className="relative py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 text-white shadow-[0_40px_80px_-40px_rgba(60,40,160,0.7)]" data-reveal="left">
              <Aurora />
              <div className="relative p-8 sm:p-10">
                <div className="hairline-grid absolute inset-0" />
                <div className="relative">
                  <p className="eyebrow eyebrow-light">Firm details</p>
                  <h2 className="mt-4 font-serif text-3xl">{firm.principal}, {firm.principalTitle}</h2>
                  <ul className="mt-9 space-y-7">
                    {details.map((d) => (
                      <li key={d.label} className="flex gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-brand-200 ring-1 ring-white/15">
                          <d.icon className="h-4.5 w-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-paper/45">{d.label}</p>
                          {d.href ? (
                            <a href={d.href} {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-1 block break-words leading-relaxed text-paper/90 transition hover:text-brand-300">
                              {d.value}
                            </a>
                          ) : (
                            <p className="mt-1 leading-relaxed text-paper/90">{d.value}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <a href={whatsappLink("Hello, I would like to book a consultation.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <WhatsApp className="h-4 w-4" /> Message on WhatsApp
                    </a>
                    {firm.linkedin ? (
                      <a href={firm.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                        <LinkedIn className="h-4 w-4" /> LinkedIn
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
              <div className="relative aspect-[16/10] border-t border-white/10">
                <iframe
                  title={`Map showing ${firm.name} office`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(firm.mapQuery)}&output=embed`}
                  className="absolute inset-0 h-full w-full grayscale-[0.4] invert-[0.88] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline">
              Open in Google Maps <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="card p-8 sm:p-12" data-reveal>
              <p className="eyebrow">Inquiry form</p>
              <h2 className="display mt-5 text-4xl text-ink-900 sm:text-5xl">Tell us about your matter</h2>
              <p className="mb-10 mt-4 leading-relaxed text-stone-text">All fields marked * are required. Please include the authority involved and any deadlines you are facing.</p>
              <InquiryForm source="/contact" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lilac py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Before you contact us" title={<>Common <em className="text-brand-700">questions</em></>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </section>
    </>
  );
}
