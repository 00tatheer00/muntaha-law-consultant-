import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm } from "@/lib/site";

export const alt = `About ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "About the firm",
    title: `Two decades of *trusted* counsel`,
    subtitle: "A specialist practice built on prosecution experience in Pakistan's Drug Courts.",
    photo: "/team/shaheen-shah.jpg",
    caption: `Established ${firm.founded}`,
  });
}
