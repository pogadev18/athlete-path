# Campaign Progress Tracking System

This documentation explains how the AthletePath.pro platform tracks and displays campaign progress in real-time, handling financial support through Stripe and updating the UI automatically.

## System Overview

The Campaign Progress Tracking system displays real-time fundraising statistics for athlete campaigns, including:
- Amount raised vs. goal amount
- Percentage progress
- Net amount for the athlete (after platform fees)
- Number of supporters
- Days remaining

When a supporter makes a financial support, the progress bars update automatically on both the homepage and campaign detail pages.

## Architecture

The system follows a modern React architecture with server components, client components, and real-time updates through webhooks:

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│   Stripe API    │◄────┤  Stripe Webhook  │────►│  Next.js Cache │
└────────┬────────┘     └──────────────────┘     └────────┬───────┘
         │                                                 │
         │                                                 │
         ▼                                                 ▼
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│ Server Function │     │ React Query Cache│◄────┤  Page Refresh  │
│getCampaignProgress    └──────────┬───────┘     └────────────────┘
└────────┬────────┘                │
         │                         │
         ▼                         ▼
┌─────────────────┐     ┌──────────────────┐
│  React Cache    │     │ Campaign Progress │
│    (memo)       │     │   Component UI    │
└─────────────────┘     └──────────────────┘
```

## Data Flow

### 1. Financial Support Process

1. User selects an athlete and support amount
2. Stripe Checkout session is created with campaign metadata
3. User completes payment on Stripe's hosted checkout
4. Stripe sends a webhook event to our application
5. Our webhook handler invalidates the cache for affected pages
6. Next time pages are loaded, fresh data is fetched from Stripe

### 2. Progress Display

1. `CampaignProgressContainer` (client component) requests data
2. React Query manages data fetching, loading states, and auto-refresh
3. Server function `getCampaignProgress` fetches data from Stripe
4. Data is cached using React's `cache()` function
5. `CampaignProgress` component renders the UI with the data
6. After a new financial support, cache is invalidated via webhook
7. On next page load or refresh interval, new data is displayed

## Key Components

### 1. CampaignProgress Component

Renders the progress UI including:
- Progress bar
- Amount raised / total needed
- Net amount with tooltip explaining fees
- Supporter count
- Days remaining

### 2. CampaignProgressContainer Component

Client component that:
- Manages data fetching with React Query
- Handles loading and error states
- Auto-refreshes data periodically
- Passes data to the CampaignProgress component

### 3. getCampaignProgress Server Function

Server-side function that:
- Fetches payment data from Stripe API
- Filters payments by campaign ID
- Calculates total amounts, percentages, and fees
- Counts unique supporters
- Returns formatted data for display
- Uses React's `cache()` for efficient repeated calls

### 4. Stripe Webhook Handler

Route handler that:
- Verifies webhook signatures
- Processes payment events
- Invalidates cache for affected pages using `revalidatePath()`
- Logs payment information

## Caching Strategy

The system uses multiple caching layers:

1. **React Server Component Cache**:
   - Server functions are wrapped with React's `cache()`
   - Minimizes redundant Stripe API calls
   - Invalidated via `revalidatePath()` when new payments arrive

2. **React Query Cache**:
   - Client-side data management
   - Handles loading/error states
   - Provides auto-refresh functionality
   - Maintains previous data during refetching

3. **Invalidation Strategy**:
   - When a payment succeeds, webhook calls `revalidatePath()`
   - Both homepage and campaign detail pages are invalidated
   - Next user visit fetches fresh data

## Platform Fee Handling

The system calculates and displays:

1. **Gross Amount**: Total financial support received
2. **Platform Fee**: 20% of gross amount
3. **Net Amount**: Amount the athlete receives after fees

A tooltip explains the fee structure to supportes for transparency.

## Error Handling

The system includes robust error handling:

1. **Data Fetching Errors**:
   - Returns default data with zero values
   - Logs detailed error information
   - Prevents UI crashes or error messages

2. **Webhook Errors**:
   - Validates Stripe signatures
   - Responds with appropriate status codes
   - Returns 200 status for processed events to prevent Stripe retries

## Future Improvements

Potential enhancements for the system:

1. **Database Integration**:
   - Store payment records in a database
   - Reduce dependency on Stripe API calls
   - Enable more complex analytics

2. **User Accounts**:
   - Support recurring donations
   - Track donation history for users
   - Enable donor profiles and recognition

3. **Payment Analytics**:
   - Track conversion rates
   - Analyze donation patterns
   - Provide insights to athletes