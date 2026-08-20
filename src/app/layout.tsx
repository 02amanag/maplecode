import type { Metadata } from "next";
import { Source_Serif_4, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import PageTransition from "@/components/motion/PageTransition";

// Display. A calm optical-size serif that echoes the serif wordmark in the logo.
// Fraunces was tried first and read too much like a fashion masthead.
// See docs/BRAND-UI-REVAMP.md §2.2.
const sourceSerif = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maplecode.it.com"),
  title: {
    default: "Maplecode — software you can still run after we leave",
    template: "%s | Maplecode",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon_io/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
    other: [
      { rel: "icon", url: "/favicon_io/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/favicon_io/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  description:
    "Maplecode is a small senior engineering team. We build software, modernize what you already run, and hand it over with the runbooks and decision records your own engineers need to take it from there.",
  keywords: [
    "Maplecode",
    "software engineering",
    "legacy modernization",
    "cloud migration",
    "data platforms",
    "AI engineering",
    "quality engineering",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://maplecode.it.com",
    siteName: "Maplecode",
    title: "Maplecode — software you can still run after we leave",
    description:
      "A small senior engineering team. We build software, modernize what you already have, and hand it over documented — so your engineers can ship the next change without us.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maplecode — software you can still run after we leave",
    description:
      "A small senior engineering team. Built to be handed over, not held onto.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${publicSans.variable} ${plexMono.variable}`}
    >
      <head>
        {/* The scroll reveals below the fold are JavaScript-driven and render at
            opacity 0 on the server. Without this, a visitor with scripting off
            gets a page of blank sections. `@media (scripting: none)` is not
            reliable enough to be the only guard. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* TODO: analytics. The tag manager container that used to load here was
            the inherited one — every visit reported into the prior owner's property
            and ran whatever tags they had configured. Removed. Add Maplecode's own
            container id before relying on analytics. The retired id is recorded in
            docs/HANDOFF.md. */}
      </head>
      <body className="min-h-screen flex flex-col">
        <SmoothScroll>
          <Header />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Maplecode",
              url: "https://maplecode.it.com",
              description:
                "A small senior engineering team building, modernizing and handing over software systems.",
              // No founding year. The inherited value claimed a history that is the
              // prior entity's, not Maplecode's, and it survived four text sweeps by
              // hiding in this JSON-LD block. Add one only when it is Maplecode's own
              // incorporation date.
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "5822 Horton Street, Suite 101",
                  addressLocality: "Emeryville",
                  addressRegion: "CA",
                  postalCode: "94608",
                  addressCountry: "US",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "Meydan Grandstand, 2nd Floor, Nad Al Sheba",
                  addressLocality: "Dubai",
                  addressCountry: "AE",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "67 Hackney Rd",
                  addressLocality: "London",
                  postalCode: "E2 8ET",
                  addressCountry: "GB",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "17009, 102 Ave NW",
                  addressLocality: "Edmonton",
                  addressRegion: "AB",
                  postalCode: "T5S 1K7",
                  addressCountry: "CA",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "Suite 4010, 10 Hassall St",
                  addressLocality: "Parramatta",
                  addressRegion: "NSW",
                  postalCode: "2150",
                  addressCountry: "AU",
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
