import type { Metadata } from 'next'
import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'
import { AdminBar } from '@/components/AdminBar'
import { Providers } from '@/providers'
import { draftMode } from 'next/headers'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { LanguageProvider } from '@/contexts/LanguageContext'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers'
import config from '@/payload.config'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rabwet-amman.com'),
  title: 'ربوة عمّان للعقارات',
  description: 'ربوة عمّان للعقارات',
  authors: [{ name: 'ربوة عمّان للعقارات' }, { name: 'Rabwet Amman Real Estate' }],
  keywords: ['ربوة عمّان للعقارات', 'Rabwet Amman Real Estate', ' العقار', ' العقار'],
  openGraph: {
    title: 'ربوة عمّان للعقارات',
    description: 'ربوة عمّان للعقارات',
    url: 'https://rabwet-amman.com',
    siteName: 'ربوة عمّان للعقارات',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_R2_SERVER_URL}/images/logo/rabwet-amman-logo-dark.png`,
        width: 1920,
        height: 1160,
      },
    ],
    locale: 'ar',
    type: 'website',
    videos: [
      {
        url: `${process.env.NEXT_PUBLIC_R2_SERVER_URL}/videos/rabwet-amman-video-desktop.mp4`,
        width: 1920,
        height: 1160,
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  const payload = await getPayload({ config })
  const headers = await getHeaders()
  const { user } = await payload.auth({ headers })

  return (
    <html className={cn(GeistSans.variable, GeistMono.variable)} lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>ربوة عمّان | Rabwet Amman Real Estate</title>
        <meta
          name="description"
          content="خبراء التسويق العقاري في الأردن - بيع، شراء، إيجار، واستشارات عقارية متخصصة في عمّان. Real estate experts in Jordan - sales, purchase, rental, and consulting in Amman."
        />
        <meta name="author" content="Rabwet Amman Real Estate" />
        <meta
          name="keywords"
          content="عقارات عمان, شقق للبيع, فلل للبيع, عقارات للإيجار, real estate amman, apartments for sale jordan, villas for rent"
        />

        <meta property="og:title" content="ربوة عمّان للعقارات | Rabwet Amman Real Estate" />
        <meta
          property="og:description"
          content="خبراء التسويق العقاري في الأردن - بيع، شراء، إيجار، واستشارات عقارية"
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="ar_JO" />
        <meta property="og:locale:alternate" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ربوة عمّان للعقارات" />
        <meta name="twitter:description" content="خبراء التسويق العقاري في الأردن" />
        <link rel="canonical" href="https://rabwet-amman.com" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />
          <LanguageProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <div className="flex flex-col min-h-screen">
                <Header top={user ? 36 : 0} />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </TooltipProvider>
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  )
}
