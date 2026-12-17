import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { ConciergeProvider } from "@/components/ConciergeContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageFX } from "@/components/PageFX";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ConciergeDrawer } from "@/components/ConciergeDrawer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
  variable: "--font-montserrat",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  display: "swap",
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://helabellahevents.com"),
  title: {
    default: `${siteConfig.brand.name} | Abuja's Premier Event Architecture & Management`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Luxury wedding planning, corporate summits, and protocol-grade event production in Abuja, FCT, Nigeria.",
  openGraph: {
    title: `${siteConfig.brand.name} — Luxury Event Planning in Abuja`,
    description:
      "Curating moments with flawless precision. Weddings, corporate summits, and milestone celebrations in Abuja & beyond.",
    type: "website",
    locale: "en_NG",
    images: [{ url: "/images/celebration-3d.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — Abuja Event Architecture`,
    description:
      "Luxury wedding planning, corporate summits, and protocol-grade event production in Abuja.",
    images: ["/images/celebration-3d.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EventPlanner", "LocalBusiness"],
    name: siteConfig.brand.name,
    legalName: siteConfig.brand.legalName,
    telephone: siteConfig.brand.phone,
    email: siteConfig.brand.email,
    openingHours: "Mo-Sa 09:00-18:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A17 Mshel Estate, Teekay Street, Mshel Estate Lugbe",
      addressLocality: "Abuja",
      addressRegion: "FCT",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.brand.geo.latitude,
      longitude: siteConfig.brand.geo.longitude,
    },
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <ConciergeProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <PageFX />
            <Footer />
            <FloatingWhatsApp />
            <ConciergeDrawer />
          </ConciergeProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
