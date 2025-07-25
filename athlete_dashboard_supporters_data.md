# Athlete Dashboard Supporters Data Implementation Plan

## Overview
This document outlines the implementation plan for displaying supporter data to athletes in their dashboard and providing admin visibility into athlete supporter metrics.

## 1. Data Metrics to Display

### For Athletes (Primary Dashboard)
1. **Campaign-Specific Metrics**
   - Number of unique supporters per campaign
   - Total number of donations per campaign
   - Individual donation amounts and dates
   - Campaign progress (amount raised vs target)
   - Top supporters by contribution amount
   - Recent donations timeline

2. **Overall Account Metrics**
   - Total unique supporters across all campaigns
   - Total number of donations received
   - Total amount raised (lifetime)
   - Average donation amount
   - Supporter growth over time (chart)
   - Repeat supporter percentage

3. **Supporter Engagement**
   - Supporters with messages (when available)
   - Anonymous vs public supporters ratio
   - Newsletter subscribers from supporters

### For Admin Dashboard
- All athlete metrics above
- Comparative metrics across athletes
- Platform-wide supporter statistics
- Conversion rates (views to donations)

## 2. Database Queries Implementation

### Step 1: Create Data Access Layer
Create `/src/lib/data/supporters.ts` with the following functions:

```typescript
// Get campaign-specific supporter data
async function getCampaignSupporters(campaignId: string)

// Get athlete overall supporter metrics
async function getAthleteSupporterMetrics(userId: number)

// Get supporter growth over time
async function getSupporterGrowthData(userId: number, dateRange: DateRange)

// Get top supporters for an athlete
async function getTopSupporters(userId: number, limit: number = 10)

// Get recent donations
async function getRecentDonations(userId: number, limit: number = 10)
```

### Step 2: Implement Query Functions
Key queries to implement:

1. **Unique Supporters per Campaign**
```sql
SELECT COUNT(DISTINCT customer_email) as unique_supporters
FROM ap_campaign_payments
WHERE campaign_id = ? AND customer_email IS NOT NULL
```

2. **Total Donations and Amounts**
```sql
SELECT 
  COUNT(*) as total_donations,
  SUM(amount_cents) as total_amount_cents,
  AVG(amount_cents) as avg_amount_cents
FROM ap_campaign_payments
WHERE campaign_id = ?
```

3. **Overall Athlete Metrics**
```sql
SELECT 
  COUNT(DISTINCT cp.customer_email) as total_unique_supporters,
  COUNT(*) as total_donations,
  SUM(cp.amount_cents) as total_raised_cents
FROM ap_campaign_payments cp
JOIN ap_campaigns c ON cp.campaign_id = c.campaign_id
WHERE c.user_id = ?
```

## 3. Component Architecture

### Step 3: Create Supporter Dashboard Components

1. **Main Components Structure**
```
/src/app/dashboard/athlete/supporters/
├── page.tsx (main page)
├── components/
│   ├── supporter-metrics-overview.tsx
│   ├── campaign-supporters-list.tsx
│   ├── supporter-growth-chart.tsx
│   ├── recent-donations.tsx
│   ├── top-supporters.tsx
│   └── supporter-details-modal.tsx
```

2. **Component Hierarchy**
```
SupportersPage
├── SupporterMetricsOverview (4 key metrics cards)
├── Tabs
│   ├── Overview Tab
│   │   ├── SupporterGrowthChart
│   │   └── RecentDonations
│   ├── Campaigns Tab
│   │   └── CampaignSupportersList
│   └── Top Supporters Tab
│       └── TopSupporters
```

### Step 4: Implement UI Components

1. **SupporterMetricsOverview Component**
   - Display 4 metric cards: Total Supporters, Total Donations, Total Raised, Average Donation
   - Use existing Card components from UI library
   - Add trend indicators (up/down from last period)

2. **CampaignSupportersList Component**
   - List all campaigns with expandable supporter details
   - Show progress bar for each campaign
   - Display supporter count and amount raised per campaign

3. **SupporterGrowthChart Component**
   - Use recharts library (already in project)
   - Show monthly supporter growth
   - Toggle between new supporters and donation amounts

## 4. API Implementation

### Step 5: Create API Endpoints

