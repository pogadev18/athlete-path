# Achievements Functionality Enhancement Plan

## Overview
This document outlines the implementation plan for enhancing the achievements management system in the athlete dashboard. Currently, athletes can only view achievements added during registration. The enhancement will provide full CRUD (Create, Read, Update, Delete) capabilities with constraints of minimum 2 and maximum 10 achievements.

## Current State Analysis

### What Exists Now
- Athletes add 1-10 achievements during registration (Step 2)
- Achievements are stored in `ap_athlete_achievements` table
- Dashboard displays achievements in read-only format at `/dashboard/athlete/achievements`
- Basic fields: competition_name, year, category, place, additional_info
- Achievements contribute to profile completion tracking

### Limitations
- No ability to add new achievements after registration
- No edit functionality for existing achievements
- No delete capability
- Limited fields compared to Phase 6 requirements
- No visual timeline or badge system

## Implementation Plan

### Phase 6A: Database Schema Updates (Week 9, Days 1-2)

#### 1. Extend Achievements Table
```sql
ALTER TABLE ap_athlete_achievements ADD COLUMN
  competition_type VARCHAR(50) DEFAULT 'national',
  month INTEGER,
  organizer VARCHAR(255),
  location VARCHAR(255),
  official_link VARCHAR(500),
  status VARCHAR(50) DEFAULT 'approved',
  updated_at TIMESTAMP DEFAULT NOW();

-- Add constraints
ALTER TABLE ap_athlete_achievements 
  ADD CONSTRAINT check_month CHECK (month >= 1 AND month <= 12);
```

#### 2. Add Achievement Count Tracking
- Create function to validate min/max achievement count per user
- Add database triggers to enforce 2-10 achievement limit

### Phase 6B: Backend Implementation (Week 9, Days 2-3)

#### 1. Data Access Layer (`/src/data-access/achievements.ts`)
- `getAchievementsByUserId()` - Already exists
- `getAchievementById()` - New function for single achievement
- `createAchievement()` - Add new achievement with validation
- `updateAchievement()` - Update existing achievement
- `deleteAchievement()` - Soft/hard delete with count validation
- `getAchievementCount()` - Check current count for validation

#### 2. Use Cases (`/src/use-cases/achievements.ts`)
- `createAchievementUseCase` - Business logic for adding achievements
  - Validate user owns the record
  - Check maximum 10 achievements limit
  - Validate all required fields
  - Set status to 'approved' automatically
- `updateAchievementUseCase` - Edit existing achievements
  - Validate ownership
  - Update timestamp
  - Maintain approved status
- `deleteAchievementUseCase` - Remove achievements
  - Validate minimum 2 achievements remain
  - Handle cascade effects

#### 3. Server Actions (`/src/app/dashboard/athlete/achievements/actions.ts`)
- `createAchievementAction` - Type-safe action using zsa
- `updateAchievementAction` - With optimistic updates
- `deleteAchievementAction` - With confirmation handling

### Phase 6C: Frontend Implementation (Week 9, Days 4-5)

#### 1. Enhanced Achievements Page Structure
```
/dashboard/athlete/achievements/
├── page.tsx (main achievements view with timeline)
├── components/
│   ├── achievement-list.tsx (timeline view component)
│   ├── achievement-card.tsx (individual achievement display)
│   ├── achievement-form.tsx (create/edit form)
│   ├── achievement-badge.tsx (medal/visual indicators)
│   └── achievement-delete-dialog.tsx (confirmation modal)
└── hooks/
    └── use-achievements.ts (data fetching and mutations)
```

#### 2. Key UI Components

**Achievement Timeline View**
- Group achievements by year
- Visual timeline with connecting lines
- Medal badges (gold/silver/bronze) based on place
- Expandable cards showing all details
- Edit/Delete actions per achievement

**Add Achievement Button**
- Floating action button or header button
- Disabled when 10 achievements reached
- Opens modal with achievement form

**Achievement Form Modal**
- Two-column layout for better organization
- Required fields: competition_name, year, category, place
- Optional fields: month, organizer, location, official_link, additional_info
- Competition type selector (National/International/Regional)
- Year dropdown (last 20 years)
- Month dropdown (if year selected)
- Place input with validation (1-50)
- Character limits and validation messages

**Edit Mode**
- In-place editing or modal (consistent with platform patterns)
- Pre-populated form with existing data
- Save/Cancel actions
- Optimistic updates with rollback on error

