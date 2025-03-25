import { beforeEach, vi } from 'vitest'

// Mock env variables
vi.mock('@/env', () => ({
  env: {
    HOST_NAME: 'http://localhost:3000',
    NEXT_PUBLIC_PRICE_ID_SUPORTER: 'price_suporter',
    NEXT_PUBLIC_PRICE_ID_SUPER_FAN: 'price_super_fan',
    NEXT_PUBLIC_PRICE_ID_CAMPION: 'price_campion'
  }
}))

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  redirect: vi.fn(),
  isRedirectError: vi.fn().mockImplementation((error) => {
    return error?.message?.includes('REDIRECT')
  }),
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn()
  })
}))

// Mock Stripe client
vi.mock('@/lib/stripe', () => ({
  stripe: {
    checkout: {
      sessions: {
        create: vi.fn().mockResolvedValue({
          id: 'cs_test_123',
          url: 'https://checkout.stripe.com/test-session'
        })
      }
    }
  }
}))

// Mock server action helper if you're using it
vi.mock('zsa-react', () => ({
  useServerAction: vi.fn().mockReturnValue({
    execute: vi.fn().mockImplementation(async () => ({
      url: 'https://checkout.stripe.com/test-session'
    })),
    isPending: false
  })
}))

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...(typeof actual === 'object' ? actual : {}),
    // @ts-ignore
    cache: (fn) => fn
  }
})

// Reset all mocks between tests
beforeEach(() => {
  vi.clearAllMocks()
})
