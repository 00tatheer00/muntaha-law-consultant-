import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm, practiceAreas } from "@/lib/site";

export const alt = `Practice areas of ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Practice areas",
    title: "Focused expertise, *end to end*",
    subtitle: practiceAreas.map((p) => p.title).join(" · "),
    badge: String(practiceAreas.length).padStart(2, "0"),
    caption: "Specialist practice areas",
  });
}
