TODOS:
1. see all campaigns from admin
2. add a list of supporters in athelte dashbaord from all campaigns and money obtained from all of them (date and so on, without name)
3. add the supporters section in  the campaing page plus ecnorugmanet message
4. add social media button share for campaign
5. emails for completed campaings and expired campaigs
6. check all emails to have logo and correct links and stylings
7. add costs for sports psychologist using our partner Mihaela (checkbox and info about her)

# Campaign Management Implementation Plan

## Critical Update: Automated Campaign State Management (2025-07-23) - COMPLETED

### Problem Statement

Currently, campaign statuses are NOT automatically updated in the database when:
- A campaign reaches 100% funding → Should change from `active` to `completed`
- A campaign passes its end date → Should change from `active` to `expired`

This creates inconsistencies where the database shows `active` but the UI calculates and displays different statuses.

### Solution: GitHub Actions Cron Job Implementation

We'll implement a dual approach:
1. **Real-time updates** via Stripe webhook (for completed campaigns)
2. **Scheduled updates** via GitHub Actions cron job (for expired campaigns and missed completions)

### Complete Implementation Guide

#### Step 1: Environment Setup

**1.1 Generate a secure cron secret**
```bash
# Run this command to generate a 32-character random string
openssl rand -hex 32
# Example output: a4f8c2e9b3d7f1a5e8c4b9d2f6a3e7c1d8b5f2a9e4c7b1d3f8a2e5c9b4d7f1a6
```

**1.2 Add secrets to GitHub repository**
1. Go to your GitHub repository
2. Navigate to Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add these secrets:
   - Name: `PRODUCTION_URL` | Value: `https://athletepath.pro` (your production URL)
   - Name: `CRON_SECRET` | Value: The generated secret from step 1.1

**1.3 Add environment variable to production**
In your hosting platform (Railway), add:
```
CRON_SECRET=a4f8c2e9b3d7f1a5e8c4b9d2f6a3e7c1d8b5f2a9e4c7b1d3f8a2e5c9b4d7f1a6
```

#### Step 2: Create the Cron API Endpoint

**2.1 Create the API route file**
```bash
# Create the directory structure
mkdir -p src/app/api/cron/update-campaign-status
```

**2.2 Implement the endpoint**
```typescript
// src/app/api/cron/update-campaign-status/route.ts
import { NextRequest } from 'next/server'
import { updateExpiredCampaigns, updateCompletedCampaigns } from '@/use-cases/campaigns'

export async function POST(request: NextRequest) {
  // Step 1: Verify the request is from GitHub Actions
  const authHeader = request.headers.get('authorization')
  const expectedAuth = `Bearer ${process.env.CRON_SECRET}`
  
  if (!authHeader || authHeader !== expectedAuth) {
    console.error('[CRON] Unauthorized attempt to call campaign status update')
    return new Response('Unauthorized', { status: 401 })
  }

  console.log('[CRON] Starting campaign status update job...')
  
  try {
    // Step 2: Update expired campaigns
    console.log('[CRON] Checking for expired campaigns...')
    const expiredResult = await updateExpiredCampaigns()
    console.log(`[CRON] Updated ${expiredResult.length} expired campaigns`)
    
    // Step 3: Update completed campaigns
    console.log('[CRON] Checking for completed campaigns...')
    const completedResult = await updateCompletedCampaigns()
    console.log(`[CRON] Updated ${completedResult.length} completed campaigns`)
    
    // Step 4: Return success response
    const response = {
      success: true,
      timestamp: new Date().toISOString(),
      results: {
        expired: expiredResult.length,
        completed: completedResult.length,
        expiredCampaigns: expiredResult.map(c => c.campaignId),
        completedCampaigns: completedResult.map(c => c.campaignId)
      }
    }
    
    console.log('[CRON] Campaign status update completed successfully', response)
    return Response.json(response)
    
  } catch (error) {
    console.error('[CRON] Error updating campaign statuses:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      }), 
      { status: 500 }
    )
  }
}

// Optional: Add GET method for manual testing
export async function GET() {
  return Response.json({ 
    message: 'Campaign status update endpoint. Use POST with proper authentication.' 
  })
}
```

#### Step 3: Implement Status Update Functions

