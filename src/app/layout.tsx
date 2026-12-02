import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const outfit = Inter({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Manrope({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: "City Adventures",
    template: "%s · City Adventures",
  },
  description: "Every city has a secret. Self-guided adventures for curious kids, families and grown-ups.",
  robots: process.env.SITE_INDEXABLE === "true" ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${outfit.variable} ${fraunces.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
