# 🎯 Complete Athlete Filters Implementation Plan with Database Seeding

## Overview

Add comprehensive filtering functionality to the athletes page with a robust seeding script to test various data combinations. This will help supporters easily find athletes by age, city, sport, and active campaigns.

## 📊 Part 1: Database Seeding Script

### Create Seeding Script

**File:** `src/db/seed-athletes.ts`

This script will create 50+ test athletes with:

- **Diverse ages:** 14-30 years old
- **Romanian cities:** București, Cluj-Napoca, Timișoara, Iași, Constanța, Craiova, Brașov, Galați, Ploiești, Oradea
- **Sports:** Tenis, Fotbal, Baschet, Înot, Atletism, Gimnastică, Handbal, Volei, Box, Judo
- **Mix of athletes:** With/without active campaigns
- **Realistic data:** Achievements, media, story answers

### Seeding Data Structure:

```typescript
// Example athlete data generation
const athletes = [
  {
    fullName: "Ion Popescu",
    email: "ion.popescu1@test.com",
    dateOfBirth: new Date("2008-05-15"), // 16 years old
    sport: "Tenis",
    city: "București",
    hasActiveCampaign: true,
    achievements: 3-5 achievements,
    media: 2-4 photos
  },
  // ... 50+ more athletes
]
```

### Running the Seed Script:

```bash
# Add to package.json scripts:
"db:seed-athletes": "tsx ./src/db/seed-athletes.ts"

# Usage:
npm run db:seed-athletes        # Seed test athletes
npm run db:clear                 # Clear all data
npm run db:migrate               # Run migrations
npm run db:seed-athletes        # Re-seed with test data
```

## 📋 Part 2: Filter Implementation

### 1. **Data Access Layer Updates**

**File:** `src/data-access/athletes.ts`

Add new functions:

```typescript
// Get distinct values for filters
getDistinctCities(): Promise<string[]>
getDistinctSports(): Promise<string[]>
getAgeRange(): Promise<{ min: number, max: number }>

// Update main function with filters
getApprovedAthletesWithBasicInfo({
  ageMin?: number,
  ageMax?: number,
  cities?: string[],
  sports?: string[],
  hasActiveCampaign?: boolean
})
```

### 2. **Filter Components Architecture**

#### Desktop Filter Bar

**File:** `src/app/athletes/components/athlete-filters.tsx`

```
┌─────────────────────────────────────────────────────────┐
│ Vârstă: [14-18 ▼]  Oraș: [Toate ▼]  Sport: [Toate ▼]   │
│ ☐ Campanie în derulare                    [Șterge filtre] │
└─────────────────────────────────────────────────────────┘
```

#### Mobile Filter Sheet

**File:** `src/app/athletes/components/mobile-filter-sheet.tsx`

```
┌────────────────┐
│ Filtrează (3) ▼│  <- Button that opens sheet
└────────────────┘

Sheet content (slides from bottom):
┌─────────────────────────────────┐
│ Filtrează atleți                │
│ ─────────────────────────────── │
│ Interval vârstă                 │
│ [Min: 14] [Max: 30]             │
│                                 │
│ Orașe                           │
│ ☐ București (12)                │
│ ☐ Cluj-Napoca (8)               │
│ ☐ Timișoara (5)                 │
│                                 │
│ Sporturi                        │
│ ☐ Tenis (15)                    │
│ ☐ Fotbal (10)                   │
│ ☐ Baschet (7)                   │
│                                 │
│ ☐ Doar Campanie în derulare       │
│                                 │
│ [Șterge]        [Aplică filtre] │
└─────────────────────────────────┘
```

### 3. **URL Parameter Structure**

```
/athletes?age_min=14&age_max=18&cities=București,Cluj-Napoca&sports=Tenis,Fotbal&active_campaign=true
```

### 4. **Updated Athletes Page**

**File:** `src/app/athletes/page.tsx`

- Parse searchParams server-side
- Fetch filtered data
- Pass filter options to client components
- Show applied filters as badges
- Display result count

### 5. **Performance Optimizations**

- Add database indexes:
  ```sql
  CREATE INDEX idx_users_city ON ap_user(city) WHERE role = 'athlete';
  CREATE INDEX idx_users_sport ON ap_user(sport) WHERE role = 'athlete';
  CREATE INDEX idx_users_date_of_birth ON ap_user(date_of_birth) WHERE role = 'athlete';
  ```

## 🔄 Complete Implementation Flow

### Step 1: Database Preparation

1. Create `seed-athletes.ts` with diverse test data
2. Run migrations to ensure schema is up-to-date
3. Seed database with test athletes
4. Verify data distribution for testing

### Step 2: Backend Implementation

1. Update data access functions with filter support
2. Add query optimization with proper indexes
3. Implement filter aggregation queries (counts per option)

### Step 3: Frontend Components

1. Create filter UI components (desktop & mobile)
2. Implement URL state management
3. Add loading states and skeletons
4. Create filter badge component

### Step 4: Integration

1. Wire up filters to data fetching
2. Test URL persistence
3. Implement filter clearing
4. Add "no results" state

### Step 5: Testing

1. Test with seeded data (50+ athletes)
2. Verify all filter combinations
3. Test mobile responsiveness
4. Check performance with large datasets

## 🧪 Testing Scenarios with Seeded Data

