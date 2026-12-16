import type { Metadata, Viewport } from "next";
import { Newsreader, Inter_Tight, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { BUSINESS } from "@/lib/constants";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const noto = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-noto-devanagari", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: `${BUSINESS.name} | Uttam Nagar, West Delhi`, template: `%s | ${BUSINESS.name}` },
  description: "Dr. Pandey's Dental Hospital in Deep Vihar, Vikas Nagar, Uttam Nagar, West Delhi. View clinic information, listed dental treatments, hours and contact details.",
  applicationName: BUSINESS.name,
  openGraph: {
    title: BUSINESS.name,
    description: "Dental hospital in Uttam Nagar, West Delhi.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EEE4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable} ${noto.variable}`}>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
