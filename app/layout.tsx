import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import BackToTop from "@/components/BackToTop";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";
import TerminalChat from "@/components/TerminalChat";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fast Bulk URL Indexer | Boost SEO Ranking instantly",
  description: "Force Google to crawl and index your backlinks and new pages within 24 hours. The ultimate automated bulk indexing tool for SEO experts and bloggers.",
  keywords: ["Google indexing tool", "fast SEO indexer", "bulk URL indexing API", "website indexer software", "boost SEO ranking", "automated indexing", "fast crawling tool"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "FastIndex",
    "description": "Force Google to crawl and index your backlinks and new pages within 24 hours.",
    "applicationCategory": "SEO Tool",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "29.00",
      "priceCurrency": "USD"
    }
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <GoogleAnalytics />
        <ScrollProgressBar />
        <BackToTop />
        <CookieConsent />
        <TerminalChat />
        {children}
      </body>
    </html>
  );
}
