import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";
import Script from "next/script";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
    default: "Seasia Infotech — AI-Native Engineering for Enterprise Transformation",
    template: "%s | Seasia Infotech",
  },
  description:
    "Seasia Infotech is a global IT services company with 25+ years of experience delivering AI-native engineering, cloud modernization, cybersecurity, and digital transformation for enterprises across 50+ countries.",
  keywords: [
    "Seasia Infotech",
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
    url: "https://www.seasiainfotech.com",
    siteName: "Seasia Infotech",
    title: "Seasia Infotech — AI-Native Engineering for Enterprise Transformation",
    description:
      "Global IT services company with 25+ years of experience. 500+ clients, 1200+ engineers, 50+ countries.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seasia Infotech — AI-Native Engineering",
    description:
      "Global IT services company with 25+ years of experience delivering enterprise transformation.",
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WC82ML5');`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WC82ML5"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
