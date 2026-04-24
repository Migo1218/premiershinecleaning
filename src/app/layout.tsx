import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = "https://www.premiershinecleaningservices.ca";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Premier Shine Cleaning Services | Professional Cleaning in Toronto & GTA",
    template: "%s | Premier Shine Cleaning Services",
  },
  description:
    "Premier Shine Cleaning Services offers professional, bonded & insured residential and commercial cleaning across 30+ cities in the Greater Toronto Area. Eco-friendly products. Satisfaction guaranteed. Book online today.",
  keywords: [
    "cleaning services Toronto",
    "house cleaning GTA",
    "residential cleaning Vaughan",
    "commercial cleaning Mississauga",
    "move in move out cleaning",
    "Airbnb cleaning Toronto",
    "eco friendly cleaning services",
    "post construction cleaning GTA",
    "bonded insured cleaning company",
    "Premier Shine Cleaning",
  ],
  authors: [{ name: "Premier Shine Cleaning Services" }],
  creator: "Premier Shine Cleaning Services",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Premier Shine Cleaning Services",
    title: "Premier Shine Cleaning Services | Professional Cleaning in Toronto & GTA",
    description:
      "Professional, bonded & insured cleaning services across 30+ cities in the Greater Toronto Area. Residential, commercial & specialty cleaning.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Premier Shine Cleaning Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premier Shine Cleaning Services",
    description: "Professional cleaning services across the Greater Toronto Area.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
