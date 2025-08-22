# Campaign Management System

This document describes the complete campaign management system in AthletePath, including creation, approval workflow, payment processing, and automated status management.

## Overview

The campaign system allows athletes to create fundraising campaigns with automatic status management. The system handles the complete lifecycle from creation to completion, with real-time payment processing and automated status updates.

## Campaign Lifecycle

```
Draft → Pending Approval → Approved → Active → Completed/Expired
```

### Status Definitions

- **Draft**: Campaign being created by athlete, can be edited
- **Pending Approval**: Submitted for admin review
- **Approved**: Admin approved, ready to go live
- **Rejected**: Admin rejected, athlete can edit and resubmit
- **Active**: Live campaign accepting donations
- **Completed**: Campaign reached 100% funding goal
- **Expired**: Campaign passed end date without reaching goal

## System Architecture

### Database Schema

#### Main Tables

- `ap_campaigns` - Campaign metadata and status
- `ap_campaign_needs` - Budget breakdown items
- `ap_campaign_payments` - Payment tracking from Stripe

#### Key Fields

```sql
-- ap_campaigns
status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'active' | 'completed' | 'expired'
isRunning: boolean -- Whether campaign is actively accepting donations
targetAmountCents: integer -- Total funding goal in cents
startDate, endDate: date -- Campaign duration
```

### Core Components

1. **Campaign Creation** (`/dashboard/athlete/campaigns/new`)
2. **Admin Approval** (`/dashboard/admin/campaigns`)
3. **Payment Processing** (Stripe webhook integration)
4. **Status Management** (Automated cron jobs)
5. **Public Campaign Pages** (`/athletes/[id]/campaigns/[campaignId]`)

## Campaign Creation Flow

### 1. Athlete Creates Campaign

**Location**: `/src/app/dashboard/athlete/campaigns/new/`

**Process**:

1. Multi-step form with validation
2. Campaign saved as 'draft' status
3. Athlete can edit until submission

**Key Files**:

- `campaign-creation-form.tsx` - Main form component
- `campaign-objective-step.tsx` - Step 1: Title and description
- `campaign-budget-step.tsx` - Step 2: Budget breakdown
- `campaign-review-step.tsx` - Step 3: Review and submit

**Validation Rules**:

- Duration: 21-180 days
- Total amount: 300-10,000 EUR
- 1-10 budget items required
- Only one active campaign per athlete

### 2. Campaign Submission

**Use Case**: `submitCampaignForApprovalUseCase()`

**Process**:

1. Validates campaign completeness
2. Changes status to 'pending_approval'
3. Notifies admins (future enhancement)

### 3. Admin Review

**Location**: `/src/app/dashboard/admin/campaigns/`

**Process**:

1. Admin reviews campaign details
2. Can approve or reject with reason
3. Approved campaigns become 'active' and 'isRunning: true'
4. Email notifications sent to athlete

**Action**: `approveCampaignAction`

## Payment Processing

### Stripe Integration

**Webhook**: `/src/app/api/webhooks/stripe/route.ts`

**Process**:

1. Stripe processes payment
2. Webhook receives payment event
3. Payment stored in `ap_campaign_payments`
4. **NEW**: Real-time completion check
5. Cache invalidated for progress updates

### Real-time Completion Detection

When a payment is processed, the webhook now:

1. Calculates new campaign progress
2. If progress ≥ 100%, immediately updates status to 'completed'
3. Sets `isRunning: false`
4. Logs completion event

```typescript
// In stripe webhook after payment recording
if (progress && progress.progressPercentage >= 100) {
  await database
    .update(campaigns)
    .set({
      status: 'completed',
      isRunning: false,
      updatedAt: new Date()
    })
    .where(eq(campaigns.campaignId, campaignId))
}
```

## Automated Status Management

### Problem Solved

Previously, campaign statuses were not automatically updated when:

- Campaign reached 100% funding → Should change from `active` to `completed`
- Campaign passed end date → Should change from `active` to `expired`

### Solution: Dual Approach

1. **Real-time updates** via Stripe webhook (for completed campaigns)
2. **Scheduled updates** via GitHub Actions cron job (for expired campaigns and missed completions)

### Cron Job System

#### API Endpoint: `/api/cron/update-campaign-status`

**Security**: Bearer token authentication using `CRON_SECRET`

**Functions**:

- `updateExpiredCampaigns()` - Updates campaigns past their end date
- `updateCompletedCampaigns()` - Updates campaigns that reached 100% funding

