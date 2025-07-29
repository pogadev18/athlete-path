import { beforeAll, afterAll, afterEach, describe, expect, it, vi } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'

import { generateStripeActionForCampaign } from '@/components/stripe/campaign-button/actions'

import { env } from '@/env'

// Mock dependencies before importing the module under test
vi.mock('server-only', () => ({}))

vi.mock('@/lib/actions', () => ({
  unauthenticatedAction: {
    createServerAction: () => ({
      input: () => ({
        // @ts-ignore
        handler: (fn) => async (args) => {
          try {
            return await fn({ input: args })
          } catch (error) {
            // This is likely what's happening in your real implementation
            if (error instanceof Error) {
              return [null, { code: 'ERROR', message: error.message }]
            }
            throw error
          }
        }
      })
    })
  }
}))

// Mock Stripe API
const server = setupServer(
  http.post('https://api.stripe.com/v1/checkout/sessions', () => {
    return HttpResponse.json({
      id: 'cs_test_123',
      url: 'https://checkout.stripe.com/test-session',
      object: 'checkout.session'
    })
  })
)

// Setup MSW server
beforeAll(() => server.listen())
afterEach(() => {
  server.resetHandlers()
  vi.clearAllMocks()
})
afterAll(() => server.close())

describe('generateStripeActionForCampaign', () => {
  it('creates session with predefined price ID', async () => {
    // When using a predefined price ID, your function should attempt to redirect
    // and with our mocked implementation, it will return a result
    const result = await generateStripeActionForCampaign({
      priceId: env.NEXT_PUBLIC_PRICE_ID_SUPORTER,
      athleteName: 'Test Athlete',
      athleteSport: 'Soccer',
      campaignId: 'test-id',
      athleteId: 'test-athlete-id'
    })

    // The function should succeed (not throw an error)
    expect(result[0]).not.toBeNull()
    expect(result[1]).toBeNull()
  })

  it('creates session with custom amount', async () => {
    const result = await generateStripeActionForCampaign({
      customAmount: '25',
      athleteName: 'Test Athlete',
      athleteSport: 'Soccer',
      campaignId: 'test-id',
      athleteId: 'test-athlete-id'
    })

    // The function should succeed
    expect(result[0]).not.toBeNull()
    expect(result[1]).toBeNull()
  })

  it('returns error for missing athlete name', async () => {
    const result = await generateStripeActionForCampaign({
      priceId: env.NEXT_PUBLIC_PRICE_ID_SUPORTER,
      athleteName: '',
      athleteSport: 'Soccer',

      campaignId: 'test-id',
      athleteId: 'test-athlete-id'
    })

    // Should return error structure
    expect(Array.isArray(result)).toBe(true)
    expect(result[0]).toBeNull()
    expect(result[1]).toHaveProperty('code', 'ERROR')
    expect(result[1]?.message).toContain('required')
  })

  it('returns error for missing payment information', async () => {
    const result = await generateStripeActionForCampaign({
      athleteName: 'Test Athlete',
      athleteSport: 'Soccer',
      campaignId: '',
      priceId: '',
      athleteId: 'test-athlete-id'
    })

    // Should return error structure
    expect(Array.isArray(result)).toBe(true)
    expect(result[0]).toBeNull()
    expect(result[1]).toHaveProperty('code', 'ERROR')
    expect(result[1]?.message).toContain('You need to provide either priceId or customAmount')
  })

  it('handles different custom amount scenarios', async () => {
    // Test with amount matching Suporter package
    const result1 = await generateStripeActionForCampaign({
      customAmount: '10', // Matches Suporter package
      athleteName: 'Test Athlete',
      athleteSport: 'Soccer',
      campaignId: 'test-id',
      athleteId: 'test-athlete-id'
    })
    expect(result1[0]).not.toBeNull()
    expect(result1[1]).toBeNull()

    // Test with invalid amount
    const result2 = await generateStripeActionForCampaign({
      customAmount: 'invalid',
      athleteName: 'Test Athlete',
      athleteSport: 'Soccer',
      campaignId: 'test-id',
      athleteId: 'test-athlete-id'
    })
    expect(result2[0]).toBeNull()
    expect(result2[1]).toHaveProperty('code', 'ERROR')
  })
})
