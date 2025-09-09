# Stripe Integration

## Overview
The platform uses Stripe for secure payment processing with a 20% platform fee on all donations. All payments are processed through the **ASOCIATIA ATHLETE PATH** NGO account.

## Key Features
- Secure payment processing
- Webhook integration for real-time updates
- Payment data caching to reduce API dependency
- Newsletter subscription capture during checkout
- Support for multiple payment methods

## Development Setup
```bash
npm run stripe:listen    # Listen to Stripe webhooks locally (required for payments)
```

## Webhook Configuration
- Endpoint: `/api/webhooks/stripe`
- Signature verification required
- Processes payment events in real-time
- Updates campaign progress automatically

## Payment Flow
1. User selects campaign and donation amount
2. Stripe Checkout session created
3. User redirected to Stripe for payment
4. Webhook receives payment confirmation
5. Payment data stored in `ap_campaign_payments`
6. Campaign progress updated
7. Cache invalidated via `revalidateTag('campaign-progress')`

## Platform Fee Structure
- 20% of gross amount
- Calculated and stored separately
- Transparent to donors
- Applied before campaign progress calculation

## Campaign Progress Tracking
- Real-time updates via webhooks
- Progress calculations use `unstable_cache` for performance
- Includes platform fee in calculations
- Visual progress bars on campaign pages

## Important Notes
- Campaign IDs in URLs differ from database IDs for security
- Test webhook locally with `npm run stripe:listen`
- Payment data cached locally to reduce API calls
- Email notifications sent for successful donations

## Environment Variables
```
# NGO Account - ASOCIATIA ATHLETE PATH
STRIPE_API_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_KEY=pk_test_...
NEXT_PUBLIC_STRIPE_MANAGE_URL=https://billing.stripe.com/p/login/...
NEXT_PUBLIC_PRICE_ID_SUPORTER=price_...  # €10 donation tier
NEXT_PUBLIC_PRICE_ID_SUPER_FAN=price_...  # €30 donation tier  
NEXT_PUBLIC_PRICE_ID_CAMPION=price_...    # €50 donation tier
```

## Testing
- Use Stripe test cards for development
- Monitor webhook events in Stripe dashboard
- Verify payment data in database
- Check campaign progress calculations