**Process**:

1. GitHub Actions triggers every 6 hours
2. Calls secured endpoint with authentication
3. Updates campaign statuses in database
4. Returns detailed results

#### GitHub Actions Workflow

**File**: `.github/workflows/update-campaign-status.yml`

**Schedule**: Every 6 hours (00:00, 06:00, 12:00, 18:00 UTC)

**Features**:

- Manual trigger capability
- Proper error handling
- Detailed logging

### Status Update Logic

#### Expired Campaigns

```sql
UPDATE ap_campaigns
SET status = 'expired', is_running = false, updated_at = NOW()
WHERE status = 'active' AND end_date <= NOW()
```

#### Completed Campaigns

```typescript
for (const campaign of activeCampaigns) {
  const progress = await getCampaignProgressUseCase(campaign.campaignId, targetAmount)
  if (progress.progressPercentage >= 100) {
    // Update to completed
  }
}
```

## Monitoring and Health Checks

### Health Check Endpoint: `/api/health/campaign-status`

**Purpose**: Monitor campaign status consistency

**Returns**:

- Total active campaigns
- Inconsistencies found
- Specific issues per campaign

**Example Response**:

```json
{
  "healthy": true,
  "inconsistenciesCount": 0,
  "totalActiveCampaigns": 5,
  "inconsistencies": [],
  "checkedAt": "2025-07-23T12:00:00.000Z"
}
```

### Admin Tools

#### Manual Sync Action

**Function**: `forceSyncCampaignStatusAction`

**Usage**: Allows admins to manually sync specific campaign status

**Process**:

1. Checks if campaign should be expired or completed
2. Updates status if needed
3. Returns old/new status information

## Testing Guide

### Local Development Testing

#### 1. Environment Setup

Add to `.env.local`:

```
CRON_SECRET=test-secret-for-local-development
```

#### 2. Start Development Server

```bash
npm run dev
```

#### 3. Test Endpoints

**Health Check**:

```bash
curl -X GET "http://localhost:3001/api/health/campaign-status" | jq .
```

**Cron Job (Authorized)**:

```bash
curl -X POST "http://localhost:3001/api/cron/update-campaign-status" \
  -H "Authorization: Bearer test-secret-for-local-development" \
  -H "Content-Type: application/json" | jq .
```

**Cron Job (Unauthorized - should fail)**:

```bash
curl -X POST "http://localhost:3001/api/cron/update-campaign-status"
# Expected: 401 Unauthorized
```

#### 4. Test Scripts

**Comprehensive Test**:

```bash
node test-campaign-status.js
```

**Campaign Completion Test**:

```bash
node test-campaign-completion.js
```

**Monitoring Dashboard**:
Open `test-monitoring-dashboard.html` in browser for visual interface.

### Creating Test Scenarios

#### Expired Campaign Test

```sql
-- Create campaign with past end date
UPDATE ap_campaigns
SET end_date = '2025-01-01'
WHERE status = 'active'
LIMIT 1;

-- Run cron job to see it get expired
```

#### Completed Campaign Test

```sql
-- Add payments to reach 100% funding
INSERT INTO ap_campaign_payments (
  campaign_id,
  payment_intent_id,
  amount_cents,
  athlete_name,
  paid_at
) VALUES (
  'your-campaign-id',
  'test-payment-' || generate_random_uuid(),
  100000, -- Large amount to complete campaign
  'Test Supporter',
  NOW()
);

-- Check via health endpoint or run cron job
```

### Production Testing

#### Manual GitHub Action Trigger

1. Go to GitHub repository
2. Navigate to Actions → "Update Campaign Status"
3. Click "Run workflow"
4. Monitor execution logs

#### Health Check Monitoring

```bash
curl -X GET "https://your-domain.com/api/health/campaign-status"
```

## Deployment Checklist

### Environment Variables

- [ ] `CRON_SECRET` - Generated 32-character secret
- [ ] `PRODUCTION_URL` - Full production URL

### GitHub Secrets

- [ ] `PRODUCTION_URL` - Production domain
- [ ] `CRON_SECRET` - Same as environment variable

### Database

- [ ] Campaigns table exists with correct schema
- [ ] Proper indexes on status and date fields

### Testing

- [ ] Health check endpoint responds correctly
- [ ] Cron endpoint properly secured
- [ ] GitHub Action workflow triggers
- [ ] Stripe webhook integration working

