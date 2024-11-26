import { env } from '@/env'
import type { PostHog } from 'posthog-js/react'

export const getPostHogConfig = () => {
  const APP_ENV = env.NEXT_PUBLIC_APP_ENV || 'local'

  // Default to not initializing PostHog
  if (APP_ENV === 'local' && !env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
    return null
  }

  const config = {
    // Production configuration
    production: {
      apiKey: env.NEXT_PUBLIC_POSTHOG_KEY,
      apiHost: env.NEXT_PUBLIC_POSTHOG_HOST
    },
    // Test configuration - separate project in posthog dashboard for testing
    test: {
      apiKey: env.NEXT_PUBLIC_POSTHOG_TEST_KEY,
      apiHost: env.NEXT_PUBLIC_POSTHOG_HOST
    }
  }

  // Use test config in development environment or when test mode is enabled
  if (APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
    return config.test
  }

  // Use production config in production
  if (APP_ENV === 'production') {
    return config.production
  }

  return null
}

type PostHogEventParams = {
  posthog: PostHog
  eventName: string
  properties?: Record<string, any>
}

export const testPostHogEvent = async ({ posthog, eventName, properties }: PostHogEventParams) => {
  const APP_ENV = env.NEXT_PUBLIC_APP_ENV || 'local'
  const isTestEnvironment = APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE

  // Only allow test events in development environment or when test mode is enabled
  if (!isTestEnvironment) {
    console.warn(
      'PostHog test utility should only be used in:',
      '- Local environment with NEXT_PUBLIC_POSTHOG_TEST_MODE=true',
      '- Railway development environment'
    )
    return
  }

  try {
    await posthog.capture(eventName, properties)
    console.log(`✓ PostHog test event sent [${APP_ENV}]: ${eventName}`, {
      environment: APP_ENV,
      properties
    })
  } catch (error) {
    console.error(`✗ PostHog test event failed [${APP_ENV}]: ${eventName}`, {
      environment: APP_ENV,
      error,
      properties
    })
  }
}
