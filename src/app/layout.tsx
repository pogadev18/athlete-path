import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import NextTopLoader from 'nextjs-toploader'
import { Toaster } from '@/components/ui/toaster'
import { cn } from '@/lib/utils'
import { ReactNode, Suspense } from 'react'
import { Providers } from '@/providers/providers'
import { applicationName, appConfig } from '@/app-config'
import PostHogPageView from '@/components/posthog-page-view'
import { Header } from '@/app/_header/header'
import localFont from 'next/font/local'

import { BreakpointOverlay } from '@/components/breakpoint-overlay'
import { Footer } from '@/components/footer'
import { BackToTopArrow } from './(landing)/back-to-top-arrow'

const funnel_sans = localFont({
  src: [{ path: '../../public/fonts/FunnelSans-VariableFont_wght.ttf' }],
  variable: '--font-funnel'
})

export const metadata: Metadata = {
  title: applicationName,
  icons: [{ rel: 'icon', type: 'image/png', sizes: '48x48', url: '/icon.svg' }],
  keywords:
    'athlete path, crowdfunding sportiv, finantare sportivi romania, platforma donații sport, susținere sportivi, burse sportive romania, dezvoltare cariera sportiva, mentori sport, fundraising sportiv, atlet romania, sponsorizare sportivi, comunitate sport romania, performanță sportivă, susținere atletism, sport de performanță, donații transparente, suport atleti, echipament sportiv, athlete development, sport crowdfunding romania, finantare sport, cariera sportiva, performanta atletica, suport nutrițional sportivi, psihologie sportiva, mentorat atleti, competitii sportive romania, investitie in sport, sustenabilitate sport, dezvoltare atletica, sport romania, sport profesionist, finantare transparenta, dezvoltare sportivi tineri, cariera sport profesionist, suporter sport romania',
  description:
    'Construim viitorul sportului românesc. Transformăm modul în care sportivii își ating potențialul maxim, prin crearea primului ecosistem, de tip crowdfunding, care unește suportul financiar cu dezvoltarea completă a carierei lor.',
  metadataBase: new URL('https://athletepath.pro'),
  authors: {
    name: 'Athlete Path',
    url: 'https://athletepath.pro'
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AthletePathRo',
    description: 'Construim viitorul sportului românesc.'
  },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    siteName: applicationName
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${funnel_sans.variable} !scroll-smooth`}>
      <body className={cn('min-h-screen antialiased')}>
        <Providers>
          <Suspense>
            <PostHogPageView />
          </Suspense>
          <NextTopLoader />
          <div className="flex flex-col w-full">
            {appConfig.mode === 'live' && <Header />}
            <div>
              {children}
              <BackToTopArrow />
            </div>
            {appConfig.mode === 'comingSoon' ? null : <Footer />}
          </div>
        </Providers>
        <Toaster />
        <BreakpointOverlay />
      </body>
    </html>
  )
}
