import {
  getPackageNameFromPriceId,
  getAmountInCentsFromPriceId,
  isPreDefinedAmount,
  getPriceIdForAmount
} from '@/util/stripe/price-id-utilities'

import { env } from '@/env'
import { describe, it, expect } from 'vitest'

describe('Price ID utilities', () => {
  it('returns correct package name for price ID', () => {
    expect(getPackageNameFromPriceId(env.NEXT_PUBLIC_PRICE_ID_SUPORTER)).toBe('Suporter')
    expect(getPackageNameFromPriceId(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN)).toBe('Super Fan')
    expect(getPackageNameFromPriceId(env.NEXT_PUBLIC_PRICE_ID_CAMPION)).toBe('Campion')
    expect(getPackageNameFromPriceId('non_existent_id')).toBe('Susținere personalizată')
  })

  it('returns correct amount in cents for price ID', () => {
    expect(getAmountInCentsFromPriceId(env.NEXT_PUBLIC_PRICE_ID_SUPORTER)).toBe(1000)
    expect(getAmountInCentsFromPriceId(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN)).toBe(3000)
    expect(getAmountInCentsFromPriceId(env.NEXT_PUBLIC_PRICE_ID_CAMPION)).toBe(5000)
    expect(getAmountInCentsFromPriceId('non_existent_id')).toBe(0)
  })

  it('returns correct price ID for amount', () => {
    expect(getPriceIdForAmount(10)).toBe(env.NEXT_PUBLIC_PRICE_ID_SUPORTER)
    expect(getPriceIdForAmount(30)).toBe(env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN)
    expect(getPriceIdForAmount(50)).toBe(env.NEXT_PUBLIC_PRICE_ID_CAMPION)
    expect(getPriceIdForAmount(25)).toBe('')
  })

  it('correctly identifies predefined amounts', () => {
    expect(isPreDefinedAmount(10)).toBe(true)
    expect(isPreDefinedAmount(30)).toBe(true)
    expect(isPreDefinedAmount(50)).toBe(true)
    expect(isPreDefinedAmount(25)).toBe(false)
    expect(isPreDefinedAmount(0)).toBe(false)
  })
})
