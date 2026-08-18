import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import PageTransition from "@/components/motion/PageTransition";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maplecode — AI-Native Engineering for Enterprise Transformation",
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
    "Maplecode is an engineering partner for AI-native software, cloud modernization, cybersecurity, and data platforms — senior teams that take ownership of the hard parts and hand back systems your own engineers can run.",
  keywords: [
    "Maplecode",
    "AI Engineering",
    "Enterprise Software",
    "Cloud Services",
    "Digital Transformation",
    "IT Consulting",
    "Software Development",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.maplecode.com",
    siteName: "Maplecode",
    title: "Maplecode — AI-Native Engineering for Enterprise Transformation",
    description:
      "Engineering partner for AI-native software, cloud modernization and data platforms. Senior teams, documented handover, systems you can run without us.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maplecode — AI-Native Engineering",
    description:
      "Engineering partner for AI-native software, cloud modernization and data platforms.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* TODO: analytics. The container that used to load here, GTM-WC82ML5,
            belongs to the site this content was inherited from — every visit was
            reporting into their property, and any tag they added to it ran here.
            Removed. Add Maplecode's own container id before relying on analytics. */}
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Global gradient used by stroke="url(#brandGrad)" icons */}
        <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
          <defs>
            <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#337BFF" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>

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
              url: "https://www.maplecode.com",
              description:
                "Engineering partner for AI-native software, cloud modernization, cybersecurity and data platforms.",
              // No foundingDate. The inherited value claimed 1998, which is the
              // prior entity's history, not Maplecode's. Add one only when it is
              // Maplecode's own incorporation date.
              address: [
                { "@type": "PostalAddress", addressRegion: "California", addressCountry: "US" },
                { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
