import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import CursorGlow from "@/components/CursorGlow";
import { SITE_URL, playStoreUrl } from "@/lib/links";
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
    "Fast, natural AI voice assistant for Android. Replace your default voice assistant, talk hands-free in Car Mode, run on-device actions, and start instantly in Free Guest Mode.",
  keywords: [
    "AI voice assistant Android",
    "hands-free AI assistant",
    "replace Google Assistant",
    "Car Mode AI voice",
    "Bluetooth voice assistant",
    "free AI voice app Android",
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
      "Natural HD voices, Bluetooth Car Mode, on-device actions, and instant Free Guest Mode — built natively for Android.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strawberry — Hands-Free AI Voice Assistant for Android",
    description:
      "Natural HD voices, Bluetooth Car Mode, on-device actions, and instant Free Guest Mode — built natively for Android.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Strawberry: AI Voice Assistant",
  operatingSystem: "Android 8.0+",
  applicationCategory: "ProductivityApplication",
  url: SITE_URL,
  downloadUrl: playStoreUrl("jsonld"),
  installUrl: playStoreUrl("jsonld"),
  softwareVersion: "2.0.2",
  description:
    "Hands-free AI voice assistant for Android with natural HD streaming voices, Bluetooth Car Mode, on-device voice actions, photo Q&A, and instant Free Guest Mode.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  screenshot: [
    `${SITE_URL}/screens/home.png`,
    `${SITE_URL}/screens/reply.png`,
    `${SITE_URL}/screens/settings.png`,
  ],
  featureList: [
    "Instant Free Guest Mode with no account required",
    "46 natural HD streaming voices with speed control",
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
            gtag('config', 'G-N8MN9JKYP3');
          `}
        </Script>
      </head>
      <body className={`${manrope.variable} antialiased bg-black text-[#FAFAFA]`}>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
