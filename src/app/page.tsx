import Image from "next/image";
import Link from "next/link";
import { firm, forums, practiceAreas, process, sectors, team, whatsappLink } from "@/lib/site";
import { ArrowRight, ArrowUpRight, Gavel, Landmark, Quote, Shield, WhatsApp, practiceIcon } from "@/components/icons";
import { CtaBand, FaqList, Monogram, SectionHeading } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-ink-900 text-ivory">
        <div className="hairline-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-ink-600/40 blur-3xl" />
        <div className="pointer-events-none absolute right-[-10rem] top-[-6rem] h-[40rem] w-[40rem] rounded-full bg-brass-500/12 blur-3xl" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />

        <div className="container-x relative grid items-center gap-16 pb-20 pt-36 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-44">
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-light" data-reveal>Pharmaceutical &amp; Regulatory Law · Since {firm.founded}</p>
            <h1 className="display mt-7 text-[3.2rem] sm:text-7xl lg:text-[5.6rem]" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
              Trusted counsel for Pakistan&apos;s <em className="font-normal text-brass-300">regulated</em> industries.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/70" data-reveal style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
              Dedicated representation before DRAP, the Drug Courts and Provincial Quality Control Boards — for pharmaceutical, nutraceutical, herbal and homeopathic enterprises.
            </p>
            <div className="mt-11 flex flex-col gap-4 sm:flex-row" data-reveal style={{ "--reveal-delay": "240ms" } as React.CSSProperties}>
              <Link href="/contact" className="btn-brass">
                Schedule a Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/practice-areas" className="btn-ghost-light">Explore Practice Areas</Link>
            </div>
            <ul className="mt-12 flex flex-wrap gap-2.5" data-reveal style={{ "--reveal-delay": "320ms" } as React.CSSProperties}>
              {["DRAP", "Drug Courts", "GMP Compliance", "Licensing", "High Court Appeals"].map((t) => (
                <li key={t} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory/60">{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
            <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] sm:translate-x-5 sm:translate-y-5 border border-brass-500/35" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <Image src="/team/shaheen-shah.jpg" alt={`${firm.principal}, ${firm.principalTitle}, founder of ${firm.name}`} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950/95 via-ink-950/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-serif text-3xl text-ivory">{firm.principal}</p>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brass-300">{firm.principalTitle} · Founder</p>
              </div>
            </div>
            <div className="absolute -left-4 top-10 hidden rounded-2xl border border-white/10 bg-ink-950/80 p-5 shadow-2xl backdrop-blur-md sm:block lg:-left-12">
              <Gavel className="h-5 w-5 text-brass-400" />
              <p className="mt-3 font-serif text-xl leading-tight text-ivory">Former Drug Court<br />Prosecutor</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative border-t border-white/10 bg-ink-950/40 backdrop-blur-sm">
          <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
            {[
              { k: String(firm.founded), v: "Year established" },
              { k: "20+", v: "Years of focused practice" },
              { k: "Nationwide", v: "DRAP & Drug Court representation" },
              { k: "Dual", v: "Prosecution & defence experience" },
            ].map((s) => (
              <div key={s.v} className="border-white/10 py-8 pr-4 even:border-l even:pl-6 sm:py-10 sm:even:pl-10 [&:nth-child(n+3)]:border-t lg:border-l lg:pl-10 lg:first:border-l-0 lg:first:pl-0 lg:[&:nth-child(n+3)]:border-t-0">
                <dt className="sr-only">{s.v}</dt>
                <dd className="font-serif text-4xl text-brass-300 sm:text-5xl">{s.k}</dd>
                <dd className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory/55">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Forums marquee ───────────── */}
      <section aria-label="Forums we appear before" className="overflow-hidden border-b border-ink-900/10 bg-parchment py-6">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...forums, ...forums].map((f, i) => (
            <span key={i} aria-hidden={i >= forums.length} className="flex items-center gap-12 font-serif text-xl italic text-ink-700 sm:text-2xl">
              {f}
              <span className="h-1.5 w-1.5 rotate-45 bg-brass-500" />
            </span>
          ))}
        </div>
      </section>

      {/* ───────────── Practice areas ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Practice Areas" title={<>Focused counsel across <em className="text-brass-600">regulated</em> sectors</>} />
            <p className="max-w-md text-[1.05rem] leading-relaxed text-stone-text" data-reveal>
              Specialised legal services tailored to the regulatory landscape of Pakistan&apos;s pharmaceutical and allied health industries.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((p, i) => {
              const Icon = practiceIcon[p.icon];
              return (
                <Link
                  key={p.slug}
                  href={`/practice-areas/${p.slug}`}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                  className="card group relative flex flex-col overflow-hidden p-8 transition duration-500 hover:-translate-y-1.5 hover:border-brass-500/40 hover:shadow-[0_30px_60px_-30px_rgba(12,24,40,0.35)] sm:p-10"
                >
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brass-500 transition duration-500 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-parchment text-brass-600 transition duration-500 group-hover:bg-ink-900 group-hover:text-brass-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-serif text-5xl italic text-ink-900/10">{p.number}</span>
                  </div>
                  <h3 className="mt-8 font-serif text-[1.9rem] font-medium leading-tight text-ink-900">{p.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-stone-text">{p.short}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brass-600">
                    View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
            <div data-reveal style={{ "--reveal-delay": "350ms" } as React.CSSProperties} className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink-900 p-8 text-ivory sm:p-10">
              <div className="hairline-grid absolute inset-0" />
              <div className="relative">
                <Shield className="h-8 w-8 text-brass-400" />
                <h3 className="mt-8 font-serif text-[1.9rem] leading-tight">Not sure where your matter fits?</h3>
                <p className="mt-4 leading-relaxed text-ivory/65">Tell us what you are facing. We will identify the forum, the deadlines and the right strategy.</p>
              </div>
              <Link href="/contact" className="btn-brass relative mt-10 self-start">
                Speak with us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Founder ───────────── */}
      <section className="relative overflow-hidden bg-parchment py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-5" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/team/shaheen-shah.jpg" alt={`${firm.principal}, ${firm.principalTitle}`} fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover object-top" />
            </div>
            <div className="absolute -bottom-8 -right-4 rounded-2xl bg-ink-900 px-8 py-6 text-ivory shadow-2xl sm:right-[-2rem]">
              <p className="font-serif text-5xl text-brass-300">20+</p>
              <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ivory/60">Years in regulatory law</p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <SectionHeading eyebrow="About the Firm" title={<>Two decades of <em className="text-brass-600">regulatory</em> expertise</>} />
            <div className="prose-firm mt-8" data-reveal>
              <p>
                With over two decades of experience, {firm.principal} established {firm.name} in {firm.founded} and has since built one of Pakistan&apos;s most focused legal practices in pharmaceutical and regulatory law.
              </p>
              <p>
                His career began as a Prosecutor in the Drug Court, giving him first-hand insight into regulatory enforcement and compliance standards in the pharmaceutical sector — knowledge that informs every matter the firm handles today.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-reveal>
              {["Former Drug Court Prosecutor", "DRAP Registration Board", "Provincial Quality Control", "High Court Appellate Practice"].map((c) => (
                <li key={c} className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-white/60 px-4 py-3.5 text-sm font-medium text-ink-800">
                  <span className="h-1.5 w-1.5 rotate-45 bg-brass-500" /> {c}
                </li>
              ))}
            </ul>
            <figure className="mt-12 border-l-2 border-brass-500 pl-7" data-reveal>
              <Quote className="h-7 w-7 text-brass-500" />
              <blockquote className="mt-4 font-serif text-2xl italic leading-snug text-ink-900 sm:text-[1.75rem]">
                Having served on both sides of the courtroom — prosecution and defence — allows us to anticipate regulatory challenges before they arise and craft stronger, more strategic defences for our clients.
              </blockquote>
              <figcaption className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass-600">— {firm.principal}, {firm.principalTitle}</figcaption>
            </figure>
            <Link href="/about" className="btn-outline mt-10" data-reveal>
              About the firm <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Approach ───────────── */}
      <section className="relative overflow-hidden bg-ink-900 py-24 text-ivory sm:py-32">
        <div className="hairline-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading tone="light" eyebrow="How we work" title={<>A practice built on depth, <em className="text-brass-300">not breadth</em></>} intro="Measured expertise, institutional knowledge, and a record of advocacy before Pakistan's most consequential regulatory bodies." />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.step} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className="group bg-ink-900 p-8 transition duration-500 hover:bg-ink-800 sm:p-10">
                <span className="font-serif text-6xl italic text-brass-500/40 transition group-hover:text-brass-400">{s.step}</span>
                <h3 className="mt-8 font-serif text-2xl">{s.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Sectors ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Who we represent" title={<>Trusted across the <em className="text-brass-600">regulatory</em> lifecycle</>} intro="From pharmaceutical manufacturers to homeopathic clinics — we act for clients at every stage, from first registration to final appeal." />
              <div className="mt-10 flex items-center gap-4" data-reveal>
                <Landmark className="h-10 w-10 text-brass-500" />
                <p className="text-sm leading-relaxed text-stone-text">Every engagement is handled in strict confidence.</p>
              </div>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:col-span-8">
            {sectors.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties} className="group bg-ivory p-8 transition duration-500 hover:bg-white sm:p-10">
                <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-brass-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-serif text-2xl text-ink-900">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-stone-text">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Team ───────────── */}
      <section className="bg-parchment py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our Team" title={<>The people behind <em className="text-brass-600">the practice</em></>} intro="A focused team of regulatory specialists — combining prosecution experience, DRAP expertise and dedicated advocacy." />
            <Link href="/team" className="btn-outline shrink-0 self-start lg:self-auto" data-reveal>
              Meet the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Link key={m.slug} href={`/team/${m.slug}`} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                  ) : (
                    <Monogram name={m.name} className="h-full w-full transition duration-700 group-hover:scale-[1.04]" />
                  )}
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-ink-900 opacity-0 transition duration-500 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl text-ink-900 transition group-hover:text-brass-600">{m.name}</h3>
                <p className="mt-1 text-sm text-ink-700">{m.role}</p>
                <p className="mt-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-600">{m.focus}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Questions" title={<>Frequently <em className="text-brass-600">asked</em></>} intro="Answers to common questions from new clients. For anything specific to your matter, please get in touch." />
              <a href={whatsappLink("Hello, I have a question.")} target="_blank" rel="noopener noreferrer" className="btn-outline mt-10" data-reveal>
                <WhatsApp className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
