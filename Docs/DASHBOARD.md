# Athlete Dashboard System

## Dashboard Structure (`/dashboard/athlete`)
- Main dashboard with profile completion percentage bar
- Six section cards with status indicators and navigation
- "Send for Approval" button (enabled when profile is 100% complete)
- Status-based alerts for pending approval and approved states
- Mobile-responsive grid layout with Romanian language interface

## Dashboard Sections
- `/dashboard/athlete/profile` - Profile management with photo upload and security features
- `/dashboard/athlete/media` - Media upload system with drag-and-drop
- `/dashboard/athlete/story` - Story builder with guided questions
- `/dashboard/athlete/achievements` - Full CRUD achievement management
- `/dashboard/athlete/campaigns` - Campaign management (requires profile approval)
- `/dashboard/athlete/supporters` - Supporter relationship management

## Profile Completion Tracking
- Real-time calculation of completion percentage
- Four tracked sections:
  - Profile Photo: Checks for uploaded image
  - Achievements: Minimum 2 required
  - Media: At least 1 photo or video
  - Story: 50% completion (9 out of 18 questions)
- Dynamic status updates as athletes progress

## Approval Workflow
- Server action to update profile status
- Validation of all requirements before submission
- Campaign creation disabled until approved
- Visual feedback for different states
- Rate limited: 3 submissions per day

## Technical Implementation
- **Data Layer**: `/src/data-access/profile-completion.ts`
- **Business Logic**: `/src/use-cases/profile-completion.ts`
- **UI Components**: 
  - `/src/components/dashboard/profile-completion-bar.tsx`
  - `/src/components/dashboard/dashboard-section-card.tsx`
- **Server Actions**: Type-safe with `zsa` validation
- **Navigation**: Breadcrumb navigation on all pages

## Enhanced Dashboard Features

### Profile Management (`/dashboard/athlete/profile`)
- Complete athlete information display
- Profile photo upload (Cloudflare R2)
- Age calculation with Romanian formatting
- Parent/guardian info for minors
- Email verification status
- **Security Features**:
  - Password change with email notification
  - Account deletion with confirmation
  - Session invalidation on security actions
  - Rate limiting: 3 password changes/hour, 1 deletion/hour

### Achievement Management (`/dashboard/athlete/achievements`)
- **Full CRUD Operations**:
  - Create new achievements (max 10)
  - Edit existing achievements
  - Delete with minimum 2 validation
- **Visual Features**:
  - Medal badges (🥇🥈🥉🏆)
  - Timeline sorting by year
  - Mobile-responsive dialogs
- **Rate Limiting**:
  - Create: 10/hour
  - Update: 20/hour
  - Delete: 10/hour

### Media Upload (`/dashboard/athlete/media`)
- **File Support**:
  - Photos: JPG, PNG, WebP (max 10MB)
  - Videos: MP4, MOV (max 30MB, 60s)
  - Limits: 3 photos, 1 video per athlete
- **Features**:
  - Drag-and-drop interface
  - Batch upload (4 files max)
  - Video thumbnail generation
  - Drag-to-reorder functionality
  - Progress tracking
- **Rate Limiting**: 5 uploads/minute

### Story Builder (`/dashboard/athlete/story`)
- **Question System**:
  - 18 questions across 5 categories
  - Character validation (100-500)
  - Example answers for guidance
- **Features**:
  - Auto-save with debouncing
  - Progress tracking
  - Tab-based navigation
  - 50% completion required
- **Rate Limiting**: 30 saves/hour

## Working with Dashboard Features

### Profile Management
- Profile photo upload integrated with Cloudflare R2
- Password change with PBKDF2 hashing and session cleanup
- Account deletion with cascade behavior
- Security email notifications
- Rate limiting on all actions

### Achievement Management
- Full CRUD with min/max validation (2-10 achievements)
- Visual medal badges for placements
- Timeline sorting by year and place
- Form validation with Romanian error messages
- Rate limiting on all operations

### Media Upload
- Drag-and-drop with progress tracking
- Video thumbnail generation client-side
- Reorder functionality with drag handles
- Cloudflare R2 storage with secure API endpoints
- Metadata extraction for dimensions and duration

### Story Builder
- 18 questions across 5 categories
- Auto-save with debouncing
- Character counting and validation
- Progress tracking with visual indicators
- Example answers for guidance

## Working with Athlete Dashboard
- Profile completion calculated in real-time using `/src/data-access/profile-completion.ts`
- Dashboard sections use consistent card components from `/src/components/dashboard/`
- Profile approval workflow managed through `/src/use-cases/profile-completion.ts`
- All dashboard pages include breadcrumb navigation for better UX
- Status-based UI rendering based on `profileStatus` field in database
- Campaign creation disabled until profile status is 'approved'