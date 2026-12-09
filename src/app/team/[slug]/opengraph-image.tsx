import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm, team } from "@/lib/site";

export const alt = `Team member at ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return team.map((x) => ({ slug: x.slug }));
}

const palettes: Record<string, string[]> = {
  "shaheen-shah": ["#8b5cf6", "#d946ef", "#f97316"],
  "amna-raza": ["#d946ef", "#ec4899", "#f97316"],
  "hassan-malik": ["#6366f1", "#3b82f6", "#06b6d4"],
  "sara-khawaja": ["#10b981", "#14b8a6", "#0ea5e9"],
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug) ?? team[0];
  const initials = m.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return renderOg({
    eyebrow: m.role,
    title: m.name,
    subtitle: m.focus,
    colors: palettes[m.slug],
    photo: m.photo,
    badge: m.photo ? undefined : initials,
    caption: m.role,
  });
}