**3.1 Add the update functions to use-cases**
```typescript
// src/use-cases/campaigns.ts
// Add these imports at the top
import { and, eq, lte, gte } from 'drizzle-orm'
import { db } from '@/db'
import { campaigns } from '@/db/schema'
import { getCampaignProgress } from '@/use-cases/campaign-payments'
// Import email functions when implemented
// import { sendCampaignExpiredEmail, sendCampaignCompletedEmail } from '@/emails'

export async function updateExpiredCampaigns() {
  const now = new Date()
  
  try {
    // Find all active campaigns that have passed their end date
    const expiredCampaigns = await db
      .update(campaigns)
      .set({ 
        status: 'expired',
        isRunning: false,
        updatedAt: now
      })
      .where(
        and(
          eq(campaigns.status, 'active'),
          lte(campaigns.endDate, now.toISOString().split('T')[0]) // Convert to YYYY-MM-DD
        )
      )
      .returning({ 
        id: campaigns.id, 
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        objective: campaigns.objective 
      })

    // Log each expired campaign
    for (const campaign of expiredCampaigns) {
      console.log(`[CRON] Expired campaign: ${campaign.campaignId} (${campaign.objective})`)
      
      // TODO: Send email notification when email system is ready
      // await sendCampaignExpiredEmail(campaign.userId, campaign.id)
    }

    return expiredCampaigns
  } catch (error) {
    console.error('[CRON] Error updating expired campaigns:', error)
    throw error
  }
}

export async function updateCompletedCampaigns() {
  const now = new Date()
  
  try {
    // Get all active campaigns
    const activeCampaigns = await db
      .select({
        id: campaigns.id,
        userId: campaigns.userId,
        targetAmountCents: campaigns.targetAmountCents,
        campaignId: campaigns.campaignId,
        objective: campaigns.objective
      })
      .from(campaigns)
      .where(eq(campaigns.status, 'active'))

    const completedCampaigns = []

    // Check each active campaign's progress
    for (const campaign of activeCampaigns) {
      try {
        const progress = await getCampaignProgress(campaign.campaignId)
        
        if (progress && progress.progressPercentage >= 100) {
          // Update campaign status to completed
          await db
            .update(campaigns)
            .set({ 
              status: 'completed',
              isRunning: false,
              updatedAt: now
            })
            .where(eq(campaigns.id, campaign.id))
          
          completedCampaigns.push(campaign)
          console.log(`[CRON] Completed campaign: ${campaign.campaignId} (${campaign.objective})`)
          
          // TODO: Send email notification when email system is ready
          // await sendCampaignCompletedEmail(campaign.userId, campaign.id)
        }
      } catch (error) {
        console.error(`[CRON] Error checking progress for campaign ${campaign.campaignId}:`, error)
        // Continue with other campaigns even if one fails
      }
    }

    return completedCampaigns
  } catch (error) {
    console.error('[CRON] Error updating completed campaigns:', error)
    throw error
  }
}
```

#### Step 4: Create GitHub Actions Workflow

**4.1 Create workflow file**
```bash
# Create the directory structure
mkdir -p .github/workflows
```

**4.2 Implement the workflow**
```yaml
# .github/workflows/update-campaign-status.yml
name: Update Campaign Status

on:
  schedule:
    # Runs at 00:00, 06:00, 12:00, 18:00 UTC every day
    - cron: '0 */6 * * *'
  
  # Allows manual triggering from GitHub Actions tab
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to run against'
        required: true
        default: 'production'
        type: choice
        options:
          - production
          - staging

jobs:
  update-campaign-status:
    runs-on: ubuntu-latest
    name: Update Campaign Status
    
    steps:
      - name: Call Campaign Status Update Endpoint
        id: update_status
        run: |
          echo "🚀 Starting campaign status update..."
          echo "Environment: ${{ github.event.inputs.environment || 'production' }}"
          echo "Time: $(date)"
          
          # Make the API call
          response=$(curl -X POST "${{ secrets.PRODUCTION_URL }}/api/cron/update-campaign-status" \
            -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}" \
            -H "Content-Type: application/json" \
            -w "\n%{http_code}" \
            -s)
          
          # Extract body and status code
          body=$(echo "$response" | head -n -1)
          status_code=$(echo "$response" | tail -n 1)
          
          echo "Response status: $status_code"
          echo "Response body: $body"
          
          # Check if request was successful
          if [ "$status_code" -ne 200 ]; then
            echo "❌ Campaign status update failed with status $status_code"
            exit 1
          fi
          
          echo "✅ Campaign status update completed successfully"
          
      - name: Send notification on failure
        if: failure()
        run: |
          echo "⚠️ Campaign status update job failed!"
          # Add notification logic here (Slack, email, etc.)
```

