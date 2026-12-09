import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { team } from "@/lib/site";
import { ArrowRight } from "@/components/icons";
import { InquiryForm } from "@/components/inquiry-form";
import { CtaBand, Monogram, PageHero } from "@/components/ui";

export function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  if (!m) return {};
  return pageMeta({ title: `${m.name} — ${m.role}`, description: m.bio[0], path: `/team/${m.slug}` });
}

export default async function TeamMemberPage({ params }: PageProps<"/team/[slug]">) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  if (!m) notFound();
  const others = team.filter((x) => x.slug !== m.slug);

  return (
    <>
      <PageHero
        eyebrow={m.focus}
        title={m.name}
        intro={m.role}
        crumbs={[
          { href: "/team", label: "Our Team" },
          { href: `/team/${m.slug}`, label: m.name },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-32">
              <div className="arch relative aspect-[4/5] overflow-hidden" data-reveal>
                {m.photo ? (
                  <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill priority sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-top" />
                ) : (
                  <Monogram name={m.name} accent={m.accent} className="h-full w-full" />
                )}
              </div>
              <div className="rounded-2xl border border-ink-900/10 p-6" data-reveal>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brand-700">Areas of expertise</p>
                <ul className="mt-5 space-y-3">
                  {m.expertise.map((e) => (
                    <li key={e} className="flex items-center gap-3 text-ink-800">
                      <span className="h-1.5 w-1.5 rotate-45 bg-brand-500" /> {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p className="eyebrow" data-reveal>Biography</p>
            <div className="mt-8" data-reveal>
              <p className="font-serif text-[1.75rem] leading-snug text-ink-900 sm:text-[2rem]">{m.bio[0]}</p>
              {m.bio.slice(1).map((para) => (
                <p key={para} className="mt-6 text-[1.05rem] leading-[1.85] text-stone-text">{para}</p>
              ))}
            </div>

            <div className="card mt-16 p-8 sm:p-10" data-reveal>
              <p className="eyebrow">Contact us</p>
              <h2 className="mt-4 font-serif text-3xl text-ink-900">Schedule a confidential consultation</h2>
              <p className="mb-8 mt-3 text-sm leading-relaxed text-stone-text">Tell us briefly about your matter and {m.slug === team[0].slug ? "Mr. Shah" : "our team"} will be in touch within one business day.</p>
              <InquiryForm source={`/team/${m.slug}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lilac py-20 sm:py-24">
        <div className="container-x">
          <p className="eyebrow" data-reveal>Other team members</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/team/${o.slug}`} data-reveal className="card group flex items-center gap-5 p-5 transition hover:border-brand-500/40">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                  {o.photo ? (
                    <Image src={o.photo} alt="" fill sizes="80px" className="object-cover object-top" />
                  ) : (
                    <Monogram name={o.name} accent={o.accent} className="h-full w-full [&_span]:!text-xl" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl text-ink-900 transition group-hover:text-brand-700">{o.name}</h3>
                  <p className="text-sm text-stone-text">{o.role}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-700 transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
