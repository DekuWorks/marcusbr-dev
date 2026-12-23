/**
 * @fileoverview Root layout — fonts, metadata, provider tree.
 *
 * Wraps all pages with analytics and three context providers:
 * EffectsPreference → LiquidInteraction → CommandPalette.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";
import { buildRootJsonLd, SITE_DESCRIPTION } from "@/lib/seo";
import { EffectsPreferenceProvider } from "@/hooks/useEffectsPreference";
import { LiquidInteractionProvider } from "@/hooks/useLiquidInteraction";
import { CommandPaletteProvider } from "@/hooks/useCommandPalette";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | ${SITE.title}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Marcus Brown",
    SITE.name,
    "STEM Engineer",
    "Senior Full-Stack Developer",
    "AI Engineer",
    "SaaS Developer",
    "React Developer",
    "Next.js Developer",
    "Flutter Developer",
    "Mobile Application Developer",
    "React Native Developer",
    "Supabase",
    "Gen AI",
    "Prompt Engineering",
    ".NET Developer",
    "DekuWorks",
    "marcusbr.dev",
    "Available for hire",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: `${SITE.name} | ${SITE.title}`,
    description: SITE_DESCRIPTION,
    url: SITE.url,
    siteName: `${SITE.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/marcus-brown.jpg",
        width: 576,
        height: 1024,
        alt: `${SITE.name} — ${SITE.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.title}`,
    description: SITE_DESCRIPTION,
    images: ["/marcus-brown.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = buildRootJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <meta name="theme-color" content="#050807" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="min-h-full bg-background text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        <EffectsPreferenceProvider>
          <LiquidInteractionProvider>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </LiquidInteractionProvider>
        </EffectsPreferenceProvider>
      </body>
    </html>
  );
}
