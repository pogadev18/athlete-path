'use client'

import posthog from 'posthog-js'
import { PostHogProvider } from 'posthog-js/react'
import { ReactNode, useEffect, useState } from 'react'
import { RootProvider } from 'fumadocs-ui/provider'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { env } from '@/env'
import { CookieConsent } from '@/components/cookie-consent'
import { getPostHogConfig } from '@/lib/posthog'

// Constants for local storage
const CONSENT_KEY = 'analytics-consent'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
})

function initializePostHog() {
  const config = getPostHogConfig()

  if (config) {
    posthog.init(config.apiKey, {
      api_host: config.apiHost,
      capture_pageview: false,
      capture_pageleave: true,
      loaded: (posthog) => {
        // Enable debug mode for both local testing and development environment
        const isTestEnvironment = env.NEXT_PUBLIC_APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE

        if (isTestEnvironment) {
          posthog.debug()
          console.log(`PostHog initialized in ${env.NEXT_PUBLIC_APP_ENV} environment`, {
            testMode: Boolean(env.NEXT_PUBLIC_POSTHOG_TEST_MODE),
            environment: env.NEXT_PUBLIC_APP_ENV
          })
        }
      }
    })
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [showConsent, setShowConsent] = useState(false)
  const [hasConsent, setHasConsent] = useState(false)

  useEffect(() => {
    // Check for existing consent
    const consent = localStorage.getItem(CONSENT_KEY)

    if (consent === 'true') {
      setHasConsent(true)
      initializePostHog()
    } else if (consent === 'false') {
      setHasConsent(false)
    } else {
      // No previous choice, show consent banner
      setShowConsent(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'true')
    setHasConsent(true)
    setShowConsent(false)
    initializePostHog()
  }

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, 'true')
    setHasConsent(true)
    setShowConsent(false)
    // Optionally, you could call posthog.opt_out_capturing() here
    // if PostHog was previously initialized
  }

  return (
    <RootProvider>
      {/* IMPORTANT: Always provide the QueryClientProvider */}
      <QueryClientProvider client={queryClient}>
        {/* The modal will block interaction until a choice is made */}
        {showConsent && <CookieConsent onAccept={handleAccept} onDecline={handleDecline} />}

        {/* Only wrap with PostHogProvider if consent is given */}
        {hasConsent ? <PostHogProvider client={posthog}>{children}</PostHogProvider> : children}

        {/* Add React Query DevTools in development mode */}
        {process.env.NODE_ENV === 'development' && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </RootProvider>
  )
}
