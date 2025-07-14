# List Athletes from Database - Implementation Plan

## Overview
Replace the hardcoded `ACTIVE_ATHLETES` array with dynamic athlete data fetched from the database, displaying all approved athletes with their profiles, media galleries, stories (Q&A), and achievements.

## Step-by-Step Implementation Plan

### Phase 1: Data Access Layer (Backend)

#### 1.1 Create Athletes Data Access Functions
- [ ] Create `/src/data-access/athletes.ts` with the following functions:
  - `getApprovedAthletes()` - Fetch all athletes with `profileStatus = 'approved'`
  - `getAthleteById()` - Fetch single athlete with all related data
  - `getAthleteAchievements()` - Fetch achievements for an athlete
  - `getAthleteMedia()` - Fetch media gallery items
  - `getAthleteStory()` - Fetch story Q&A answers with questions

#### 1.2 Create API Routes
- [ ] Create `/src/app/api/athletes/route.ts` - GET endpoint for listing approved athletes
- [ ] Create `/src/app/api/athletes/[id]/route.ts` - GET endpoint for single athlete details
- [ ] Implement proper error handling and response formatting
- [ ] Add caching headers for performance

### Phase 2: Type Definitions

#### 2.1 Create Type Definitions
- [ ] Create `/src/types/athlete.ts` with interfaces:
  ```typescript
  interface AthleteProfile {
    id: string
    fullName: string
    email: string
    sport: string
    city: string
    clubAffiliation?: string
    dateOfBirth: string
    profileImageUrl?: string
    createdAt: Date
  }

  interface AthleteWithDetails extends AthleteProfile {
    achievements: AthleteAchievement[]
    media: AthleteMedia[]
    story: AthleteStoryAnswer[]
  }
  ```

### Phase 3: Update Athletes Listing Page

#### 3.1 Convert Athletes Page to Server Component
- [ ] Update `/src/app/athletes/page.tsx`:
  - Remove `ACTIVE_ATHLETES` import
  - Fetch approved athletes from database
  - Handle loading and error states
  - Pass athlete data to client components

#### 3.2 Update MiniAthleteCard Component
- [ ] Modify `/src/components/mini-athlete-card.tsx`:
  - Accept database athlete data structure
  - Display profile image from R2 Bucket from Cloudflare
  - Show actual sport and city
  - Link to athlete detail page using database ID

### Phase 4: Athlete Detail Page Updates

#### 4.1 Update Athlete Detail Page
- [ ] Modify `/src/app/athletes/[id]/page.tsx`:
  - Fetch athlete data from database instead of hardcoded array
  - Handle case when athlete not found
  - Pass real data to child components

#### 4.2 Update Campaign Components
- [ ] Leave campaign-related components untouched as much as you can for now (as requested)
- [ ] Focus on displaying athlete profile information

### Phase 5: Story Component Redesign

#### 5.1 Replace Campaign Story Component
- [ ] Remove the current `/src/app/athletes/[id]/campaigns/components/campaign-story-content.tsx` usage
- [ ] Create new component `/src/app/athletes/[id]/components/athlete-story.tsx`:
  - Fetch athlete's story answers from database
  - Match questions from `STORY_CATEGORIES` constant
  - Display Q&A in clean, modern design similar to dashboard story builder
  - Show only answered questions
  - Group by category with expandable sections

### Phase 6: Media Gallery Component

#### 6.1 Reuse and Adapt MediaGallery Component
- [ ] **REUSE** existing `/src/components/campaign/media.tsx`:
  - Create adapter function to transform database media to `MediaItem` type
  - Map database fields: `mediaId` → `src` using API routes (`/api/media/${mediaId}.${ext}`)
  - Use `thumbnailId` for video thumbnails (`/api/thumbnail/${thumbnailId}.jpg`)
  - Extract file extension from `originalFilename`
  - Keep all existing lightbox and video functionality
- [ ] Create wrapper component `/src/app/athletes/[id]/components/athlete-media-gallery.tsx`:
  - Fetch media from `ap_athlete_media` table
  - Transform data and pass to existing MediaGallery
  - Sort by `orderIndex`
  - Handle authentication for media access

### Phase 7: Achievements Display

#### 7.1 Replace Achievements Component
- [ ] **DELETE** `/src/app/athletes/[id]/campaigns/components/achievements-tab-content.tsx` (too complex for our needs)
- [ ] Create new simple component `/src/app/athletes/[id]/components/athlete-achievements.tsx`:
  - Fetch from `ap_athlete_achievements` table
  - Display in clean timeline format (newest first)
  - Show: competition name, year, category, place
  - Simple badge colors for 1st (gold), 2nd (silver), 3rd (bronze)
  - Group by year with expandable sections

### Phase 8: Integration and Testing

#### 8.1 Component Integration
- [ ] Ensure all components work together on athlete detail page
- [ ] Add proper loading states and skeletons
- [ ] Handle edge cases (no media, no story, etc.)

#### 8.2 Performance Optimization
- [ ] Implement pagination for athletes list if needed
- [ ] Add image optimization for media gallery
- [ ] Consider implementing infinite scroll for large lists

### Phase 9: UI/UX Enhancements

#### 9.1 Responsive Design
- [ ] Ensure mobile-friendly layout for all components
- [ ] Test on various screen sizes
- [ ] Optimize touch interactions for gallery

#### 9.2 Accessibility
- [ ] Add proper ARIA labels
- [ ] Ensure keyboard navigation works
- [ ] Test with screen readers

### Phase 10: Clean Up

#### 10.1 Remove Hardcoded Data
- [ ] Delete or archive `ACTIVE_ATHLETES` constant
- [ ] Remove any references to hardcoded athlete data
- [ ] Update any tests that rely on hardcoded data

## Technical Considerations

1. **Database Queries**: Use proper JOINs to minimize database calls
2. **Caching**: Implement appropriate caching strategy for athlete data
3. **Image Optimization**: Use Next.js Image component with R2 Bucket URLs
4. **Error Handling**: Graceful fallbacks for missing data
5. **SEO**: Ensure proper meta tags for athlete pages
6. **Performance**: Consider using React Suspense for data fetching

## Migration Strategy

1. Implement new functionality alongside existing code
2. Test thoroughly with real athlete data
3. Gradually switch from hardcoded to database data
4. Monitor for any issues
5. Remove old code once stable

## Important Implementation Notes

### Media Access
- Media files are served through authenticated API routes (`/api/media/[mediaId]`)
- Not directly accessible via public URLs
- Use existing API route pattern for security

### Profile Images
- Athlete profile images should use the first photo from their media gallery
- Fallback to a default avatar if no media exists
- Consider creating a specific API route for profile images

### Data Fetching Strategy
- Use Server Components for initial data fetching
- Consider implementing React Query for client-side data management
- Add proper caching headers to API responses

## Success Criteria

- All approved athletes appear on the athletes page
- Each athlete's profile shows their actual data from registration
- Story (Q&A) displays in clean, modern format
- Media gallery shows all uploaded photos/videos with proper authentication
- Achievements are listed chronologically
- No hardcoded athlete data remains in the codebase
- Media files remain secure and only accessible through the app