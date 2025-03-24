# Campaign Progress Tracking System

This documentation explains how the AthletePath.pro platform tracks and displays campaign progress in real-time, handling financial support through Stripe, storing data in the database, and updating the UI automatically.

## System Overview

The Campaign Progress Tracking system displays real-time fundraising statistics for athlete campaigns, including:
- Amount raised vs. goal amount
- Percentage progress
- Net amount for the athlete (after platform fees)
- Number of supporters
- Days remaining

When a supporter makes a financial contribution, payment data is stored in the database and the progress bars update automatically on both the homepage and campaign detail pages.

## Architecture

The system follows a modern layered architecture with database storage, server components, client components, and real-time updates through webhooks:

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│   Stripe API    │────►│  Stripe Webhook  │────►│  Database      │
└─────────────────┘     │  Handler         │     │  (PostgreSQL)  │
                        └────────┬─────────┘     └────────┬───────┘
                                 │                        │
                                 │                        │
                                 ▼                        ▼
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│  Next.js Cache  │◄────┤ Data Access Layer│◄────┤  Use Cases     │
└────────┬────────┘     └──────────────────┘     └────────┬───────┘
         │                                                │
         │                                                │
         ▼                                                ▼
┌─────────────────┐                              ┌────────────────┐
│ Server Function │                              │  Page Refresh  │
│getCampaignProgress                             └────────────────┘
└────────┬────────┘                
         │                         
         ▼                         
┌─────────────────────────────┐     
│ Server Components           │     
│ (CampaignPage, AthleteCard) │     
└──────────────┬──────────────┘     
               │
               ▼
┌──────────────────────────┐
│ Campaign Progress UI     │
│ (Client Component)       │
└──────────────────────────┘
```

## Data Flow

### 1. Financial Support Process

1. User selects an athlete and support amount
2. Stripe Checkout session is created with campaign metadata
3. User completes payment on Stripe's hosted checkout
4. Stripe sends webhook events to our application
5. Our webhook handler:
   - Stores payment data in the PostgreSQL database
   - Invalidates the cache for affected pages
6. Next time pages are loaded, fresh data is fetched from our database

### 2. Payment Data Storage

1. `payment_intent.succeeded` webhook event triggers
2. `createCampaignPaymentUseCase` stores the payment data in the database
3. `checkout.session.completed` webhook event updates additional fields:
   - Customer email
   - Newsletter subscription preference

### 3. Progress Display

1. Server components (`CampaignPage`, `AthleteCard`) call `cachedCampaignProgress` with campaign ID and goal amount
2. The function fetches progress data from the database via the use case layer
3. Data is automatically cached using Next.js's `unstable_cache` mechanism
4. Server components use the data to render progress UI components
5. When new payments are received, the cache is invalidated
6. On subsequent page loads, fresh data is served to visitors

## Database Structure

The system uses a PostgreSQL table to store payment information:

```
Table: ap_campaign_payments
- id: serial (primary key)
- campaign_id: text (not null)
- payment_intent_id: text (not null, unique)
- amount_cents: integer (not null)
- custom_amount: boolean (default: false)
- currency: text (not null, default: 'eur')
- athlete_name: text (not null)
- customer_email: text (nullable)
- subscribed_to_newsletter: boolean (default: false)
- paid_at: timestamp (not null)
- created_at: timestamp (not null)
```

## Key Components

### 1. Data Access Layer

Located in `/data-access/campaign-payments.ts`, this layer contains functions that:
- Query the database directly
- Get campaign payments and statistics
- Get newsletter subscribers
- Create and update payment records

### 2. Use Case Layer

Located in `/use-cases/campaign-payments.ts`, these functions:
- Wrap data access functions with business logic
- Calculate fees and percentages
- Format data for display
- Handle error cases

### 3. CampaignProgress Component

Renders the progress UI including:
- Progress bar
- Amount raised / total needed
- Net amount with tooltip explaining fees
- Supporter count
- Days remaining

### 4. Server Components

Server components that fetch and display campaign data:
- `CampaignPage`: Displays detailed campaign information
- `AthleteCard`: Shows campaign progress on the homepage
- Both directly call `cachedCampaignProgress` to fetch data

### 5. getCampaignProgress Server Function

Server-side function that:
- Calls the campaign progress use case
- Returns formatted data for display
- Uses `unstable_cache` for efficient repeated calls

### 6. Stripe Webhook Handler

Route handler that:
- Verifies webhook signatures
- Processes payment events
- Stores payment data in the database
- Updates existing records with additional information
- Invalidates cache for affected pages using `revalidateTag()`
- Logs payment information

## Caching Strategy

The system uses an efficient caching approach:

1. **Next.js Data Cache**:
   - Server functions are wrapped with `unstable_cache()`
   - Minimizes redundant database queries
   - Invalidated via `revalidateTag()` when new payments arrive
   - Tagged with 'campaign-progress' for targeted invalidation

2. **Invalidation Strategy**:
   - When a payment succeeds, webhook calls `revalidateTag('campaign-progress')`
   - Both homepage and campaign detail pages are invalidated
   - Next user visit fetches fresh data from the database

## Platform Fee Handling

The system calculates and displays:

1. **Gross Amount**: Total financial support received
2. **Platform Fee**: 20% of gross amount
3. **Net Amount**: Amount the athlete receives after fees

A tooltip explains the fee structure to supporters for transparency.

## Error Handling

The system includes robust error handling:

1. **Data Fetching Errors**:
   - Returns default data with zero values
   - Logs detailed error information
   - Prevents UI crashes or error messages

2. **Webhook Errors**:
   - Validates Stripe signatures
   - Handles duplicate payment attempts gracefully
   - Responds with appropriate status codes
   - Returns 200 status for processed events to prevent Stripe retries

3. **Database Errors**:
   - Handles connection issues
   - Properly manages transactions
   - Provides fallback mechanisms

## Newsletter Integration

The system now captures newsletter preferences during checkout:

1. Custom field in Stripe checkout collects preferences
2. Webhook handler extracts and stores this information
3. `getNewsletterSubscribersUseCase` function provides a list of emails for marketing

## Future Improvements

Potential enhancements for the system:

1. **User Accounts**:
   - Support recurring donations
   - Track donation history for users
   - Enable donor profiles and recognition

2. **Payment Analytics**:
   - Track conversion rates
   - Analyze donation patterns
   - Provide insights to athletes

3. **Reporting Dashboard**:
   - Show campaign performance over time
   - Generate CSV exports for analytics
   - Visualize supporter demographics