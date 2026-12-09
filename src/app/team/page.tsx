import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { team } from "@/lib/site";
import { ArrowRight } from "@/components/icons";
import { CtaBand, Monogram, PageHero } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Our Team",
  description:
    "Meet the regulatory specialists of Muntaha Law Consultants — representing clients before DRAP, Drug Courts and Provincial Quality Control Boards nationwide.",
  path: "/team",
});

export default function TeamPage() {
  const [founder, ...rest] = team;
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title={<>Experienced advocates, <em className="text-brand-300">unified purpose</em></>}
        intro="A focused team of regulatory specialists representing clients before DRAP, Drug Courts and Provincial Quality Control Boards nationwide."
        crumbs={[{ href: "/team", label: "Our Team" }]}
      />

      {/* Founder feature */}
      <section className="py-14 sm:py-28">
        <div className="container-x">
          <Link href={`/team/${founder.slug}`} data-reveal className="card group grid overflow-hidden lg:grid-cols-12">
            <div className="relative aspect-[4/5] lg:col-span-5 lg:aspect-auto lg:min-h-[34rem]">
              <Image src={founder.photo!} alt={`${founder.name}, ${founder.role}`} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <p className="eyebrow">Founder</p>
              <h2 className="display mt-5 text-5xl text-ink-900 sm:text-6xl">{founder.name}</h2>
              <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand-700">{founder.role} · {founder.focus.split("·")[1]?.trim()}</p>
              <p className="mt-8 text-[1.05rem] leading-relaxed text-stone-text">{founder.bio[0]}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {founder.expertise.map((e) => (
                  <span key={e} className="rounded-full bg-lilac px-4 py-2 text-xs font-medium text-ink-700">{e}</span>
                ))}
              </div>
              <span className="mt-10 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                Read full profile <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {rest.map((m, i) => (
              <Link key={m.slug} href={`/team/${m.slug}`} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="card group grid grid-cols-[7.5rem_1fr] overflow-hidden md:block">
                <div className="relative overflow-hidden md:aspect-[5/4]">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-top" />
                  ) : (
                    <Monogram name={m.name} accent={m.accent} className="h-full w-full transition duration-700 group-hover:scale-[1.04]" />
                  )}
                </div>
                <div className="p-5 md:p-8">
                  <h2 className="font-serif text-2xl md:text-[1.9rem] text-ink-900 transition group-hover:text-brand-700">{m.name}</h2>
                  <p className="mt-1 text-sm text-ink-700 md:text-base">{m.role}</p>
                  <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">{m.focus}</p>
                  <p className="mt-5 line-clamp-3 text-sm leading-relaxed max-md:hidden text-stone-text">{m.bio[0]}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] md:mt-6 font-semibold uppercase tracking-[0.18em] text-ink-900">
                    Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
