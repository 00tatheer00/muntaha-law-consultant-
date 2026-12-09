import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm } from "@/lib/site";

export const alt = `The team at ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Our team",
    title: "The people behind *your case*",
    subtitle: "Advocates and advisors focused on pharmaceutical and regulatory law.",
    photo: "/team/shaheen-shah.jpg",
    caption: "Led by Shahin Shah",
  });
}
