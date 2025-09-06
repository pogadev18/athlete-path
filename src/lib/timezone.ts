/**
 * Centralized timezone utilities for Romania timezone handling
 * This ensures consistent date/time operations across the application
 */

/**
 * Get current date/time in Romania timezone (Europe/Bucharest)
 * Handles DST automatically using JavaScript's built-in timezone support
 */
export function getRomaniaTime(): Date {
  // Use a simple but reliable approach
  const now = new Date()
  
  // Romania is UTC+2 in winter (standard time) and UTC+3 in summer (DST)
  // JavaScript handles DST automatically, but we need to calculate the correct offset
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000)
  
  // Romania timezone: Europe/Bucharest
  // Check if we're in DST period (last Sunday in March to last Sunday in October)
  const year = now.getFullYear()
  const marchLastSunday = new Date(year, 2, 31 - new Date(year, 2, 31).getDay())
  const octoberLastSunday = new Date(year, 9, 31 - new Date(year, 9, 31).getDay())
  
  // Set times to 2 AM UTC when the switch happens
  marchLastSunday.setUTCHours(2, 0, 0, 0)
  octoberLastSunday.setUTCHours(2, 0, 0, 0)
  
  // Determine if we're in DST period
  const isDST = now >= marchLastSunday && now < octoberLastSunday
  const romaniaOffset = isDST ? 3 : 2 // UTC+3 in summer, UTC+2 in winter
  
  return new Date(utc + (romaniaOffset * 3600000))
}

/**
 * Get midnight (00:00:00) in Romania timezone for a given date
 * @param date - The date to get midnight for (defaults to today)
 */
export function getRomaniaMidnight(date: Date = new Date()): Date {
  // Get the date in Romania timezone
  const romaniaTimeString = date.toLocaleString('en-US', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
  
  // Parse just the date part and set time to midnight
  const [month, day, year] = romaniaTimeString.split('/')
  
  return new Date(
    parseInt(year),
    parseInt(month) - 1,
    parseInt(day),
    0, 0, 0, 0 // midnight
  )
}

/**
 * Add days to a date and optionally set to midnight in Romania timezone
 * @param date - The starting date
 * @param days - Number of days to add
 * @param setToMidnight - Whether to set the result to midnight (default: true)
 */
export function addDaysInRomania(date: Date, days: number, setToMidnight: boolean = true): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  
  if (setToMidnight) {
    return getRomaniaMidnight(result)
  }
  
  return result
}

/**
 * Check if a date has passed in Romania timezone
 * @param targetDate - The date to check
 * @returns true if the date has passed, false otherwise
 */
export function hasDatePassedInRomania(targetDate: Date): boolean {
  const nowInRomania = getRomaniaTime()
  return targetDate <= nowInRomania
}

/**
 * Check if we're currently between two dates in Romania timezone
 * @param startDate - The start date
 * @param endDate - The end date
 * @returns true if current time is between start and end dates
 */
export function isBetweenDatesInRomania(startDate: Date, endDate: Date): boolean {
  const nowInRomania = getRomaniaTime()
  return startDate <= nowInRomania && nowInRomania <= endDate
}

/**
 * Format a date for display in Romania timezone
 * @param date - The date to format
 * @param includeTime - Whether to include time in the output
 */
export function formatRomaniaDate(date: Date, includeTime: boolean = false): string {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }
  
  if (includeTime) {
    options.hour = '2-digit'
    options.minute = '2-digit'
    options.hour12 = false
  }
  
  return date.toLocaleString('ro-RO', options)
}

/**
 * Calculate days remaining from now until a target date
 * Both dates are considered in Romania timezone
 */
export function calculateDaysRemaining(targetDate: Date): number {
  const nowInRomania = getRomaniaMidnight() // Today at midnight
  const target = getRomaniaMidnight(targetDate) // Target at midnight
  
  const diffMs = target.getTime() - nowInRomania.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  return Math.max(0, diffDays) // Don't return negative days
}

/**
 * Debug helper to log dates in both UTC and Romania timezone
 * Useful for debugging timezone issues
 */
export function debugDateTimezone(date: Date, label: string = 'Date'): void {
  console.log(`[${label}]`)
  console.log(`  UTC: ${date.toISOString()}`)
  console.log(`  Romania: ${formatRomaniaDate(date, true)}`)
  console.log(`  Timestamp: ${date.getTime()}`)
}