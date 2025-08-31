# Campaign Time Calculation Unification Plan

## Problem Statement
Currently, campaign time calculations are inconsistent across the application, showing different countdown values in different components:
- Athlete Page: "Campanie începe în 3 zile"
- Mini Athlete Card: "începe în 3 zile"  
- Campaign Sidebar: "Începe în 2 zile și 13 ore"
- Social Media Card: "Campania începe în 4 zile!"

## Solution Overview
Create centralized time calculation functions with unified logic and standardized Romanian messages with proper singular/plural forms.

## Implementation Plan

### 1. Create Centralized Time Calculation Functions

**File:** `/src/util/campaign/campaign-utils.ts`

Add the following unified functions:
- `calculateTimeUntilStart()` - Returns consistent days and hours until campaign starts
- `calculateTimeRemaining()` - Returns consistent days and hours until campaign ends
- `formatCampaignTimeMessage()` - Returns standardized messages with proper Romanian grammar

### 2. Standardize Time Calculation Logic

- Use consistent time reference (noon UTC) to avoid timezone issues
- Always use `Math.floor` for days calculation to ensure consistency
- Include hours only when less than 1 day remaining
- Return both days and hours from all functions for flexibility

### 3. Unified Message Formatting Rules

#### For Starting Campaigns:
- **More than 1 day**: `"Campania începe în X zile"` (plural)
- **Exactly 1 day**: `"Campania începe în 1 zi"` (singular)
- **Less than 24 hours, more than 1 hour**: `"Campania începe în X ore"` (plural)
- **Exactly 1 hour**: `"Campania începe în 1 oră"` (singular)
- **Less than 1 hour**: `"Campania începe în curând"`

#### For Ending Campaigns:
- **More than 1 day**: `"Mai sunt X zile din campanie"`
- **Exactly 1 day**: `"Mai este 1 zi din campanie"`
- **Less than 24 hours, more than 1 hour**: `"Mai sunt X ore din campanie"`
- **Exactly 1 hour**: `"Mai este 1 oră din campanie"`
- **Less than 1 hour**: `"Campanie se încheie în curând"`

### 4. Components to Update

Replace individual time calculations with centralized functions in:

1. **Mini Athlete Card**
   - File: `/src/components/mini-athlete-card.tsx`
   - Current: Uses `calculateDaysAndHoursUntilStart()` with custom formatting
   - Update: Use new `formatCampaignTimeMessage()`

2. **Athlete Page**
   - File: `/src/app/athletes/[id]/page.tsx`
   - Current: Uses `calculateDaysAndHoursUntilStart()` with inline formatting
   - Update: Use new `formatCampaignTimeMessage()`

3. **Campaign Donation Sidebar**
   - File: `/src/app/athletes/[id]/campaigns/components/donation-sidebar.tsx`
   - Current: Shows "Începe în X zile și Y ore"
   - Update: Use new `formatCampaignTimeMessage()`

4. **Social Media Campaign Card**
   - File: `/src/components/social-media-campaign-card.tsx`
   - Current: Uses `daysUntilStart` from API
   - Update: Use new `formatCampaignTimeMessage()`

5. **Admin Social Media Campaign Card**
   - File: `/src/app/dashboard/[...slug]/admin-internal/campaigns/components/admin-social-media-campaign-card.tsx`
   - Current: Uses `daysUntilStart` from API
   - Update: Use new `formatCampaignTimeMessage()`

### 5. API Routes to Update

Modify the following API routes to use consistent calculation:

1. **Public Campaign Social Card API**
   - File: `/src/app/api/campaigns/[campaignId]/social-card/route.ts`
   - Current: Calculates `daysUntilStart` with `Math.ceil`
   - Update: Use centralized calculation function

2. **Admin Campaign Social Card API**
   - File: `/src/app/api/admin/campaigns/[campaignId]/social-card/route.ts`
   - Current: Calculates `daysUntilStart` with `Math.ceil`
   - Update: Use centralized calculation function

### 6. Clean Up

- Remove `console.log('countdownInfo!!', countdownInfo)` from `/src/components/mini-athlete-card.tsx`
- Remove any other debugging statements related to time calculations

## Implementation Example

```typescript
// New centralized function in campaign-utils.ts
export function formatCampaignTimeMessage(
  targetDate: Date | string, 
  type: 'start' | 'end'
): {
  days: number
  hours: number
  totalHours: number
  formattedMessage: string
} {
  const now = new Date()
  const target = new Date(targetDate)
  
  // Set both dates to noon to avoid timezone issues
  now.setHours(12, 0, 0, 0)
  target.setHours(12, 0, 0, 0)
  
  const diffMs = target.getTime() - now.getTime()
  
  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      totalHours: 0,
      formattedMessage: type === 'start' 
        ? 'Campania a început' 
        : 'Campania s-a încheiat'
    }
  }
  
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60))
  const days = Math.floor(totalHours / 24)
  const hours = totalHours % 24
  
  let message = ''
  
  if (type === 'start') {
    if (days > 1) {
      message = `Campania începe în ${days} zile`
    } else if (days === 1) {
      message = 'Campania începe în 1 zi'
    } else if (hours > 1) {
      message = `Campania începe în ${hours} ore`
    } else if (hours === 1) {
      message = 'Campania începe în 1 oră'
    } else {
      message = 'Campania începe în curând'
    }
  } else {
    if (days > 1) {
      message = `Mai sunt ${days} zile`
    } else if (days === 1) {
      message = 'Mai este 1 zi'
    } else if (hours > 1) {
      message = `Mai sunt ${hours} ore`
    } else if (hours === 1) {
      message = 'Mai este 1 oră'
    } else {
      message = 'Se încheie în curând'
    }
  }
  
  return {
    days,
    hours,
    totalHours,
    formattedMessage: message
  }
}
```

## Testing Requirements

1. Create test campaigns with various start dates:
   - 10 days in future
   - 3 days in future
   - 1 day in future
   - 12 hours in future
   - 1 hour in future
   - 30 minutes in future

2. Verify all components show the same countdown time

3. Test at different times of day to ensure timezone consistency

4. Verify proper singular/plural forms in Romanian

## Expected Outcome

After implementation, all components will show identical countdown times with proper Romanian grammar:
- All "3 days" countdowns will show "Campania începe în 3 zile"
- All "1 day" countdowns will show "Campania începe în 1 zi"
- All "5 hours" countdowns will show "Campania începe în 5 ore"
- All "1 hour" countdowns will show "Campania începe în 1 oră"

This ensures a consistent user experience across the entire application.