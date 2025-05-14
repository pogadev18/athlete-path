import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRomanianDate(dateString: string): string {
  const date = new Date(dateString)

  const formatted = new Intl.DateTimeFormat('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date) // => "8 aprilie 2024"

  // Split and capitalize the month only
  const parts = formatted.split(' ')
  if (parts.length === 3) {
    parts[1] = parts[1].charAt(0).toUpperCase() + parts[1].slice(1)
    return parts.join(' ')
  }

  return formatted
}
