'use client'

import posthog from 'posthog-js'
import { PostHogProvider } from 'posthog-js/react'
import { ReactNode } from 'react'
import { env } from '@/env'
import { RootProvider } from 'fumadocs-ui/provider'

import { getPostHogConfig } from '@/lib/posthog'

if (typeof window !== 'undefined') {
  const config = getPostHogConfig()

  if (config) {
    posthog.init(config.apiKey, {
      api_host: config.apiHost,
      capture_pageview: false,
      capture_pageleave: true,
      loaded: (posthog) => {
        if (env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
          posthog.debug()
          console.log('PostHog initialized in test mode')
        }
      }
    })
  }
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <RootProvider>
      <PostHogProvider client={posthog}>{children}</PostHogProvider>
    </RootProvider>
  )
}
