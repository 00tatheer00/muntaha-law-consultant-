import type { MetadataRoute } from "next";
import { firm, practiceAreas, team } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/practice-areas", "/team", "/contact", "/disclaimer", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${firm.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...practiceAreas.map((p) => ({ url: `${firm.url}/practice-areas/${p.slug}`, priority: 0.9 })),
    ...team.map((m) => ({ url: `${firm.url}/team/${m.slug}`, priority: 0.6 })),
  ];
}
