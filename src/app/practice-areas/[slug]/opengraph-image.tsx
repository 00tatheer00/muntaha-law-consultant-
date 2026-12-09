import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm, practiceAreas } from "@/lib/site";

export const alt = `Practice area at ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return practiceAreas.map((x) => ({ slug: x.slug }));
}

const palettes: Record<string, string[]> = {
  pharmaceutical: ["#8b5cf6", "#6366f1", "#3b82f6"],
  nutraceuticals: ["#fbbf24", "#f97316", "#f43f5e"],
  herbal: ["#34d399", "#14b8a6", "#06b6d4"],
  homeopathic: ["#38bdf8", "#3b82f6", "#6366f1"],
  drap: ["#d946ef", "#ec4899", "#f43f5e"],
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = practiceAreas.find((x) => x.slug === slug) ?? practiceAreas[0];
  return renderOg({
    eyebrow: `Practice area ${p.number}`,
    title: p.title,
    subtitle: p.short,
    colors: palettes[p.slug],
    badge: p.number,
    caption: "Muntaha Law Consultants",
  });
}