#### Step 5: Enhance Stripe Webhook for Real-time Updates

**5.1 Update the Stripe webhook**
```typescript
// src/app/webhooks/stripe/route.ts
// Add this after successfully creating a campaign payment

// Import at the top
import { db } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'

// After creating campaign payment (around line where payment is recorded)
try {
  // Check if campaign reached 100% funding
  const updatedProgress = await getCampaignProgress(campaignId)
  
  if (updatedProgress && updatedProgress.progressPercentage >= 100) {
    console.log(`[WEBHOOK] Campaign ${campaignId} reached 100% funding`)
    
    // Get campaign details
    const campaign = await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.campaignId, campaignId))
      .limit(1)
    
    if (campaign[0] && campaign[0].status === 'active') {
      // Update campaign status immediately
      await db
        .update(campaigns)
        .set({ 
          status: 'completed',
          isRunning: false,
          updatedAt: new Date()
        })
        .where(eq(campaigns.campaignId, campaignId))
      
      console.log(`[WEBHOOK] Updated campaign ${campaignId} status to completed`)
      
      // TODO: Send completion email
      // await sendCampaignCompletedEmail(campaign[0].userId, campaign[0].id)
    }
  }
} catch (error) {
  // Log error but don't fail the webhook
  console.error('[WEBHOOK] Error checking campaign completion:', error)
}
```

#### Step 6: Testing Guide

**6.1 Test the cron endpoint locally**
```bash
# First, set your local environment variable
export CRON_SECRET=test-secret-for-local-development

# Start your dev server
npm run dev

# In another terminal, test the endpoint
curl -X POST http://localhost:3000/api/cron/update-campaign-status \
  -H "Authorization: Bearer test-secret-for-local-development" \
  -H "Content-Type: application/json"
```

**6.2 Test GitHub Action manually**
1. Go to your GitHub repository
2. Click on "Actions" tab
3. Select "Update Campaign Status" workflow
4. Click "Run workflow"
5. Select branch and click "Run workflow" button
6. Monitor the execution logs

**6.3 Verify in production**
```bash
# Check your production logs after the cron runs
# Look for messages starting with [CRON]

# You can also manually check a specific campaign's status
# by querying your database
```

#### Step 7: Monitoring and Maintenance

**7.1 Add health check endpoint**
```typescript
// src/app/api/health/campaign-status/route.ts
import { db } from '@/db'
import { campaigns } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { getCampaignProgress } from '@/use-cases/campaign-payments'
import { calculateDaysRemaining } from '@/util/campaign/campaign-utils'

export async function GET() {
  try {
    // Get all active campaigns
    const activeCampaigns = await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.status, 'active'))
    
    const inconsistencies = []
    
    for (const campaign of activeCampaigns) {
      // Check if should be expired
      const daysRemaining = calculateDaysRemaining({
        endDate: campaign.endDate,
        // ... other required fields
      })
      
      if (daysRemaining <= 0) {
        inconsistencies.push({
          campaignId: campaign.campaignId,
          issue: 'should_be_expired',
          currentStatus: 'active',
          expectedStatus: 'expired'
        })
      }
      
      // Check if should be completed
      const progress = await getCampaignProgress(campaign.campaignId)
      if (progress && progress.progressPercentage >= 100) {
        inconsistencies.push({
          campaignId: campaign.campaignId,
          issue: 'should_be_completed',
          currentStatus: 'active',
          expectedStatus: 'completed'
        })
      }
    }
    
    return Response.json({
      healthy: inconsistencies.length === 0,
      inconsistencies,
      checkedAt: new Date().toISOString()
    })
  } catch (error) {
    return Response.json({ 
      healthy: false, 
      error: 'Failed to check campaign status consistency' 
    }, { status: 500 })
  }
}
```