1. **Create `/src/app/api/supporters/route.ts`**
```typescript
// GET /api/supporters?userId={userId}
// Returns overall supporter metrics for an athlete
```

2. **Create `/src/app/api/supporters/campaign/[campaignId]/route.ts`**
```typescript
// GET /api/supporters/campaign/{campaignId}
// Returns detailed supporter data for a specific campaign
```

3. **Create `/src/app/api/supporters/growth/route.ts`**
```typescript
// GET /api/supporters/growth?userId={userId}&range={range}
// Returns time-series data for supporter growth
```

## 5. Admin Dashboard Integration

### Step 6: Extend Admin Dashboard

1. **Add Supporters Tab to Admin Athlete View**
   - Location: `/src/app/dashboard/[...slug]/admin-internal/`
   - Create new file: `supporters/supporters-overview.tsx`

2. **Admin-Specific Features**
   - View any athlete's supporter data
   - Compare metrics across athletes
   - Export supporter data to CSV
   - Filter by date ranges

### Step 7: Create Admin Components

```
/src/app/dashboard/[...slug]/admin-internal/supporters/
├── supporters-overview.tsx
├── athlete-comparison.tsx
└── export-data-button.tsx
```

## 6. Implementation Timeline

### Phase 1: Data Layer (2-3 days)
- [ ] Create data access functions
- [ ] Implement and test all queries
- [ ] Create TypeScript types for supporter data

### Phase 2: Athlete Dashboard (3-4 days)
- [ ] Build metric overview cards
- [ ] Implement supporter lists and tables
- [ ] Add charts and visualizations
- [ ] Create responsive mobile views

### Phase 3: API Endpoints (1-2 days)
- [ ] Create all API routes
- [ ] Add proper error handling
- [ ] Implement rate limiting

### Phase 4: Admin Integration (2-3 days)
- [ ] Add supporters tab to admin dashboard
- [ ] Implement admin-specific features
- [ ] Add export functionality
- [ ] Test permissions and access control

### Phase 5: Polish & Testing (1-2 days)
- [ ] Add loading states
- [ ] Implement error boundaries
- [ ] Add empty states with helpful messages
- [ ] Performance optimization
- [ ] End-to-end testing

## 7. Future Enhancements

### Message for Future Fan Accounts
Add an info box stating:
```
"În viitor, când fanii vor putea crea conturi, vei avea acces la:
- Profiluri complete ale susținătorilor
- Mesagerie directă cu susținătorii
- Notificări când primești o nouă susținere
- Posibilitatea de a trimite actualizări către susținători"
```

### Additional Features to Consider
1. **Donation Milestones**
   - Celebrate when reaching certain amounts
   - Send automatic thank you messages

2. **Supporter Badges**
   - First supporter
   - Top contributor
   - Most consistent supporter

3. **Analytics Dashboard**
   - Conversion funnel analysis
   - Traffic source tracking
   - Campaign performance comparison

4. **Communication Tools**
   - Bulk email to supporters
   - Thank you message templates
   - Update broadcasts

## 8. Security Considerations

1. **Data Privacy**
   - Only show email addresses to athlete who received the donation
   - Respect anonymous donation preferences
   - Implement proper data access controls

2. **Rate Limiting**
   - Limit API calls to prevent abuse
   - Cache frequently accessed data

3. **Input Validation**
   - Validate all query parameters
   - Sanitize any user-generated content

## 9. Performance Optimizations

1. **Database Indexes**
   - Ensure indexes on `campaign_id`, `user_id`, `customer_email`
   - Consider composite indexes for complex queries

2. **Caching Strategy**
   - Cache supporter counts (invalidate on new donation)
   - Cache growth chart data (refresh daily)
   - Use React Query for client-side caching

3. **Pagination**
   - Implement pagination for large supporter lists
   - Lazy load donation history

## 10. Testing Strategy

1. **Unit Tests**
   - Test all data access functions
   - Test metric calculations

2. **Integration Tests**
   - Test API endpoints
   - Test database queries with real data

3. **E2E Tests**
   - Test complete user flows
   - Test admin access permissions

## Success Criteria

- Athletes can see all their supporter metrics at a glance
- Data loads quickly (< 2 seconds)
- Mobile-responsive design
- Admin can access any athlete's data
- All metrics are accurate and real-time
- Proper error handling and loading states

