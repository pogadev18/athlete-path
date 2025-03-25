import { env } from '@/env'

// Map of price IDs to their corresponding amounts and names
export const PRICE_ID_MAPPINGS = {
  [env.NEXT_PUBLIC_PRICE_ID_SUPORTER]: {
    amount: 10,
    amountInCents: 1000,
    name: 'Suporter'
  },
  [env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN]: {
    amount: 30,
    amountInCents: 3000,
    name: 'Super Fan'
  },
  [env.NEXT_PUBLIC_PRICE_ID_CAMPION]: {
    amount: 50,
    amountInCents: 5000,
    name: 'Campion'
  }
}

/**
 * Gets the amount in EUR associated with a price ID
 */
export function getAmountFromPriceId(priceId: string): number {
  return PRICE_ID_MAPPINGS[priceId]?.amount || 0
}

/**
 * Gets the amount in cents associated with a price ID
 */
export function getAmountInCentsFromPriceId(priceId: string): number {
  return PRICE_ID_MAPPINGS[priceId]?.amountInCents || 0
}

/**
 * Gets the name of the package associated with a price ID
 */
export function getPackageNameFromPriceId(priceId: string): string {
  return PRICE_ID_MAPPINGS[priceId]?.name || 'Susținere personalizată'
}

/**
 * Gets the price ID for a specific amount if it matches a predefined package,
 * or returns empty string for custom amounts
 */
export function getPriceIdForAmount(amount: number): string {
  for (const [priceId, mapping] of Object.entries(PRICE_ID_MAPPINGS)) {
    if (mapping.amount === amount) {
      return priceId
    }
  }
  return ''
}

/**
 * Determines whether an amount matches a predefined package amount
 */
export function isPreDefinedAmount(amount: number): boolean {
  return Object.values(PRICE_ID_MAPPINGS).some((mapping) => mapping.amount === amount)
}

/**
 * Gets package name for a specific amount
 */
export function getPackageNameForAmount(amount: number): string {
  for (const mapping of Object.values(PRICE_ID_MAPPINGS)) {
    if (mapping.amount === amount) {
      return mapping.name
    }
  }
  return 'Susținere personalizată'
}
