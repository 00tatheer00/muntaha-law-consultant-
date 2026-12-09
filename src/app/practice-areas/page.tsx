import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { practiceAreas } from "@/lib/site";
import { ArrowRight, Check, practiceIcon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Practice Areas",
  description:
    "Pharmaceutical, nutraceutical, herbal and homeopathic law, and full-spectrum DRAP representation — specialist regulatory counsel across Pakistan.",
  path: "/practice-areas",
});

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title={<>Specialist representation across <em className="text-brand-300">regulated</em> industries</>}
        intro="From pharmaceutical licensing to DRAP appellate proceedings — focused counsel at every stage of the regulatory lifecycle."
        crumbs={[{ href: "/practice-areas", label: "Practice Areas" }]}
      >
        <nav aria-label="Jump to practice area" className="mt-12 flex flex-wrap gap-2.5">
          {practiceAreas.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-ink-900/12 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-800 transition hover:border-ink-800 hover:bg-ink-800 hover:text-paper">
              {p.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="py-14 sm:py-28">
        <div className="container-x space-y-6">
          {practiceAreas.map((p) => {
            const Icon = practiceIcon[p.icon];
            return (
              <article id={p.slug} key={p.slug} data-reveal className="card lift group relative grid scroll-mt-32 gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-12">
                <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-5">
                    <span className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${p.accent}`}><Icon className="h-7 w-7" /></span>
                    <span className="font-serif text-6xl italic text-ink-900/10">{p.number}</span>
                  </div>
                  <h2 className="mt-8 font-serif text-4xl font-medium text-ink-900 sm:text-[2.6rem]">{p.title}</h2>
                  <p className="mt-5 leading-relaxed text-stone-text">{p.summary}</p>
                  <Link href={`/practice-areas/${p.slug}`} className="btn-primary mt-8">
                    View details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="lg:col-span-7 lg:border-l lg:border-ink-900/10 lg:pl-12">
                  <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brand-700">Services &amp; capabilities</h3>
                  <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                    {p.services.map((s) => (
                      <li key={s} className="flex gap-3 text-ink-800">
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br text-white ${p.accent}`}><Check className="h-3 w-3" /></span>
                        <span className="leading-snug">{s}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-10 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brand-700">Who we advise</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.clients.map((c) => (
                      <span key={c} className="rounded-full bg-lilac px-4 py-2 text-sm text-ink-700">{c}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