## Implementation Review

### Completed Features

1. **Data Access Layer** ✅
   - Created comprehensive query functions in `/src/lib/data/supporters.ts`
   - Implemented all required metrics calculations
   - Added TypeScript types for type safety
   - Functions include: `getAthleteSupporterMetrics`, `getCampaignSupporters`, `getTopSupporters`, `getRecentDonations`, `getSupporterGrowthData`, and more

2. **Athlete Dashboard** ✅
   - Built supporter metrics overview with trend indicators
   - Created campaign supporters list with expandable details
   - Implemented recent donations timeline
   - Added top supporters leaderboard
   - Created interactive growth charts with multiple views
   - Added loading states and error handling

3. **API Endpoints** ✅
   - `/api/supporters` - Overall metrics with optional trends
   - `/api/supporters/campaign/[id]` - Campaign-specific data
   - `/api/supporters/growth` - Time-series growth data
   - Proper authentication and authorization checks

4. **Admin Integration** ✅
   - Added supporters route to admin dashboard (`/dashboard/admin-secret/supporters/[athleteId]`)
   - Created dedicated admin view for any athlete's data
   - Added quick access button in profile review
   - Implemented proper access control using `isAdmin` field

5. **Polish & Optimization** ✅
   - Added loading states with skeleton UI
   - Implemented error boundaries with user-friendly messages
   - Created database indexes for performance
   - Responsive design for all screen sizes
   - Fixed all TypeScript errors and build issues

### Technical Implementation Details

#### Files Created/Modified:

**Data Layer:**
- `/src/lib/data/supporters.ts` - Core data access functions with TypeScript types
- `/src/lib/data/index.ts` - Export barrel file

**Athlete Dashboard Components:**
- `/src/app/dashboard/athlete/supporters/page.tsx` - Main supporters page
- `/src/app/dashboard/athlete/supporters/loading.tsx` - Loading state
- `/src/app/dashboard/athlete/supporters/error.tsx` - Error boundary
- `/src/app/dashboard/athlete/supporters/components/` - 5 reusable components

**API Routes:**
- `/src/app/api/supporters/route.ts`
- `/src/app/api/supporters/campaign/[campaignId]/route.ts`
- `/src/app/api/supporters/growth/route.ts`

**Admin Integration:**
- `/src/app/dashboard/[...slug]/admin-internal/supporters/supporters-overview.tsx`
- `/src/app/dashboard/[...slug]/page.tsx` - Added routing for supporters
- `/src/app/dashboard/[...slug]/admin-internal/profiles/profile-review.tsx` - Added supporters button

**Database:**
- `/src/db/migrations/add-supporters-indexes.sql` - Performance indexes

### Key Accomplishments

- **Reusable Components**: Components built for athlete dashboard are reused in admin view
- **Security**: Proper access control ensures only athletes see their own data, admins see all
- **Performance**: Database indexes and efficient queries ensure fast load times
- **User Experience**: Clean UI with Romanian language support throughout
- **Type Safety**: Full TypeScript implementation with proper type definitions
- **Error Handling**: Graceful error states and loading indicators

### Bug Fixes Applied

1. Fixed missing `@/components/ui/collapsible` by installing it via shadcn
2. Updated all admin role checks from `user.role === 'admin'` to `user.isAdmin`
3. Fixed TypeScript errors for nullable `isAnonymous` fields
4. Added missing `donations` array to campaign metrics type
5. Corrected profile/user table references for sport field

### Future Enhancements Prepared

The implementation is ready for future features like:
- Export functionality (button added, implementation pending)
- Real-time notifications
- Supporter messaging when fan accounts are available
- Advanced analytics and insights
- Comparative metrics across multiple athletes
- Email notifications for new supporters
- Supporter engagement campaigns

### Performance Considerations

- Database indexes added for optimal query performance
- Efficient SQL queries with proper aggregations
- Client-side data handled with React's built-in optimization
- Ready for future caching implementation

### Testing Recommendations

1. Test supporter metrics accuracy with various donation scenarios
2. Verify access control between athletes and admin users
3. Test responsive design on mobile devices
4. Validate growth chart data across different time ranges
5. Ensure proper handling of edge cases (no supporters, single donation, etc.)