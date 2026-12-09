import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function LegalPage({ title, href, intro, children }: { title: string; href: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={intro} crumbs={[{ href, label: title }]} />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl space-y-10 text-[1.02rem] leading-[1.85] text-stone-text [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-forest-900 [&_a]:font-medium [&_a]:text-gold-700 [&_a]:underline-offset-4 hover:[&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