**7.2 Add manual sync action for admins**
```typescript
// src/app/dashboard/[...slug]/admin-internal/campaigns/actions.ts
// Add this server action

export async function forceSyncCampaignStatus(campaignId: string) {
  'use server'
  
  try {
    const campaign = await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.id, parseInt(campaignId)))
      .limit(1)
    
    if (!campaign[0]) {
      throw new Error('Campaign not found')
    }
    
    const progress = await getCampaignProgress(campaign[0].campaignId)
    const daysRemaining = calculateDaysRemaining(campaign[0])
    
    let newStatus = campaign[0].status
    
    if (progress?.progressPercentage >= 100) {
      newStatus = 'completed'
    } else if (daysRemaining <= 0) {
      newStatus = 'expired'
    }
    
    if (newStatus !== campaign[0].status) {
      await db
        .update(campaigns)
        .set({ 
          status: newStatus,
          isRunning: newStatus === 'active',
          updatedAt: new Date()
        })
        .where(eq(campaigns.id, parseInt(campaignId)))
      
      return { success: true, oldStatus: campaign[0].status, newStatus }
    }
    
    return { success: true, message: 'Status already correct' }
  } catch (error) {
    console.error('Error syncing campaign status:', error)
    return { success: false, error: 'Failed to sync status' }
  }
}
```

#### Step 8: Deployment Checklist

- [ ] Generate secure CRON_SECRET
- [ ] Add PRODUCTION_URL and CRON_SECRET to GitHub Secrets
- [ ] Add CRON_SECRET to production environment variables
- [ ] Deploy the cron endpoint code
- [ ] Deploy the status update functions
- [ ] Deploy the enhanced webhook code
- [ ] Commit and push the GitHub Actions workflow
- [ ] Test manual workflow execution
- [ ] Monitor first automatic execution
- [ ] Check health endpoint after first run
- [ ] Document the cron schedule for team

### How It All Works Together

1. **Every 6 hours**: GitHub Actions calls your API endpoint
2. **API endpoint**: Updates expired campaigns and checks for completed ones
3. **Real-time**: Stripe webhook immediately updates campaigns that reach 100%
4. **Monitoring**: Health check endpoint shows any inconsistencies
5. **Manual override**: Admins can force sync specific campaigns

This ensures campaign statuses are always accurate, providing a consistent experience across all dashboards.

---

## Update: Implementation Progress (2025-07-17)

### ✅ Completed Today:
1. **Campaign Restriction Implementation**
   - Athletes can only have one active/pending campaign at a time
   - Proper error message display when attempting to create a second campaign
   - Backend validation via `hasActiveCampaign()` function

2. **Public Campaign Display**
   - Created `getPublicCampaignsByAthleteId()` function for fetching active campaigns
   - Updated athlete campaigns page to fetch from database instead of mocked data
   - Added campaign status badge on athlete profile showing active campaign count
   - Properly transforms database campaigns to match existing UI components

