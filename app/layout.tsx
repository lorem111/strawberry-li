import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import CursorGlow from "@/components/CursorGlow";
import SiteAnalyticsEvents from "@/components/SiteAnalyticsEvents";
import { PUBLISHED_ANDROID_VERSION, SITE_URL, playStoreUrl } from "@/lib/links";
import { PRO_PLAN } from "@/lib/plans";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Strawberry — Hands-Free AI Voice Assistant for Android",
    template: "%s | Strawberry",
  },
  description:
    "Fast, natural AI voice assistant for Android. Replace your default voice assistant, talk hands-free in Car Mode, run on-device actions, start free without an account, or upgrade to Strawberry Pro.",
  keywords: [
    "AI voice assistant Android",
    "hands-free AI assistant",
    "replace Google Assistant",
    "Car Mode AI voice",
    "Bluetooth voice assistant",
    "free AI voice app Android",
    "Strawberry Pro",
    "Strawberry voice assistant",
  ],
  authors: [{ name: "Strawberry" }],
  creator: "Strawberry",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "k3qoM14-RPYOrt4PBn-eyAvvk08Ns6cwmxrGrb1Q73c",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Strawberry",
    title: "Strawberry — Hands-Free AI Voice Assistant for Android",
    description:
      "Natural HD voices, Bluetooth Car Mode, on-device actions, instant Free Guest Mode, and Strawberry Pro — built natively for Android.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Strawberry — Hands-Free AI Voice Assistant for Android",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strawberry — Hands-Free AI Voice Assistant for Android",
    description:
      "Natural HD voices, Bluetooth Car Mode, on-device actions, instant Free Guest Mode, and Strawberry Pro — built natively for Android.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#app`,
  name: "Strawberry: AI Voice Assistant",
  operatingSystem: "Android 8.0+",
  applicationCategory: "ProductivityApplication",
  url: SITE_URL,
  downloadUrl: playStoreUrl({
    source: "strawberry_li",
    medium: "jsonld",
    campaign: "website",
  }),
  installUrl: playStoreUrl({
    source: "strawberry_li",
    medium: "jsonld",
    campaign: "website",
  }),
  softwareVersion: PUBLISHED_ANDROID_VERSION,
  description:
    "Hands-free AI voice assistant for Android with natural HD streaming voices, Bluetooth Car Mode, on-device voice actions, photo Q&A, instant Free Guest Mode, and Strawberry Pro.",
  offers: [
    {
      "@type": "Offer",
      name: "Strawberry Free",
      price: "0",
      priceCurrency: "EUR",
      url: `${SITE_URL}/download`,
    },
    {
      "@type": "Offer",
      name: PRO_PLAN.name,
      price: PRO_PLAN.price,
      priceCurrency: PRO_PLAN.currency,
      url: `${SITE_URL}/pro`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: PRO_PLAN.price,
        priceCurrency: PRO_PLAN.currency,
        billingDuration: "P1M",
      },
    },
  ],
  screenshot: [
    `${SITE_URL}/screens/home.png`,
    `${SITE_URL}/screens/reply.png`,
    `${SITE_URL}/screens/settings.png`,
  ],
  featureList: [
    "Instant Free Guest Mode with no account required",
    "46 natural HD streaming voices with speed control",
    "Strawberry Pro: 15× HD streaming voice, flagship Pro AI, and live web search",
    "Bluetooth Car Mode for hands-free driving",
    "Set as Android default digital assistant",
    "On-device timers, alarms, navigation, media and app launch",
    "Pure black OLED interface with Home Widget and Quick Settings tile",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8TWQ495DE6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8TWQ495DE6');
          `}
        </Script>
      </head>
      <body className={`${manrope.variable} antialiased bg-black text-[#FAFAFA]`}>
        <CursorGlow />
        <SiteAnalyticsEvents />
        {children}
      </body>
    </html>
  );
}
