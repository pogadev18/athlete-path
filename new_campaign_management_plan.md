# Campaign Management Implementation Plan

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