### Filter Combinations to Test:

1. **Age only:** 14-18 year olds → Should show ~15 athletes
2. **City only:** București → Should show ~10 athletes
3. **Sport only:** Tenis → Should show ~8 athletes
4. **Active campaigns:** → Should show ~25 athletes
5. **Combined:** 16-20 years, Cluj-Napoca, Fotbal → Should show 2-3 athletes
6. **No results:** Unlikely combination → Show "Nu s-au găsit atleți"

## 📁 Complete File Structure

```
src/
├── db/
│   ├── seed.ts (existing)
│   └── seed-athletes.ts (new - comprehensive athlete seeding)
├── app/athletes/
│   ├── page.tsx (modify - add filter support)
│   └── components/
│       ├── athlete-filters.tsx (new - desktop filters)
│       ├── mobile-filter-sheet.tsx (new - mobile filters)
│       ├── filter-badge.tsx (new - active filter badges)
│       └── filter-skeleton.tsx (new - loading state)
├── data-access/
│   └── athletes.ts (modify - add filter functions)
├── hooks/
│   └── use-athlete-filters.ts (new - filter state management)
└── lib/
    └── athlete-filters.ts (new - filter utilities)
```

## 🚀 Implementation Commands

### Initial Setup:

```bash
# 1. Feature branch is already created
git status # Should show: feature/athlete-filters

# 2. Create and run seed script
npm run db:seed-athletes

# 3. Verify seeded data
npm run db:studio
```

### Development:

```bash
# Run development server
npm run dev

# Test filters with seeded data
# Navigate to: http://localhost:3000/athletes

# Clear and re-seed if needed
npm run db:clear && npm run db:migrate && npm run db:seed-athletes
```

### Deployment:

```bash
# After testing locally
git add .
git commit -m "Add athlete filtering system with age, city, sport, and campaign filters"

# Merge to develop for testing
git checkout develop
git merge feature/athlete-filters

# After testing, merge to main
git checkout main
git merge develop
git push origin main
```

## 📝 Romanian UI Translations

- "Filtrează atleți" - Filter athletes
- "Interval vârstă" - Age range
- "Toate orașele" - All cities
- "Toate sporturile" - All sports
- "Campanie în derulare" - With active campaign
- "Aplică filtre" - Apply filters
- "Șterge filtre" - Clear filters
- "{count} atleți găsiți" - {count} athletes found
- "Nu s-au găsit atleți" - No athletes found
- "Încercați să modificați filtrele" - Try adjusting filters

## 🎨 UI/UX Considerations

### Filter Persistence

- Save filters in URL for sharing
- Example: `/athletes?age_min=15&age_max=20&cities=București&sports=Tenis`
- Users can bookmark or share filtered views

### Visual Feedback

- Show loading skeleton while filtering
- Display "Nu s-au găsit atleți" with clear filters option
- Show active filter count in button/badge
- Smooth transitions when filters change

### Accessibility

- Keyboard navigation support
- ARIA labels for screen readers
- Focus management in filter panel
- Clear visual indicators for selected filters

### Responsive Design (using tailwind.config.ts breakpoints)

- **s (360px):** Minimal filters, focus on essentials
- **2s (600px):** Single column filters in sheet
- **m (768px):** Horizontal filter bar appears
- **l (1024px):** Full desktop experience
- **xl (1440px):** Spacious filter layout

## ⚡ Performance Considerations

- Server-side filtering for SEO and initial load
- Debounce filter changes (300ms) to avoid excessive requests
- Cache distinct cities/sports (5 minute TTL)
- Use database indexes for fast filtering
- Implement pagination for large result sets (no more than 10 athletes per page)

## 🔒 Database Schema Considerations

Based on `src/db/schema.ts` analysis:

- `users.dateOfBirth` - For age filtering
- `users.city` - For city filtering
- `users.sport` - For sport filtering
- `users.profileStatus = 'approved'` - Only show approved athletes
- `users.role = 'athlete'` - Only athletes
- Join with `campaigns` table for active campaign filtering

## 🧩 Component Integration

### Using Existing UI Components

- `Select` component for dropdowns (already available)
- `Sheet` component for mobile filters (already available)
- `Checkbox` component for multi-select (already available)
- `Button` component for actions (already available)
- `Badge` component for filter chips (already available)

### Following Existing Patterns

- Similar to `/browse` page search implementation
- Use same responsive patterns as `MiniAthleteCard`
- Follow same loading states as other pages
- Match design system from `tailwind.config.ts`

## 🎯 Success Criteria

### Functional Requirements

✅ Filter by age range (min/max inputs)  
✅ Filter by multiple cities (checkboxes)  
✅ Filter by multiple sports (checkboxes)  
✅ Filter by active campaigns (toggle)  
✅ URL persistence for sharing  
✅ Mobile responsive design  
✅ Clear all filters functionality

### Performance Requirements

✅ Page load < 2 seconds with filters  
✅ Filter results update < 500ms  
✅ Support for 100+ athletes  
✅ Proper database indexing

### UX Requirements

✅ Intuitive filter interface  
✅ Clear visual feedback  
✅ Accessible keyboard navigation  
✅ Romanian language throughout  
✅ Mobile-first design approach

This comprehensive plan provides everything needed to implement the athlete filtering system successfully before the launch in 2 days.