### ⏳ Remaining Work:
- Update Stripe payment flow to support database campaign IDs (isn't this already done?)
- Migration script for existing hardcoded campaigns
- End-to-end donation flow testing
- Rate limiting implementation
- display number of supporters inside "sustinatorii mei" card and a message like: 1 susținător pentru campania X, care a contribuit cu suma de Y
- make the campaign page more "human" and display also the platform fee information

### 📸 Campaign Page Humanization (New Priority)

#### 1. Add Athlete Photo to Campaign Page - COMPLETED
**Location**: `/athletes/[id]/campaigns/[campaignId]/page.tsx`
- Display athlete profile photo prominently at the top of the campaign
- Similar to GoFundMe's layout with photo next to campaign title
- Fallback to default athlete image if no photo available
- Implementation:
  - Use existing `athleteImageSrc` from campaign data
  - Add responsive image component with proper sizing
  - Position alongside campaign objective for visual appeal

#### 2. Display Platform Fee Information - COMPLETED
**Location**: Campaign progress section
- Show transparent fee breakdown:
  - "Obiectivul atletului: X EUR"
  - "Taxa platformei (20%): Y EUR"  
  - "Total necesar: X + Y EUR"
- Add info tooltip explaining why platform fee exists
- Update progress bar to show both athlete goal and total needed

#### 3. Enhanced Donation Experience with Messages

##### A. Database Schema Updates
```sql
-- Modify ap_campaign_payments table
ALTER TABLE ap_campaign_payments
ADD COLUMN donor_display_name TEXT, -- Name to show (real name or "Anonim")
ADD COLUMN is_anonymous BOOLEAN DEFAULT false,
ADD COLUMN support_message TEXT, -- Optional message from donor
ADD COLUMN message_approved BOOLEAN DEFAULT true; -- For future moderation
```

##### B. Donation Form Updates
**Location**: Stripe checkout metadata
- Add fields before payment:
  - Checkbox: "Doresc să rămân anonim" 
  - Text input: "Nume de afișat" (prefilled with email/name)
  - Textarea: "Mesaj de susținere (opțional)" - max 200 chars
  - Example placeholder: "Mult succes! Continuă să muncești din greu!"
- Pass data through Stripe metadata:
  ```typescript
  metadata: {
    athleteName,
    campaignId,
    donorDisplayName: isAnonymous ? 'Anonim' : displayName,
    isAnonymous: isAnonymous.toString(),
    supportMessage: message || ''
  }
  ```

##### C. Webhook Handler Updates
**Location**: `/src/app/webhooks/stripe/route.ts`
- Extract new fields from metadata
- Save to database with payment record:
  ```typescript
  await createCampaignPayment({
    // ... existing fields
    donorDisplayName: metadata.donorDisplayName || 'Anonim',
    isAnonymous: metadata.isAnonymous === 'true',
    supportMessage: metadata.supportMessage || null
  })
  ```

#### 4. Supporters Section on Campaign Page

##### A. Component Structure
**New Component**: `/athletes/[id]/campaigns/components/supporters-section.tsx`
- Fetch recent donations with messages
- Display similar to GoFundMe:
  - Avatar/Initial circle
  - Donor name (or "Anonim")
  - Donation amount
  - Time ago (e.g., "acum 2 zile")
  - Support message (if provided)
- Show latest 10 donations, with "Vezi mai mult" button

##### B. Data Fetching
```typescript
// New function in data-access/campaigns.ts
export async function getCampaignSupporters(campaignId: string) {
  return await db
    .select({
      donorDisplayName: campaignPayments.donorDisplayName,
      amountCents: campaignPayments.amountCents,
      supportMessage: campaignPayments.supportMessage,
      paidAt: campaignPayments.paidAt
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .orderBy(desc(campaignPayments.paidAt))
    .limit(10)
}
```

##### C. Privacy Considerations
- Always respect `isAnonymous` flag
- Never expose email for anonymous donors
- Sanitize support messages for XSS
- Consider future moderation needs

#### 5. Implementation Steps

**Day 1: Database & Backend**
- [ ] Create migration for new columns
- [ ] Update campaign payment types
- [ ] Modify webhook handler
- [ ] Create data access functions

**Day 2: Donation Flow**
- [ ] Design donation options UI
- [ ] Update Stripe checkout session
- [ ] Add form validation
- [ ] Test metadata passing

**Day 3: Campaign Page Updates**
- [ ] Add athlete photo section
- [ ] Create platform fee display
- [ ] Build supporters component
- [ ] Implement time-ago formatting

**Day 4: Testing & Polish**
- [ ] Test anonymous donations
- [ ] Verify message display
- [ ] Check responsive design
- [ ] Add loading states

#### 6. Future Enhancements
- Message moderation system
- Donor badges (first supporter, top supporter)
- Thank you messages from athletes
- Social sharing of donations

---

## Executive Summary

This document outlines the implementation plan for enabling athletes to create and manage fundraising campaigns on AthletePath. The plan is divided into two phases:
1. **Phase 1**: Core campaign management with unauthenticated donation flow (current priority)
2. **Phase 2**: Enhanced features for authenticated fans (future enhancement)

## Current System Analysis

### Existing Architecture
- **Campaign Storage**: Currently hardcoded in `/src/util/athletes.ts`
- **Payment Tracking**: `ap_campaign_payments` table stores all donations
- **Payment Processing**: Stripe integration with webhooks
- **Platform Fee**: 20% automatically calculated and displayed
- **User Flow**: Supporters can donate without creating accounts
- **Campaign URLs**: `/athletes/[athleteId]/campaigns/[campaignId]`

### Key Components`
- `generateStripeActionForCampaign`: Creates Stripe checkout sessions
- `campaignPayments` table: Tracks all payment data
- Campaign display components: Progress bars, stats, needs breakdown
- Real-time updates via cache invalidation

## Phase 1: Core Campaign Management (Unauthenticated Flow)

### 1. Database Schema Design ✅ COMPLETED

#### New Tables

```sql
-- Main campaigns table
CREATE TABLE ap_campaigns (
  id SERIAL PRIMARY KEY,
  campaignId VARCHAR(255) UNIQUE NOT NULL, -- e.g., "athlete-slug-c-1"
  userId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  
  -- Campaign details
  objective TEXT NOT NULL,
  targetAmountCents INTEGER NOT NULL, -- 30000 to 1000000 (300-10,000 EUR)
  
  -- Dates
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  
  -- Status management
  status TEXT CHECK (status IN ('draft', 'pending_approval', 'approved', 'rejected', 'active', 'completed', 'expired')) DEFAULT 'draft',
  isRunning BOOLEAN DEFAULT false,
  
  -- Admin review
  rejectionReason TEXT,
  approvedAt TIMESTAMP,
  approvedBy INTEGER REFERENCES ap_user(id),
  
  -- Metadata
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Campaign budget items/needs
CREATE TABLE ap_campaign_needs (
  id SERIAL PRIMARY KEY,
  campaignId INTEGER REFERENCES ap_campaigns(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  amountCents INTEGER NOT NULL,
  orderIndex INTEGER DEFAULT 0,
  createdAt TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_campaigns_user ON ap_campaigns(userId);
CREATE INDEX idx_campaigns_status ON ap_campaigns(status);
CREATE INDEX idx_campaign_needs_campaign ON ap_campaign_needs(campaignId);
```

### 2. Campaign Creation Form ✅ COMPLETED

#### Location
`/dashboard/athlete/campaigns/new`

#### Form Structure
**Step 1: Campaign Objective**
- Objective/Title (text, 10-200 chars)
- Detailed description (textarea, 50-1000 chars)
- Start date (default: today)
- End date (21-180 days from start)

**Step 2: Budget Breakdown**
- Add budget items (1-10 items)
- Each item: title + amount in EUR
- Running total display
- Automatic validation: 300-10,000 EUR total

**Step 3: Review & Submit**
- Summary of campaign details
- Fee calculator showing:
  - Athlete's goal: X EUR
  - Platform fee (20%): Y EUR
  - Total for supporters: X + Y EUR
- Terms acceptance checkbox
- Submit for approval button

#### Validation Rules ✅ COMPLETED
- Duration: 21-180 days
- Total amount: 300-10,000 EUR
- At least 1 budget item
- End date must be future date
- Only one active campaign per athlete ✅ IMPLEMENTED (with error message display)

### 3. Campaign Management Interface ✅ COMPLETED

#### Campaign List Page
`/dashboard/athlete/campaigns`

Features:
- Tabbed interface: Drafts | Pending | Active | Completed
- Campaign cards showing:
  - Status badge
  - Objective
  - Progress (for active campaigns)
  - Days remaining
  - Action buttons

#### Campaign Actions
- **Draft**: Edit, Delete, Submit for Approval
- **Pending**: View Details, Withdraw
- **Active**: View Analytics, Post Update
- **Completed**: View Summary, Download Report

### 4. Approval Workflow ✅ COMPLETED

#### Athlete Flow
1. Create campaign (status: 'draft') ✅
2. Submit for approval (status: 'pending_approval') ✅
3. Receive email notification on decision ⏳ (email templates pending)
4. If approved: Campaign goes live (status: 'active') ✅
5. If rejected: Can edit and resubmit ✅

#### Admin Flow
1. View pending campaigns queue ✅
2. Review campaign details ✅
3. Check athlete verification status ✅
4. Approve or reject with reason ✅
5. System sends notification email ⏳ (email templates pending)

### 5. Integration with Existing Payment System ✅ PARTIALLY COMPLETED

#### Minimal Changes Approach
1. Keep `ap_campaign_payments` table unchanged ✅
2. Update campaign lookup to check database first: ✅ COMPLETED

```typescript
// In campaign display pages
const getCampaignData = async (campaignId: string) => {
  // First, check database
  const dbCampaign = await getCampaignFromDatabase(campaignId);
  if (dbCampaign) return dbCampaign;
  
  // Fallback to hardcoded campaigns during transition
  return getMockCampaignData(campaignId);
};
```

3. Update `generateStripeActionForCampaign` to accept database campaign IDs ⏳ (pending)
4. Maintain exact same checkout flow for supporters ✅

### 6. Implementation Steps

#### Days 1-3: Database & Backend ✅ COMPLETED
- [x] Create database migrations
- [x] Implement data access layer (`/src/data-access/campaigns.ts`)
- [x] Create use cases (`/src/use-cases/campaigns.ts`)
- [x] Add campaign validation schemas with Zod
- [x] Create server actions for CRUD operations

#### Days 4-6: Campaign Creation UI ✅ COMPLETED
- [x] Build multi-step form component
- [x] Implement form validation and error handling
- [x] Create fee calculator component
- [x] Add auto-save functionality for drafts
- [x] Implement budget items management

#### Days 7-8: Campaign Management ✅ COMPLETED
- [x] Update campaigns list page
- [x] Create campaign detail views
- [x] Add edit functionality for drafts
- [x] Implement status badges and filters
- [x] Add empty states and loading states

#### Days 9-10: Approval System ✅ COMPLETED
- [x] Create admin campaign review page
- [x] Implement approval/rejection actions
- [ ] Add email notification templates
- [x] Create audit trail for decisions
- [x] Add rejection reason handling

#### Days 11-12: Integration & Migration ✅ PARTIALLY COMPLETED
- [ ] Update payment flow to support DB campaigns
- [ ] Create migration script for existing campaigns
- [x] Update campaign display pages
- [x] Implement fallback logic
- [ ] Test end-to-end donation flow

#### Days 13-14: Testing & Polish
- [ ] Test complete athlete journey
- [ ] Verify donation flow unchanged
- [ ] Test approval workflow
- [ ] Add rate limiting
- [ ] Polish UI and error messages
- [ ] Performance optimization

### 7. Migration Strategy

#### Phase 1: Dual Support
1. Deploy new tables and backend
2. Keep hardcoded campaigns active
3. New campaigns created in database
4. Display logic checks both sources

#### Phase 2: Data Migration
1. Script to import hardcoded campaigns
2. Maintain same campaign IDs
3. Preserve all payment history
4. Update references gradually

#### Phase 3: Cleanup
1. Remove hardcoded campaigns
2. Update all references to use DB
3. Archive migration code

### 8. Security Considerations ✅ COMPLETED

- **Rate Limiting**: Max 3 campaigns per day per athlete ⏳ (pending)
- **Input Validation**: Server-side validation for all inputs ✅
- **SQL Injection**: Use parameterized queries ✅
- **XSS Prevention**: Sanitize all user content ✅
- **Authorization**: Verify athlete owns campaign for all operations ✅

## Phase 2: Next Steps - Authenticated Fan Flow

### Overview
This phase enhances the platform to track and manage relationships between fans and athletes, enabling richer interactions while maintaining support for unauthenticated donations.

### 1. Enhanced Database Schema

```sql
-- Modify existing campaign payments table
ALTER TABLE ap_campaign_payments 
ADD COLUMN userId INTEGER REFERENCES ap_user(id), -- NULL for unauthenticated
ADD COLUMN isAnonymous BOOLEAN DEFAULT false;

-- Fan-athlete relationship tracking
CREATE TABLE ap_fan_athlete_relationships (
  id SERIAL PRIMARY KEY,
  fanId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  athleteId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  totalDonatedCents INTEGER DEFAULT 0,
  firstDonationDate TIMESTAMP,
  lastDonationDate TIMESTAMP,
  donationCount INTEGER DEFAULT 0,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW(),
  UNIQUE(fanId, athleteId)
);

-- Detailed donation history for fans
CREATE TABLE ap_fan_donations (
  id SERIAL PRIMARY KEY,
  fanId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  campaignId INTEGER REFERENCES ap_campaigns(id),
  paymentId INTEGER REFERENCES ap_campaign_payments(id),
  amountCents INTEGER NOT NULL,
  message TEXT, -- Optional supporter message
  isAnonymous BOOLEAN DEFAULT false,
  donatedAt TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_fan_donations_fan ON ap_fan_donations(fanId);
CREATE INDEX idx_fan_donations_campaign ON ap_fan_donations(campaignId);
CREATE INDEX idx_fan_athlete_fan ON ap_fan_athlete_relationships(fanId);
CREATE INDEX idx_fan_athlete_athlete ON ap_fan_athlete_relationships(athleteId);
```

### 2. Enhanced Donation Flow

#### For Authenticated Fans
1. Check authentication before donation
2. Offer "Donate as Anonymous" checkbox
3. Optional: Add personal message to athlete
4. Track donation in fan history
5. Update fan-athlete relationship

#### Implementation in Stripe Flow
```typescript
// In generateStripeActionForCampaign
const user = await getCurrentUser();

const sessionConfig = {
  // ... existing config
  metadata: {
    athleteName,
    campaignId,
    userId: user?.id || null,
    userRole: user?.role || null,
    isAnonymous: input.isAnonymous || false
  }
};

// In webhook handler
if (metadata.userId && metadata.userRole === 'fan') {
  await createFanDonation({
    fanId: metadata.userId,
    campaignId: metadata.campaignId,
    paymentId: paymentRecord.id,
    amountCents,
    isAnonymous: metadata.isAnonymous
  });
  
  await updateFanAthleteRelationship({
    fanId: metadata.userId,
    athleteId: campaign.userId,
    amountCents,
    incrementCount: true
  });
}
```

### 3. Fan Dashboard Features

#### Location: `/dashboard/fan`

#### My Donations Section
- Total donated across all athletes
- List of supported athletes with amounts
- Donation history table:
  - Date, Athlete, Campaign, Amount
  - Download as CSV for taxes
  - Filter by date range

#### Following Athletes
- Grid of supported athletes
- Quick stats per athlete:
  - Total donated
  - Number of campaigns supported
  - Last donation date
- Link to athlete profile

#### Notifications
- New campaigns from supported athletes
- Campaign completion notifications
- Thank you messages from athletes

### 4. Enhanced Athlete Dashboard

#### Supporters Section (`/dashboard/athlete/supporters`)

#### Supporter List
- Table with columns:
  - Supporter name (or "Anonymous")
  - Total contributed
  - Number of donations
  - First/Last donation
  - Actions (Send thanks, View details)

#### Analytics Dashboard
- Total supporters count
- Anonymous vs. identified ratio
- Average donation amount
- Repeat donor percentage
- Top supporters leaderboard (opt-in)

#### Communication Tools
- Send thank you messages
- Bulk message to all supporters
- Campaign update broadcasts
- Message templates

### 5. Privacy Features

#### Fan Privacy Controls
- Toggle donation visibility
- Choose anonymous per donation
- Hide from athlete's public supporter list
- Delete donation history

#### Athlete View Restrictions
- Cannot see anonymous donor details
- Cannot export fan personal data
- Only see aggregate anonymous stats

### 6. Migration of Historical Data

When unauthenticated donors create accounts:
1. Match by email address
2. Prompt: "Link previous donations?"
3. If yes, associate historical donations
4. Update fan-athlete relationships
5. Maintain anonymity preferences

### 7. Future Enhancement Possibilities

#### Supporter Tiers
- Bronze: 10-50 EUR total
- Silver: 50-200 EUR total  
- Gold: 200+ EUR total
- Special badges on profiles

#### Recurring Donations
- Monthly support options
- Subscription management
- Predictable income for athletes
- Auto-renewal notifications

#### Social Features
- Public supporter wall (opt-in)
- Supporter comments on campaigns
- Share donation on social media
- Referral tracking

#### Gamification
- Donation milestones
- Supporter achievements
- Early supporter badges
- Campaign completion celebrations

### 8. Implementation Priority

1. **High Priority**
   - Basic fan donation tracking
   - Athlete supporter list
   - Anonymous donation option

2. **Medium Priority**
   - Fan dashboard
   - Thank you messages
   - Donation history export

3. **Low Priority**
   - Supporter tiers
   - Social features
   - Gamification elements

## Technical Considerations

### Performance
- Paginate supporter lists
- Cache relationship data
- Optimize dashboard queries
- Use database indexes effectively

### Security
- Validate fan ownership of donations
- Prevent data scraping
- Secure message content
- Rate limit API endpoints

### Compliance
- GDPR compliance for data export
- Right to deletion
- Privacy policy updates
- Donation receipt requirements

## Success Metrics

### Phase 1 Metrics
- Campaign creation rate
- Approval turnaround time
- Campaign success rate (% reaching goal)
- Average campaign duration
- Platform fee revenue

### Phase 2 Metrics
- Fan account creation rate
- Repeat donation percentage
- Fan engagement rate
- Athlete-fan message rate
- Anonymous vs. identified ratio

## Conclusion

This phased approach allows AthletePath to:
1. **Phase 1**: Enable athletes to create campaigns while maintaining the simple donation flow
2. **Phase 2**: Build a community platform with rich fan-athlete interactions

The implementation maintains backward compatibility, ensures data integrity, and provides a foundation for future platform growth.