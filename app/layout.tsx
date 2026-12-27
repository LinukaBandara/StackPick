import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import SoftwareChrome from "@/components/university/SoftwareChrome";
import Footer from "@/components/Footer";
import BackNavigation from "@/components/BackNavigation";
import CookieConsent from "@/components/CookieConsent";
import AffiliateClickTracker from "@/components/AffiliateClickTracker";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";
const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3937927075789582";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "StackPick - Honest Software Comparisons for Small Businesses",
    template: "%s | StackPick",
  },
  description:
    "Independent, practical comparisons of business software for freelancers and small teams, focused on price, limits, fit and trade-offs.",
  openGraph: {
    type: "website",
    siteName: "StackPick",
    title: "StackPick - Honest Software Comparisons for Small Businesses",
    description:
      "Independent, practical comparisons of business software for freelancers and small teams.",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "StackPick — Software, without the noise" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  authors: [{ name: "StackPick Editorial" }],
  creator: "StackPick",
  publisher: "StackPick",
  icons: { icon: [{ url: "/favicon.svg?v=20261014", type: "image/svg+xml" }, { url: "/favicon.ico?v=20261014", type: "image/x-icon" }], apple: "/apple-touch-icon.png" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "StackPick",
  url: SITE_URL,
  description: "Independent, practical business software comparisons.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "StackPick",
  url: SITE_URL,
  description:
    "An independent software comparison publication. Vendor links currently go directly to providers; StackPick does not currently earn affiliate commissions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="impact-site-verification" content="8c133419-5f0c-490c-8b97-821b88a36fae" />
        {ADSENSE_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="font-sans bg-white text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-white px-4 py-2 rounded-card border border-borderc">
          Skip to content
        </a>
        <SoftwareChrome><Header /><BackNavigation /></SoftwareChrome>
        <main id="main" className="min-h-[calc(100svh-3.5rem)]">{children}</main>
        <SoftwareChrome><Footer /></SoftwareChrome>
        <AffiliateClickTracker />
        <CookieConsent />
      </body>
    </html>
  );
}
