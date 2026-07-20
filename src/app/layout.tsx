import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TITANIUM.AI — We Build The Software For PC Shops",
  description:
    "The only digital setup made for local PC shops. Get a professional website that syncs your stock automatically and helps you sell across India.",
  keywords: [
    "PC shop software",
    "hardware store website",
    "PC components India",
    "gaming shop online",
    "stock sync software",
  ],
  authors: [{ name: "Titanium Digital" }],
  openGraph: {
    title: "TITANIUM.AI — We Build The Software For PC Shops",
    description:
      "The only digital setup made for local PC shops. Get a professional website that syncs your stock automatically and helps you sell across India.",
    type: "website",
    locale: "en_IN",
    siteName: "TITANIUM.AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "TITANIUM.AI — We Build The Software For PC Shops",
    description:
      "The only digital setup made for local PC shops. Get a professional website that syncs your stock automatically and helps you sell across India.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://titanium.ai",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${barlow.variable}`}
    >
      <body className="antialiased bg-white font-sans text-zinc-900 overflow-x-hidden min-h-screen w-full">
        {children}
      </body>
    </html>
  );
}
