/**
 * Removes diacritics from a string and converts it to a URL-safe slug
 * @param str - The string to normalize
 * @returns A URL-safe slug without diacritics
 */
export function normalizeToSlug(str: string): string {
  // Normalize the string to decompose diacritics
  const normalized = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  
  // Convert to lowercase and replace spaces and special characters with hyphens
  return normalized
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
}

/**
 * Removes diacritics from a string while preserving the original casing
 * @param str - The string to normalize
 * @returns The string without diacritics
 */
export function removeDiacritics(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}