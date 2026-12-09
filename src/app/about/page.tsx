import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { firm, forums, team } from "@/lib/site";
import { ArrowRight, Landmark, Quote, Scale, Shield } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About the Firm",
  description: `Established in ${firm.founded} by ${firm.principal}, ${firm.principalTitle} and former Drug Court prosecutor, ${firm.name} is a focused pharmaceutical and regulatory law practice in Pakistan.`,
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Landmark, title: "Institutional Authority", text: "Two decades before DRAP, the Drug Courts and the Provincial Quality Control Boards — we know how these forums think and work." },
  { icon: Scale, title: "Regulatory Precision", text: "Regulatory matters turn on detail: the right filing, the right forum, the right deadline. We get the detail right." },
  { icon: Shield, title: "Client Advocacy", text: "Every matter is handled with discretion and a single objective — protecting our clients' licences, products and reputation." },
];

const milestones = [
  { when: "The beginning", title: "Prosecutor in the Drug Court", text: "First-hand experience of how regulatory enforcement works — from inspection to prosecution." },
  { when: String(firm.founded), title: "Muntaha Law Consultants founded", text: `${firm.principal} moves into private practice and founds the firm in Peshawar, focused solely on pharmaceutical and allied health law.` },
  { when: "Today", title: "A nationwide regulatory practice", text: "The firm represents manufacturers, importers, distributors and clinics before DRAP, Drug Courts, Quality Control Boards and the High Courts throughout Pakistan." },
];

export default function AboutPage() {
  const founder = team[0];
  return (
    <>
      <PageHero
        eyebrow="About the Firm"
        title={<>Two decades of focused <em className="text-brass-300">regulatory</em> counsel</>}
        intro={`Established in ${firm.founded}, ${firm.name} has built one of Pakistan's most dedicated practices in pharmaceutical and regulatory law.`}
        crumbs={[{ href: "/about", label: "About" }]}
      />

      {/* Founder */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative lg:sticky lg:top-32">
              <div className="absolute -inset-3 -translate-x-4 translate-y-4 rounded-[2rem] border border-brass-500/40" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image src="/team/shaheen-shah.jpg" alt={`${firm.principal}, ${firm.principalTitle}`} fill priority sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover object-top" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <SectionHeading eyebrow="Our Founder" title={firm.principal} />
            <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brass-600" data-reveal>{firm.principalTitle} · Former Drug Court Prosecutor</p>
            <div className="prose-firm mt-10" data-reveal>
              <p>
                With over two decades of experience, {firm.principal} established {firm.name} in {firm.founded} and has since built one of Pakistan&apos;s most focused legal practices in pharmaceutical and regulatory law.
              </p>
              <p>
                His career began as a Prosecutor in the Drug Court, providing first-hand insight into regulatory enforcement mechanisms and compliance standards within the pharmaceutical sector — knowledge that continues to inform every matter the firm handles.
              </p>
              <p>
                Transitioning into private practice, Mr. Shah now dedicates his practice to defending and advising clients across the pharmaceutical, nutraceutical, herbal and homeopathic industries. The firm represents clients before the Drug Courts, Provincial Quality Control Boards and DRAP throughout Pakistan.
              </p>
            </div>
            <figure className="mt-10 rounded-2xl bg-ink-900 p-8 text-ivory sm:p-10" data-reveal>
              <Quote className="h-8 w-8 text-brass-400" />
              <blockquote className="mt-5 font-serif text-2xl italic leading-snug sm:text-3xl">
                Having served on both sides of the courtroom — prosecution and defence — allows us to anticipate regulatory challenges before they arise and craft stronger, more strategic defences for our clients.
              </blockquote>
              <figcaption className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass-300">— {firm.principal}, {firm.principalTitle}</figcaption>
            </figure>
            <div className="mt-10 flex flex-wrap gap-2.5" data-reveal>
              {founder.expertise.map((e) => (
                <span key={e} className="rounded-full border border-ink-900/12 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-700">{e}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-parchment py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our Story" title={<>From the prosecution bench to <em className="text-brass-600">your defence</em></>} align="center" />
          <ol className="relative mx-auto mt-16 max-w-4xl">
            <span className="absolute bottom-0 left-[1.1rem] top-0 w-px bg-brass-500/40 sm:left-1/2" aria-hidden="true" />
            {milestones.map((m, i) => (
              <li key={m.title} data-reveal className={`relative mb-14 pl-14 last:mb-0 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-14" : "sm:pr-14 sm:text-right"}`}>
                <span className={`absolute left-[0.55rem] top-1.5 h-4 w-4 rotate-45 border-2 border-brass-500 bg-parchment ${i % 2 ? "sm:-left-2" : "sm:left-auto sm:-right-2"}`} />
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brass-600">{m.when}</p>
                <h3 className="mt-3 font-serif text-3xl text-ink-900">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-stone-text">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="What defines us" title={<>Institutional authority. Regulatory precision. <em className="text-brass-600">Client advocacy.</em></>} />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="card p-9" data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-parchment text-brass-600"><v.icon className="h-6 w-6" /></span>
                <h3 className="mt-8 font-serif text-[1.75rem] text-ink-900">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-stone-text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forums */}
      <section className="relative overflow-hidden bg-ink-900 py-24 text-ivory sm:py-28">
        <div className="hairline-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
          <SectionHeading tone="light" eyebrow="Where we appear" title={<>Representation before Pakistan&apos;s key <em className="text-brass-300">regulatory forums</em></>} />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {forums.map((f, i) => (
              <li key={f} className="flex items-center gap-4 bg-ink-900 px-6 py-6 text-ivory/80" data-reveal style={{ "--reveal-delay": `${i * 50}ms` } as React.CSSProperties}>
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brass-400" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center" data-reveal>
          <p className="font-serif text-3xl text-ink-900 sm:text-4xl">Meet the team behind the practice.</p>
          <Link href="/team" className="btn-ink shrink-0">Our Team <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
