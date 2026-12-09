import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { firm } from "@/lib/site";

export const alt = `Contact ${firm.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Contact us",
    title: "Let's talk about your *matter*",
    subtitle: `Bilal Tower, Circular Road, Peshawar. ${firm.hours}.`,
    colors: ["#10b981", "#14b8a6", "#7c4dff"],
    photo: "/team/shaheen-shah.jpg",
    caption: "Peshawar · Pakistan",
  });
}
