import '@/app/globals.css'
import 'fumadocs-ui/style.css'
import type { Metadata } from 'next'
import NextTopLoader from 'nextjs-toploader'
import { Toaster } from '@/components/ui/toaster'
import { cn } from '@/lib/utils'
import { ReactNode, Suspense } from 'react'
import { Providers } from '@/providers/providers'
// import { Footer } from '@/components/footer'
import { applicationName, appConfig } from '@/app-config'
import PostHogPageView from '@/components/posthog-page-view'
// import { ComingSoonFooter } from '@/app/(coming-soon)/footer'
// import { Header } from '@/app/_header/header'

import { Oswald, Roboto_Condensed } from 'next/font/google'
import { BreakpointOverlay } from '@/components/breakpoint-overlay'
import { Footer } from '@/components/footer'

const oswalad = Oswald({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-oswald'
})

const roboto = Roboto_Condensed({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto'
})

const { mode } = appConfig

export const metadata: Metadata = {
  title: applicationName,
  icons: [{ rel: 'icon', type: 'image/png', sizes: '48x48', url: '/favicon.ico' }],
  keywords:
    'athletes, sports, fans, community, social media, sports media, sports community, sports fans, sports athletes, sports social media, sports social network, sports social community, sports social platform, sports social network, sports social media platform, sports social media network',
  description: 'Connecting athletes and fans like never before.',
  openGraph:
    mode === 'comingSoon'
      ? {
          title: 'WDCStarterKit.com',
          description:
            "I'm building the ultimate next.js starter kit to help you hit the ground runnning on your next saas product.",
          url: 'https://wdcstarterkit.com',
          siteName: 'WDC StarterKit',
          type: 'website',
          images: [
            {
              url: 'https://wdcstarterkit.com/starterkitcard.png',
              secureUrl: 'https://wdcstarterkit.com/starterkitcard.png',
              width: 800,
              height: 418,
              alt: 'The WDC StarterKit social media card image'
            }
          ]
        }
      : undefined
}

/*
TODO:
- header
- copywriting
- texts (sizes, colors, etc) - make sure they're uniform
- newsletter footer
- favicon
- posthog analytics and events

*/

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${oswalad.variable} ${roboto.variable} !scroll-smooth`}>
      <body className={cn('min-h-screen antialiased')}>
        <Providers>
          <Suspense>
            <PostHogPageView />
          </Suspense>
          <NextTopLoader />
          <div className="flex flex-col w-full">
            {/* {appConfig.mode === 'live' && <Header />} */}
            <div>{children}</div>
            <Footer />
            {/* {appConfig.mode === 'comingSoon' ? <ComingSoonFooter /> : <Footer />} */}
          </div>
        </Providers>
        <Toaster />
        <BreakpointOverlay />
      </body>
    </html>
  )
}
