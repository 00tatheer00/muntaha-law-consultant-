import Link from "next/link";
import { practiceAreas } from "@/lib/site";
import { ArrowRight } from "@/components/icons";
import { Arches } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="glow-cream relative flex min-h-[85svh] items-center overflow-hidden pb-20 pt-40">
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <Arches className="pointer-events-none absolute -right-20 bottom-0 hidden h-[34rem] text-gold-500/35 lg:block" />
      <div className="container-x relative">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-6 max-w-3xl text-5xl text-forest-900 sm:text-7xl">
          This page could not be <em className="font-normal text-gold-700">found</em>.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone-text">
          The page you are looking for may have moved. Try one of the links below, or return to the homepage.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="btn-ink">Back to home <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/contact" className="btn-outline">Contact the firm</Link>
        </div>
        <ul className="mt-14 flex flex-wrap gap-2.5">
          {practiceAreas.map((p) => (
            <li key={p.slug}>
              <Link href={`/practice-areas/${p.slug}`} className="block rounded-full border border-forest-900/12 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-forest-800 transition hover:border-forest-800 hover:bg-forest-800 hover:text-cream">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
