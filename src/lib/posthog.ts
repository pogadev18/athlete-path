import { env } from '@/env'
import type { PostHog } from 'posthog-js/react'
import posthog from 'posthog-js'

type PostHogEventParams = {
  posthog: PostHog
  eventName: string
  properties?: Record<string, any>
}

type EventProperties = Record<string, any> & {
  actionType?: string
  component?: string
  description?: string
}

// Constants
const CONSENT_KEY = 'analytics-consent'

export const getPostHogConfig = () => {
  const APP_ENV = env.NEXT_PUBLIC_APP_ENV || 'local'

  if (APP_ENV === 'local' && !env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
    return null
  }

  // just in case we have different env variables or configs. this can be improved to only one object
  const config = {
    production: {
      apiKey: env.NEXT_PUBLIC_POSTHOG_KEY,
      apiHost: env.NEXT_PUBLIC_POSTHOG_HOST
    },
    test: {
      apiKey: env.NEXT_PUBLIC_POSTHOG_KEY,
      apiHost: env.NEXT_PUBLIC_POSTHOG_HOST
    }
  }

  if (APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
    return config.test
  }

  if (APP_ENV === 'production') {
    return config.production
  }

  return null
}

export const testPostHogEvent = async ({ posthog, eventName, properties }: PostHogEventParams) => {
  const APP_ENV = env.NEXT_PUBLIC_APP_ENV || 'local'
  const isTestEnvironment = APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE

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

export const captureEvent = async (eventName: string, properties: EventProperties) => {
  // Check for consent
  const hasAnalyticsConsent = localStorage.getItem(CONSENT_KEY) === 'true'

  if (!hasAnalyticsConsent) {
    return
  }

  const APP_ENV = env.NEXT_PUBLIC_APP_ENV || 'local'
  const isTestEnvironment = APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE

  // Add common properties
  const enrichedProperties = {
    ...properties,
    environment: APP_ENV,
    timestamp: new Date().toISOString()
  }

  try {
    // Handle test environment
    if (isTestEnvironment) {
      await testPostHogEvent({
        posthog,
        eventName,
        properties: enrichedProperties
      })
    }

    // Capture the actual event in production
    posthog.capture(eventName, enrichedProperties)
  } catch (error) {
    console.error('Failed to capture event:', error)
  }
}
