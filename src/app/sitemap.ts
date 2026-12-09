import type { MetadataRoute } from "next";
import { practiceAreas, team } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/practice-areas", "/team", "/contact", "/disclaimer", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...practiceAreas.map((p) => ({ url: `${siteUrl}/practice-areas/${p.slug}`, priority: 0.9 })),
    ...team.map((m) => ({ url: `${siteUrl}/team/${m.slug}`, priority: 0.6 })),
  ];
}
