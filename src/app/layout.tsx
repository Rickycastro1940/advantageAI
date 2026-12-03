import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const viewport: Viewport = { themeColor: "#141816" };

export const metadata: Metadata = {
  appleWebApp: { capable: true, title: site.shortName },
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | AI Engineering & Media Production`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} | AI Engineering & Media Production`,
    description: site.description,
    images: [{ url: "/images/miramar-listing.png", alt: "Illustrative South Florida home from the Advantage AI Solutions listing workflow" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  description: site.description,
  founder: { "@type": "Person", name: site.founder, sameAs: site.linkedin },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: "US",
  },
  areaServed: ["South Florida", "Broward County", "Miami-Dade County", "United States"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <div className="sticky top-0 z-40">
          <div className="announce-bar">
            Based in <strong>{site.location.city}, {site.location.region}</strong>
            {" · "}An engineer replies within one business day
            {" · "}
            <Link href="/contact">Request an AI Consultation</Link>
          </div>
          <Header />
        </div>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