**Delete Confirmation**
- Modal dialog explaining consequences
- Warning if deleting would go below 2 achievements
- Confirm button with loading state

#### 3. Validation Rules
- Competition name: 5-255 characters
- Year: Current year to (current year - 20)
- Month: 1-12 (optional)
- Category: 3-100 characters
- Place: 1-50
- Organizer: 3-255 characters (optional)
- Location: 3-255 characters (optional)
- Official link: Valid URL format (optional)
- Additional info: Max 100 characters (optional)

### Phase 6D: Enhanced Features (Week 9, Day 5)

#### 1. Visual Enhancements
- Medal badges:
  - 🥇 Gold (1st place)
  - 🥈 Silver (2nd place)
  - 🥉 Bronze (3rd place)
  - 🏆 Top 10 indicator
- Competition type icons:
  - 🌍 International
  - 🇷🇴 National
  - 📍 Regional
- Status indicators (all show as approved for now)

#### 2. Sorting and Filtering
- Default sort: Year (descending), then month
- Optional sorts: Competition type, place
- Filter by: Year range, competition type
- Search by: Competition name, organizer

#### 3. Duplicate Detection
- Check for similar competition names in same year/month
- Warning dialog if potential duplicate detected
- Allow override with confirmation

#### 4. Profile Completion Integration
- Update completion calculation to check for minimum 2 achievements
- Real-time dashboard updates when achievements added/removed
- Prevent profile submission if < 2 achievements

### Phase 6E: Mobile Optimization (Throughout)

#### 1. Responsive Design
- Single column layout on mobile
- Collapsible achievement cards
- Touch-friendly edit/delete buttons
- Bottom sheet for forms on mobile
- Swipe actions for edit/delete (optional)

#### 2. Performance
- Pagination or virtual scrolling for many achievements
- Lazy load additional details
- Optimistic updates for better perceived performance
- Cache achievement data client-side

### Technical Considerations

#### 1. State Management
- Use React Query for data fetching and caching
- Optimistic updates for all mutations
- Real-time sync with profile completion
- Local state for form management

#### 2. Error Handling
- Network failure recovery
- Validation error display
- Rollback optimistic updates on failure
- User-friendly error messages in Romanian

#### 3. Security
- Server-side validation of all inputs
- User ownership verification
- XSS prevention for user-generated content
- URL validation for official links

#### 4. Testing Requirements
- Unit tests for validation logic
- Integration tests for CRUD operations
- E2E tests for complete user flows
- Mobile responsive testing

### Implementation Timeline

**Day 1-2**: Database updates and backend implementation
- Schema migration
- Data access functions
- Use cases with validation
- Server actions

**Day 3-4**: Frontend UI implementation
- Timeline view component
- Achievement cards with badges
- Form modal with validation
- Delete confirmation dialog

**Day 5**: Polish and testing
- Mobile optimization
- Error handling
- Integration testing
- Profile completion updates

### Success Criteria

1. Athletes can view all achievements in an attractive timeline
2. Athletes can add new achievements (up to 10 total)
3. Athletes can edit existing achievements
4. Athletes can delete achievements (minimum 2 must remain)
5. All changes update profile completion in real-time
6. Mobile experience is smooth and intuitive
7. Form validation prevents invalid data
8. Visual badges enhance achievement display

### Future Enhancements (Post-Phase 6)

1. **Admin Verification** (when admin system is built)
   - Change status from auto-approved to pending
   - Admin review workflow
   - Verification badges for confirmed achievements

2. **Document Upload**
   - Attach certificates or photos
   - Link to media gallery items
   - PDF viewer for documents

3. **Social Sharing**
   - Share individual achievements
   - Generate achievement cards for social media
   - Public achievement page

4. **Advanced Analytics**
   - Achievement progression over time
   - Performance trends
   - Comparison with other athletes (anonymized)

### Dependencies

- Existing authentication system
- Profile completion tracking system
- Database migration capabilities
- Romanian language translations
- Existing UI component library (Radix UI)

### Risks and Mitigation

1. **Risk**: Complex form may discourage users
   - **Mitigation**: Progressive disclosure, show optional fields in collapsible section

2. **Risk**: Data loss during editing
   - **Mitigation**: Auto-save drafts, confirmation before navigation

3. **Risk**: Performance with many achievements
   - **Mitigation**: Pagination, virtual scrolling, lazy loading

4. **Risk**: Mobile form usability
   - **Mitigation**: Dedicated mobile design, bottom sheets, touch-optimized inputs