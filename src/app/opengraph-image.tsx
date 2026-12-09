import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm } from "@/lib/site";

export const alt = `${firm.name}: pharmaceutical and regulatory lawyers in Peshawar, Pakistan, since ${firm.founded}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Pharmaceutical & Regulatory Law",
    title: "Counsel for a *regulated* industry",
    subtitle: "DRAP, Drug Courts and Quality Control Boards: trusted advocacy since 2003.",
    photo: "/team/shaheen-shah.jpg",
    caption: "Shahin Shah · Advocate High Court",
  });
}
