import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { firm, practiceAreas, whatsappLink } from "@/lib/site";
import { inquirySubjects } from "@/lib/inquiry";
import { ArrowRight, Check, Clock, WhatsApp, practiceIcon } from "@/components/icons";
import { InquiryForm } from "@/components/inquiry-form";
import { CtaBand, PageHero } from "@/components/ui";

export function generateStaticParams() {
  return practiceAreas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practice-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = practiceAreas.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.summary, path: `/practice-areas/${p.slug}` });
}

export default async function PracticeAreaPage({ params }: PageProps<"/practice-areas/[slug]">) {
  const { slug } = await params;
  const p = practiceAreas.find((x) => x.slug === slug);
  if (!p) notFound();

  const Icon = practiceIcon[p.icon];
  const related = practiceAreas.filter((x) => x.slug !== p.slug);
  const subject = inquirySubjects.find((s) => s === p.title) ?? "General Inquiry";

  return (
    <>
      <PageHero
        eyebrow={`Practice Area ${p.number}`}
        title={p.title}
        intro={p.summary}
        crumbs={[
          { href: "/practice-areas", label: "Practice Areas" },
          { href: `/practice-areas/${p.slug}`, label: p.title },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4" data-reveal>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${p.accent}`}><Icon className="h-6 w-6" /></span>
              <p className="eyebrow">Overview</p>
            </div>
            <p className="mt-8 font-serif text-[1.75rem] leading-snug text-ink-900 sm:text-[2rem]" data-reveal>{p.overview}</p>

            <h2 className="mt-16 font-serif text-3xl text-ink-900" data-reveal>Services &amp; capabilities</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {p.services.map((s, i) => (
                <li key={s} data-reveal style={{ "--reveal-delay": `${i * 50}ms` } as React.CSSProperties} className="flex gap-4 rounded-2xl border border-ink-900/[0.06] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br text-white ${p.accent}`}><Check className="h-4 w-4" /></span>
                  <span className="leading-snug text-ink-800">{s}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-16 font-serif text-3xl text-ink-900" data-reveal>Who we advise</h2>
            <div className="mt-6 flex flex-wrap gap-2.5" data-reveal>
              {p.clients.map((c) => (
                <span key={c} className="rounded-full border border-brand-500/15 bg-lilac px-5 py-2.5 text-ink-700">{c}</span>
              ))}
            </div>

            <div className={`relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-xl sm:p-10 ${p.accent}`} data-reveal="zoom">
              <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />
              <h2 className="relative font-serif text-3xl">Why clients choose us</h2>
              <p className="relative mt-4 leading-relaxed text-white/85">
                Led by {firm.principal}, a former Drug Court prosecutor, our team brings an understanding of enforcement from the inside — and over twenty years of defending and advising clients before DRAP, the Drug Courts and the Provincial Quality Control Boards.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-32">
              <div className="card p-8 sm:p-9" data-reveal>
                <p className="eyebrow">Contact us</p>
                <h2 className="mt-4 font-serif text-3xl text-ink-900">Discuss your matter</h2>
                <p className="mb-7 mt-3 text-sm leading-relaxed text-stone-text">Reach out to our team about your matter. We respond within one business day.</p>
                <InquiryForm compact defaultSubject={subject} source={`/practice-areas/${p.slug}`} />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink-900/10 p-6" data-reveal>
                <div className="flex items-center gap-3 text-sm text-stone-text">
                  <Clock className="h-5 w-5 text-brand-500" /> {firm.hours}
                </div>
                <a href={whatsappLink(`Hello, I have a question about ${p.title}.`)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-white">
                  <WhatsApp className="h-5 w-5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-lilac py-20 sm:py-24">
        <div className="container-x">
          <p className="eyebrow" data-reveal>Related practice areas</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => {
              const RIcon = practiceIcon[r.icon];
              return (
                <Link key={r.slug} href={`/practice-areas/${r.slug}`} data-reveal className="card lift group flex flex-col p-7">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${r.accent}`}><RIcon className="h-5 w-5" /></span>
                  <h3 className="mt-6 font-serif text-2xl text-ink-900">{r.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-text">{r.short}</p>
                  <ArrowRight className="mt-6 h-4 w-4 text-brand-700 transition group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