## Troubleshooting

### Common Issues

#### Cron Job Not Running

1. Check GitHub Actions tab for failures
2. Verify secrets are properly set
3. Check production logs for authentication errors

#### Status Not Updating

1. Use health check endpoint to identify issues
2. Check database for campaign data consistency
3. Verify progress calculation logic

#### Authentication Errors

1. Ensure `CRON_SECRET` matches in all environments
2. Check Bearer token format in requests
3. Verify environment variable is loaded

### Monitoring Commands

**Check Active Campaigns**:

```sql
SELECT campaign_id, status, is_running, end_date
FROM ap_campaigns
WHERE status = 'active'
ORDER BY end_date;
```

**Check Recent Status Updates**:

```sql
SELECT campaign_id, status, updated_at
FROM ap_campaigns
WHERE updated_at > NOW() - INTERVAL '24 hours'
ORDER BY updated_at DESC;
```

## Future Enhancements

### Email Notifications

- Campaign completion emails
- Campaign expiration emails
- Admin notification system

### Advanced Monitoring

- Slack/Discord integration for failures
- Metrics collection and dashboards
- Automated alerting for inconsistencies

### Performance Optimizations

- Batch processing for large campaign sets
- Caching layer for progress calculations
- Database query optimizations

## API Reference

### POST /api/cron/update-campaign-status

**Authentication**: Bearer token via `CRON_SECRET`

**Response**:

```json
{
  "success": true,
  "timestamp": "2025-07-23T12:00:00.000Z",
  "results": {
    "expired": 2,
    "completed": 1,
    "expiredCampaigns": ["athlete-name-c-1", "athlete-name-c-2"],
    "completedCampaigns": ["successful-athlete-c-1"]
  }
}
```

### GET /api/health/campaign-status

**Authentication**: None required

**Response**:

```json
{
  "healthy": false,
  "inconsistenciesCount": 1,
  "totalActiveCampaigns": 5,
  "inconsistencies": [
    {
      "campaignId": "athlete-name-c-1",
      "issue": "should_be_expired",
      "currentStatus": "active",
      "expectedStatus": "expired",
      "endDate": "2025-01-15"
    }
  ],
  "checkedAt": "2025-07-23T12:00:00.000Z"
}
```

## Security Considerations

- Cron endpoint secured with Bearer token
- Rate limiting on admin actions
- Input validation on all endpoints
- Proper error handling without information leakage
- HTTPS required for production webhooks

This automated system ensures campaign statuses are always accurate, providing a consistent experience across all dashboards and eliminating manual maintenance overhead.

# Campaign Date Validation Toggle

## Overview

Campaign creation and editing now includes a 5-day minimum restriction for start dates. This ensures campaigns have adequate time for approval and pre-launch preparation.

## Environment Control

### Production (Default)

- **Validation**: ✅ Enabled
- **Behavior**: Campaign start dates must be at least 5 days from today
- **Message**: "Campania poate să înceapă peste minimum 5 zile. Aceasta necesită aprobare din partea echipei și este recomandat să aibă o perioadă de pre-lansare"

### Development/Testing

To disable validation for easier testing:

#### Option 1: Environment Variable

Add to your `.env` file:

```env
NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION=true
```

#### Option 2: Local Environment

Set `NEXT_PUBLIC_APP_ENV=local` (validation automatically disabled)

### Behavior When Disabled

- **Validation**: ❌ Disabled
- **Behavior**: Only past dates are disabled (standard date picker behavior)
- **Use Case**: Testing campaign creation without modifying database dates

## Technical Implementation

### Files Modified

- `src/env.ts` - Added environment variable configuration
- `src/app/dashboard/athlete/campaigns/new/components/campaign-objective-step.tsx` - Campaign creation
- `src/app/dashboard/athlete/campaigns/[campaignId]/edit/components/campaign-edit-form.tsx` - Campaign editing

### Logic

```typescript
const isDateValidationDisabled =
  env.NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION === 'true' || env.NEXT_PUBLIC_APP_ENV === 'local'
```

## Usage Examples

### For Development

```bash
# Disable validation for testing
echo "NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION=true" >> .env
npm run dev
```

### For Production

```bash
# Ensure validation is enabled (remove or comment out)
# NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION=true
npm run build
```

## Notes

- Environment variable takes precedence
- Changes require application restart
- Validation applies to both creation and editing flows
- Calendar component visually reflects the validation state
