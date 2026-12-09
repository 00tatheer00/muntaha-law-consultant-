import Image from "next/image";
import Link from "next/link";
import { firm, forums, practiceAreas, process, sectors, team, whatsappLink } from "@/lib/site";
import { ArrowRight, ArrowUpRight, Gavel, Landmark, Quote, Shield, WhatsApp, practiceIcon } from "@/components/icons";
import { SwipeHint, CtaBand, FaqList, Monogram, SectionHeading } from "@/components/ui";
import { Aurora, GradientRing, RiseWords, delay } from "@/components/motion";
import { CountUp } from "@/components/count-up";

const sectorColors = [
  "from-violet-500 to-indigo-500",
  "from-sky-400 to-blue-600",
  "from-fuchsia-500 to-pink-500",
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-teal-500",
  "from-cyan-400 to-sky-500",
];

export default function Home() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="glow-paper relative overflow-hidden">
        <Aurora soft />
        <div className="hairline-grid-light pointer-events-none absolute inset-0" />

        <div className="container-x relative grid items-center gap-16 pb-12 pt-28 sm:pt-36 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-44">
          <div className="lg:col-span-7">
            <p className="inline-flex animate-fade-in items-center gap-3 rounded-full border border-brand-500/20 bg-white/70 py-1.5 pl-2 pr-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-700 shadow-sm backdrop-blur">
              <span className="relative grid h-5 w-5 place-items-center">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Pharmaceutical &amp; Regulatory Law · Since {firm.founded}
            </p>
            <h1 className="display mt-8 text-[3.3rem] text-ink-900 sm:text-7xl lg:text-[5.9rem]">
              <RiseWords text="Trusted counsel for Pakistan's regulated industries." accent={["regulated"]} start={150} />
            </h1>
            <p className="mt-8 max-w-xl animate-fade-in text-lg leading-relaxed text-stone-text [animation-delay:700ms]">
              Dedicated representation before DRAP, the Drug Courts and Provincial Quality Control Boards — for pharmaceutical, nutraceutical, herbal and homeopathic enterprises.
            </p>
            <div className="mt-11 flex animate-fade-in flex-col gap-4 [animation-delay:850ms] sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Schedule a Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/practice-areas" className="btn-outline">Explore Practice Areas</Link>
            </div>
            <div className="mt-12 flex animate-fade-in items-center gap-4 [animation-delay:1000ms]">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full p-[2px]">
                <span className="ring-spin" aria-hidden="true" />
                <span className="relative block h-full w-full overflow-hidden rounded-full">
                  <Image src="/team/shaheen-shah.jpg" alt="" fill sizes="48px" className="object-cover object-top" />
                </span>
              </span>
              <p className="text-sm leading-relaxed text-stone-text">
                Led by <span className="font-semibold text-ink-900">{firm.principal}</span>, {firm.principalTitle}
                <br className="hidden sm:block" /> and former Drug Court Prosecutor
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[26rem] animate-fade-in [animation-delay:300ms] lg:col-span-5 lg:max-w-none">
            <div className="absolute -inset-10 rounded-full bg-gradient-to-br from-brand-400/30 via-fuchsia-400/20 to-amber-300/30 blur-3xl" aria-hidden="true" />
            <GradientRing className="aspect-[4/5] shadow-[0_50px_100px_-40px_rgba(90,37,208,0.6)]">
              <Image src="/team/shaheen-shah.jpg" alt={`${firm.principal}, ${firm.principalTitle}, founder of ${firm.name}`} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-center">
                <p className="font-serif text-3xl text-white">{firm.principal}</p>
                <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-brand-200">{firm.principalTitle} · Founder</p>
              </div>
            </GradientRing>
            <div className="absolute -left-6 top-1/4 hidden animate-float rounded-2xl border border-white bg-white/90 p-5 shadow-[0_25px_50px_-20px_rgba(60,40,160,0.45)] backdrop-blur sm:block lg:-left-16">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30"><Gavel className="h-5 w-5" /></span>
              <p className="mt-3 font-serif text-xl leading-tight text-ink-900">Former Drug Court<br />Prosecutor</p>
            </div>
            <div className="absolute -right-3 bottom-20 hidden animate-float-slow rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 px-6 py-5 text-white shadow-[0_25px_50px_-18px_rgba(249,115,22,0.6)] [animation-delay:-3s] sm:block lg:-right-10">
              <p className="font-serif text-4xl">20+</p>
              <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/85">Years of practice</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-x relative pb-20 lg:pb-24">
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white bg-white/75 shadow-[0_30px_70px_-40px_rgba(60,40,160,0.45)] backdrop-blur-xl lg:grid-cols-4" data-reveal>
            {[
              { k: <CountUp from={1980} to={firm.founded} />, v: "Year established", c: "from-violet-600 to-indigo-500" },
              { k: <CountUp to={20} suffix="+" />, v: "Years of focused practice", c: "from-fuchsia-600 to-pink-500" },
              { k: "Nationwide", v: "DRAP & Drug Court representation", c: "from-orange-500 to-amber-500" },
              { k: "Dual", v: "Prosecution & defence experience", c: "from-teal-500 to-emerald-500" },
            ].map((s) => (
              <div key={s.v} className="border-ink-900/[0.06] px-5 py-7 even:border-l sm:px-10 sm:py-10 [&:nth-child(n+3)]:border-t lg:border-l lg:first:border-l-0 lg:[&:nth-child(n+3)]:border-t-0">
                <dt className="sr-only">{s.v}</dt>
                <dd className={`bg-gradient-to-r bg-clip-text font-serif text-[1.8rem] text-transparent sm:text-5xl ${s.c}`}>{s.k}</dd>
                <dd className="mt-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-stone-text">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Forums marquee ───────────── */}
      <section aria-label="Forums we appear before" className="overflow-hidden py-4">
        <div className="-mx-4 -rotate-1 overflow-hidden bg-gradient-to-r from-brand-600 via-fuchsia-600 to-orange-500 py-6 shadow-[0_20px_50px_-25px_rgba(162,28,175,0.7)]">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...forums, ...forums].map((f, i) => (
            <span key={i} aria-hidden={i >= forums.length} className="flex items-center gap-12 font-serif text-xl italic text-white sm:text-2xl">
              {f}
              <span className="h-2 w-2 rotate-45 bg-white/80" />
            </span>
          ))}
        </div>
        </div>
      </section>

      {/* ───────────── Practice areas ───────────── */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Practice Areas" title={<>Focused counsel across <em className="text-gradient font-normal">regulated</em> sectors</>} />
            <p className="max-w-md text-[1.05rem] leading-relaxed text-stone-text" data-reveal="right">
              Specialised legal services tailored to the regulatory landscape of Pakistan&apos;s pharmaceutical and allied health industries.
            </p>
          </div>

          <SwipeHint />
          <div className="rail mt-4 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((p, i) => {
              const Icon = practiceIcon[p.icon];
              return (
                <Link
                  key={p.slug}
                  href={`/practice-areas/${p.slug}`}
                  data-reveal
                  style={delay(i * 80)}
                  className="card lift group relative flex flex-col overflow-hidden p-7 sm:p-10"
                >
                  <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
                  <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition duration-700 group-hover:opacity-40" style={{ background: p.glow }} />
                  <div className="relative flex items-start justify-between">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${p.accent}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-serif text-5xl italic text-ink-900/10">{p.number}</span>
                  </div>
                  <h3 className="relative mt-8 font-serif text-[1.9rem] font-medium leading-tight text-ink-900">{p.title}</h3>
                  <p className="relative mt-4 flex-1 leading-relaxed text-stone-text">{p.short}</p>
                  <span className="relative mt-8 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                    View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" />
                  </span>
                </Link>
              );
            })}
            <div data-reveal style={delay(420)} className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
              <Aurora />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 backdrop-blur"><Shield className="h-7 w-7 text-white" /></span>
                <h3 className="mt-8 font-serif text-[1.9rem] leading-tight">Not sure where your matter fits?</h3>
                <p className="mt-4 leading-relaxed text-white/70">Tell us what you are facing. We will identify the forum, the deadlines and the right strategy.</p>
              </div>
              <Link href="/contact" className="btn-primary relative mt-10 self-start">
                Speak with us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Founder ───────────── */}
      <section className="relative overflow-hidden bg-lilac py-16 sm:py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-fuchsia-300/25 blur-3xl" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5" data-reveal="left">
            <GradientRing className="aspect-[4/5]">
              <Image src="/team/shaheen-shah.jpg" alt={`${firm.principal}, ${firm.principalTitle}`} fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover object-top" />
            </GradientRing>
            <div className="absolute -bottom-6 -right-4 animate-float rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-600 px-8 py-6 text-white shadow-[0_30px_60px_-25px_rgba(162,28,175,0.7)] sm:-right-8">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-white/75">Established</p>
              <p className="mt-1 font-serif text-5xl">{firm.founded}</p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <SectionHeading eyebrow="About the Firm" title={<>Two decades of <em className="text-gradient font-normal">regulatory</em> expertise</>} />
            <div className="prose-firm mt-8" data-reveal>
              <p>
                With over two decades of experience, {firm.principal} established {firm.name} in {firm.founded} and has since built one of Pakistan&apos;s most focused legal practices in pharmaceutical and regulatory law.
              </p>
              <p>
                His career began as a Prosecutor in the Drug Court, giving him first-hand insight into regulatory enforcement and compliance standards in the pharmaceutical sector — knowledge that informs every matter the firm handles today.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Former Drug Court Prosecutor", "DRAP Registration Board", "Provincial Quality Control", "High Court Appellate Practice"].map((c, i) => (
                <li key={c} data-reveal style={delay(i * 70)} className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 px-4 py-3.5 text-sm font-medium text-ink-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${sectorColors[i]}`} /> {c}
                </li>
              ))}
            </ul>
            <figure className="relative mt-12 overflow-hidden rounded-3xl bg-white p-8 shadow-[0_24px_60px_-34px_rgba(60,40,160,0.35)]" data-reveal>
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-brand-500 via-fuchsia-500 to-amber-400" />
              <Quote className="h-8 w-8 text-fuchsia-500" />
              <blockquote className="mt-4 font-serif text-2xl italic leading-snug text-ink-900 sm:text-[1.7rem]">
                Having served on both sides of the courtroom — prosecution and defence — allows us to anticipate regulatory challenges before they arise and craft stronger, more strategic defences for our clients.
              </blockquote>
              <figcaption className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brand-700">— {firm.principal}, {firm.principalTitle}</figcaption>
            </figure>
            <Link href="/about" className="btn-ink mt-10" data-reveal>
              About the firm <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Approach ───────────── */}
      <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-24 lg:py-32">
        <Aurora />
        <div className="hairline-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading tone="light" eyebrow="How we work" title={<>A practice built on depth, <em className="text-gradient-cool font-normal">not breadth</em></>} intro="Measured expertise, institutional knowledge, and a record of advocacy before Pakistan's most consequential regulatory bodies." />
          <SwipeHint light />
          <ol className="rail relative mt-4 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
            <span className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300 opacity-50 lg:block" aria-hidden="true" />
            {process.map((s, i) => (
              <li key={s.step} data-reveal style={delay(i * 120)} className="group relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.08]">
                <span className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br font-serif text-2xl text-white shadow-lg transition duration-500 group-hover:scale-110 ${sectorColors[i]}`}>{s.step}</span>
                <h3 className="mt-8 font-serif text-2xl">{s.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Sectors ───────────── */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Who we represent" title={<>Trusted across the <em className="text-gradient font-normal">regulatory</em> lifecycle</>} intro="From pharmaceutical manufacturers to homeopathic clinics — we act for clients at every stage, from first registration to final appeal." />
              <div className="mt-10 flex items-center gap-4" data-reveal>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white shadow-lg shadow-emerald-500/30"><Landmark className="h-6 w-6" /></span>
                <p className="text-sm leading-relaxed text-stone-text">Every engagement is handled in strict confidence.</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
          <SwipeHint />
          <ul className="rail grid gap-5 md:grid-cols-2">
            {sectors.map((s, i) => (
              <li key={s.title} data-reveal="zoom" style={delay(i * 70)} className="card lift group relative overflow-hidden p-8">
                <span className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-15 transition duration-700 group-hover:scale-150 group-hover:opacity-25 ${sectorColors[i]}`} />
                <span className={`relative inline-block bg-gradient-to-r bg-clip-text text-[0.75rem] font-bold tracking-[0.2em] text-transparent ${sectorColors[i]}`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="relative mt-5 font-serif text-2xl text-ink-900">{s.title}</h3>
                <p className="relative mt-3 leading-relaxed text-stone-text">{s.text}</p>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Team ───────────── */}
      <section className="relative overflow-hidden bg-lilac py-16 sm:py-24 lg:py-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-300/30 blur-3xl" />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our Team" title={<>The people behind <em className="text-gradient font-normal">the practice</em></>} intro="A focused team of regulatory specialists — combining prosecution experience, DRAP expertise and dedicated advocacy." />
            <Link href="/team" className="btn-outline shrink-0 self-start lg:self-auto" data-reveal="right">
              Meet the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-16 sm:gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <Link key={m.slug} href={`/team/${m.slug}`} data-reveal style={delay(i * 90)} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow sm:rounded-3xl-[0_24px_50px_-30px_rgba(60,40,160,0.5)]">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.06]" />
                  ) : (
                    <Monogram name={m.name} accent={m.accent} className="h-full w-full transition duration-700 group-hover:scale-[1.06]" />
                  )}
                  <span className={`absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r transition duration-500 group-hover:scale-x-100 ${m.accent}`} />
                  <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-ink-900 opacity-0 shadow-lg transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl text-ink-900 transition group-hover:text-brand-700 sm:mt-6 sm:text-2xl">{m.name}</h3>
                <p className="mt-1 text-[0.8rem] text-ink-700 sm:text-sm">{m.role}</p>
                <p className={`mt-2 inline-block bg-gradient-to-r bg-clip-text text-[0.6rem] font-bold uppercase tracking-[0.14em] text-transparent sm:text-[0.66rem] sm:tracking-[0.18em] ${m.accent}`}>{m.focus}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Questions" title={<>Frequently <em className="text-gradient font-normal">asked</em></>} intro="Answers to common questions from new clients. For anything specific to your matter, please get in touch." />
              <a href={whatsappLink("Hello, I have a question.")} target="_blank" rel="noopener noreferrer" className="btn-outline mt-10" data-reveal>
                <WhatsApp className="h-4 w-4 text-emerald-500" /> Ask on WhatsApp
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
