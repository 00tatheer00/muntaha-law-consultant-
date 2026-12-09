import Link from "next/link";
import { practiceAreas } from "@/lib/site";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-ink-900 pb-20 pt-40 text-ivory">
      <div className="hairline-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute right-[-10rem] top-[-6rem] h-[36rem] w-[36rem] rounded-full bg-brass-500/10 blur-3xl" />
      <div className="container-x relative">
        <p className="eyebrow eyebrow-light">Error 404</p>
        <h1 className="display mt-6 max-w-3xl text-5xl sm:text-7xl">
          This page could not be <em className="text-brass-300">found</em>.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/65">
          The page you are looking for may have moved. Try one of the links below, or return to the homepage.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="btn-brass">Back to home <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/contact" className="btn-ghost-light">Contact the firm</Link>
        </div>
        <ul className="mt-14 flex flex-wrap gap-2.5">
          {practiceAreas.map((p) => (
            <li key={p.slug}>
              <Link href={`/practice-areas/${p.slug}`} className="block rounded-full border border-white/15 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ivory/70 transition hover:border-brass-400 hover:text-brass-300">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
