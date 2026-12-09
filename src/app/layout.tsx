import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RevealRoot } from "@/components/reveal";
import { WhatsAppFloat } from "@/components/ui";
import { firm, fullAddress, practiceAreas } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${firm.name} | Pharmaceutical & Regulatory Lawyers in Pakistan`,
    template: `%s | ${firm.name}`,
  },
  description: firm.description,
  keywords: [
    "DRAP lawyer",
    "Drug Court lawyer Pakistan",
    "pharmaceutical lawyer Peshawar",
    "drug registration Pakistan",
    "nutraceutical law Pakistan",
    "herbal products law",
    "homeopathic law Pakistan",
    "Provincial Quality Control Board",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: firm.name,
    locale: "en_PK",
    url: "/",
    title: `${firm.name} | Pharmaceutical & Regulatory Lawyers in Pakistan`,
    description: firm.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${firm.name} | Pharmaceutical & Regulatory Lawyers in Pakistan`,
    description: firm.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#6a35f0",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: firm.name,
  url: firm.url,
  description: firm.description,
  foundingDate: String(firm.founded),
  email: firm.email,
  telephone: firm.whatsapp.replace(/\s/g, ""),
  image: `${siteUrl}/team/shaheen-shah.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${firm.address.line1}, ${firm.address.line2}`,
    addressLocality: firm.address.city,
    addressRegion: firm.address.region,
    addressCountry: "PK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: { "@type": "Country", name: "Pakistan" },
  founder: { "@type": "Person", name: firm.principal, jobTitle: firm.principalTitle },
  knowsAbout: practiceAreas.map((p) => p.title),
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] sm:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-500 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-950">
          Skip to content
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <RevealRoot />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
