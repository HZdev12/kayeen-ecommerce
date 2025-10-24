import type React from "react"
import type { Metadata } from "next"
import { Cairo, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/lib/language-context"
import { SessionProvider } from "next-auth/react"
import { GoogleAnalytics } from "@/components/analytics/google-analytics"
import { FacebookPixel } from "@/components/analytics/facebook-pixel"
import { CookieConsent } from "@/components/cookie-consent"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" })

export const metadata: Metadata = {
  title: "Kayeen - Genouillères de Performance Premium | دعامات الركبة الاحترافية",
  description: "Découvrez nos genouillères haute performance pour le sport et la récupération au Maroc. Qualité médicale certifiée, livraison gratuite, garantie 30 jours.",
  keywords: "genouillère, genou, douleur, arthrose, sport, récupération, Maroc, Casablanca, Rabat, Marrakech",
  authors: [{ name: "Kayeen SARL" }],
  creator: "Kayeen SARL",
  publisher: "Kayeen SARL",
  generator: "Next.js",
  applicationName: "Kayeen",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: ["ar_MA"],
    url: "https://kayeen.ma",
    siteName: "Kayeen",
    title: "Kayeen - Genouillères de Performance Premium",
    description: "Découvrez nos genouillères haute performance pour le sport et la récupération au Maroc. Qualité médicale certifiée, livraison gratuite, garantie 30 jours.",
    images: [
      {
        url: "https://kayeen.ma/images/design-mode/genouillère.webp",
        width: 1200,
        height: 630,
        alt: "Genouillère KAYEEN Pro - Qualité médicale certifiée",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kayeen - Genouillères de Performance Premium",
    description: "Découvrez nos genouillères haute performance pour le sport et la récupération au Maroc.",
    images: ["https://kayeen.ma/images/design-mode/genouillère.webp"],
  },
  alternates: {
    canonical: "https://kayeen.ma",
    languages: {
      "fr-MA": "https://kayeen.ma",
      "ar-MA": "https://kayeen.ma?lang=ar",
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  category: "health",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable} font-sans antialiased`}>
        <SessionProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </SessionProvider>
        <GoogleAnalytics />
        <FacebookPixel />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
