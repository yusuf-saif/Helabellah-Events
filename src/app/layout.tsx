import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { ConciergeProvider } from "@/components/ConciergeContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ConciergeDrawer } from "@/components/ConciergeDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brand.name} | Abuja's Premier Event Architecture & Management`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Luxury wedding planning, corporate summits, diplomatic protocol, and bespoke event production in Abuja, FCT, Nigeria.",
  openGraph: {
    title: `${siteConfig.brand.name} — Luxury Event Planning in Abuja`,
    description:
      "Curating unforgettable moments with flawless precision. Weddings, corporate summits, and social celebrations in Abuja & beyond.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventPlanner",
    name: siteConfig.brand.name,
    legalName: siteConfig.brand.legalName,
    telephone: siteConfig.brand.phone,
    email: siteConfig.brand.email,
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
      className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConciergeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <ConciergeDrawer />
        </ConciergeProvider>
      </body>
    </html>
  );
}
