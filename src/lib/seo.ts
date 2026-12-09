import type { Metadata } from "next";
import { firm } from "@/lib/site";

/** Page metadata with a matching link preview (Open Graph + Twitter). The preview image comes from the route's opengraph-image. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | ${firm.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: firm.name, locale: "en_PK", url: path, title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
