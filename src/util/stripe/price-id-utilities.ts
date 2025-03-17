import { env } from '@/env'

/**
 * Maps Stripe price IDs to their corresponding amounts in EUR
 */
export const PRICE_ID_TO_AMOUNT: Record<string, number> = {
  [env.NEXT_PUBLIC_PRICE_ID_SUPORTER]: 10,
  [env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN]: 30,
  [env.NEXT_PUBLIC_PRICE_ID_CAMPION]: 50
}

/**
 * Gets the amount in EUR associated with a price ID
 */
export function getAmountFromPriceId(priceId: string): number {
  return PRICE_ID_TO_AMOUNT[priceId] || 0
}

/**
 * Gets the price ID for a specific amount if it matches a predefined package,
 * or returns empty string for custom amounts
 */
export function getPriceIdForAmount(amount: number): string {
  for (const [priceId, priceAmount] of Object.entries(PRICE_ID_TO_AMOUNT)) {
    if (priceAmount === amount) {
      return priceId
    }
  }
  return ''
}

/**
 * Determines whether an amount matches a predefined package amount
 */
export function isPreDefinedAmount(amount: number): boolean {
  return Object.values(PRICE_ID_TO_AMOUNT).includes(amount)
}
