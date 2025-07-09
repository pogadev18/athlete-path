# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A comprehensive ecosystem for Romanian athletes, built with Next.js 14 and TypeScript, that combines crowdfunding with access to sports specialists - think GoFundMe meets a sports development network, connecting athletes not just with funding but also sports psychologists, medical clinics, and nutrition experts.

**Tech Stack:**
- Next.js 14.2.26 with App Router
- TypeScript (strict mode)
- PostgreSQL with Drizzle ORM
- Stripe for payments
- AWS S3 / Cloudflare R2 for file storage
- React Query for state management
- Tailwind CSS with Radix UI components

## Essential Commands

### Development
```bash
npm run dev              # Start development server (localhost:3000)
npm run stripe:listen    # Listen to Stripe webhooks locally (required for payments)
```

### Database Operations
```bash
npm run db:studio        # Open visual database explorer
npm run db:push          # Quick schema sync (development only)
npm run db:generate      # Generate migration files (review before applying)
npm run db:migrate       # Apply migrations
npm run db:reset         # Clear, migrate, and seed database
```

### Code Quality
```bash
npm test                 # Run tests with Vitest
npm run test:coverage    # Generate coverage report
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run build            # Build for production
```

## Standard Workflow
1. First think through the problem, read the codebase for relevant files, and write a plan to tasks/todo.md.
2. The plan should have a list of todo items that you can check off as you complete them
3. Before you begin working, check in with me and I will verify the plan.
4. Then, begin working on the todo items, marking them as complete as you go.
5. Please every step of the way just give me a high level explanation of what changes you made
6. Make every task and code change you do as simple as possible. We want to avoid making any massive or complex changes. Every change should impact as little code as possible. Everything is about simplicity.
7. Finally, add a review section to the [todo.md](http://todo.md/) file with a summary of the changes you made and any other relevant information.

## Architecture Overview

### Layered Architecture
The codebase follows a clean architecture pattern with clear separation of concerns:

1. **Data Access Layer** (`/src/data-access/`): Database queries using Drizzle ORM
2. **Use Case Layer** (`/src/use-cases/`): Business logic and validation
3. **Server Actions**: Form submissions and mutations using `zsa` for type safety
4. **Components**: Server and Client components in `/src/app/` and `/src/components/`

### Key Directories
- `/src/app/` - Next.js pages and API routes
- `/src/components/ui/` - Reusable UI components
- `/src/components/dashboard/` - Dashboard-specific components
- `/src/db/schema/` - Database schema definitions
- `/src/emails/` - React Email templates
- `/src/hooks/` - Custom React hooks
- `/drizzle/` - Database migrations

#### Registration Flow Structure
- `/src/app/(auth)/sign-up/` - Role selection page
- `/src/app/(auth)/sign-up/fan/` - Simple fan registration
- `/src/app/(auth)/sign-up/athlete/` - Multi-step athlete registration
- `/src/app/(auth)/sign-up/athlete/steps/` - Individual step components:
  - `personal-info.tsx` - Step 1 (personal information)
  - `achievements.tsx` - Step 2 (sports achievements)
  - `consent.tsx` - Step 3 (legal consent)
- `/src/components/auth/` - Reusable components:
  - `progress-bar.tsx` - Visual progress indicator
  - `step-navigation.tsx` - Navigation between steps
- `/src/use-cases/users.tsx` - `registerAthleteUseCase` business logic
- `/src/data-access/achievements.ts` - Achievement database operations

#### Dashboard Flow Structure
- `/src/app/dashboard/athlete/` - Main athlete dashboard with completion tracking
- `/src/app/dashboard/athlete/profile/` - Profile management section
- `/src/app/dashboard/athlete/media/` - Media upload and management
- `/src/app/dashboard/athlete/story/` - Story builder interface
- `/src/app/dashboard/athlete/achievements/` - Achievement management
- `/src/app/dashboard/athlete/campaigns/` - Campaign creation and management
- `/src/app/dashboard/athlete/supporters/` - Supporter relationship management
- `/src/components/dashboard/` - Reusable dashboard components:
  - `profile-completion-bar.tsx` - Progress visualization component
  - `dashboard-section-card.tsx` - Section navigation cards
- `/src/use-cases/profile-completion.ts` - Profile completion business logic
- `/src/data-access/profile-completion.ts` - Profile completion data queries

### Campaign Progress System
The platform tracks campaign funding in real-time:
1. Stripe webhook (`/api/webhooks/stripe`) processes payment events
2. Payment data stored in `ap_campaign_payments` table
3. Progress calculations use `unstable_cache` for performance
4. Cache invalidation via `revalidateTag('campaign-progress')`
5. Platform fee: 20% of gross amount

### Authentication & Registration Flow

#### Core Authentication System
- **Custom implementation** in `/src/auth.ts` and `/src/lib/session.ts`
- **Session Management**:
  - HTTP-only cookies with secure flag in production
  - 30-day session duration with 15-day refresh interval
  - Session tokens: 20-byte random values encoded in base32
  - Automatic session extension when accessed within 15 days of expiry
  - Force logout on all devices after password change

#### Authentication Methods
1. **Email/Password**: Traditional registration with PBKDF2 hashing
2. **Google OAuth**: Full OAuth2 flow using Arctic library
3. **Magic Link**: Email-based passwordless (partial implementation)

#### Security Features
- **Rate Limiting** (in-memory with configurable windows):
  - Global authenticated: 10 requests per 10 seconds per user
  - Registration: 3 attempts per 30 seconds per IP
  - Login: 3 attempts per 10 seconds per email
  - Password reset: 1 request per 30 seconds per email
- **Error Handling**: Public vs private error distinction
- **Authentication Wrappers**:
  - `authenticatedAction`: For logged-in users
  - `unauthenticatedAction`: For public actions

#### Registration System

**Role Selection** (`/sign-up`):
- Card-based UI for choosing between Athlete and Fan roles
- Athletes get 3-step registration process
- Fans use simplified single-step flow

**Multi-Step Athlete Registration** (`/sign-up/athlete`):
- **Step 1: Personal Information (33% progress)**
  - Full name, email, password (min 8 characters)
  - Date of birth (minimum age: 9 years)
  - Phone number with Romanian format auto-formatting (+40)
  - Sport selection (18 sports + "Other")
  - City selection (42 Romanian cities)
  - Optional club affiliation
  - Age-based conditional logic: parent/guardian fields for minors (<18)
  - Parent email validation (must differ from athlete email)

- **Step 2: Sports Achievements (66% progress)**
  - Dynamic form supporting 1-10 achievements
  - Fields: competition name, year, category, place, additional info
  - Minimum 1 achievement required for registration
  - Year validation (last 10 years from registration)

- **Step 3: Legal Consent (100% progress)**
  - Terms & Conditions and Privacy Policy checkboxes
  - Parent consent confirmation for minors
  - Consent document process explanation

**Fan Registration** (`/sign-up/fan`):
- Simple single-step form
- Email and password only
- Automatic random display name generation

**Post-Registration Flow**:
- Automatic login after successful registration
- Email verification with 7-day token expiry
- Consent form attachments:
  - `formular_consimtamant_majori.docx` for adults
  - `formular_consimtamant_minori.docx` for minors
- Parent notification email for minor athletes
- Redirect to appropriate dashboard (athlete/fan)

**Technical Implementation**:
- Form data persistence using sessionStorage
- Progress tracking with visual indicators
- Romanian phone number formatting
- Date validation with `date-fns` library
- Dynamic form arrays using `react-hook-form`
- Server actions with `zsa` validation
- Rate limiting on all registration endpoints

#### Sign-In Flow

**Email/Password Login** (`/sign-in/email`):
- Standard email/password authentication
- Rate limited: 3 attempts per 10 seconds per email
- Session creation with 30-day expiry
- Redirects to dashboard after successful login

**Password Reset Flow**:
1. **Forgot Password** (`/sign-in/forgot-password`):
   - Email input with validation
   - Rate limiting: 1 request per 30 seconds per email
   - Sends reset email with secure token

2. **Reset Password** (`/reset-password`):
   - Token validation from email link
   - New password input (min 8 characters)
   - Rate limited: 2 attempts per 30 seconds per IP
   - Invalidates all user sessions after password change
   - Email notification sent on successful reset

**Google OAuth** (`/api/login/google`):
- Full OAuth2 implementation using Arctic library
- Creates user account if not exists
- Links to existing account if email matches
- Automatic profile creation with Google data
- Handles both athlete and fan roles

**Magic Link** (Partial Implementation):
- Email template exists (`/src/emails/magic-link.tsx`)
- Basic action structure present
- Full token generation/validation not yet implemented

#### Athlete Dashboard System

**Dashboard Structure** (`/dashboard/athlete`):
- Main dashboard with profile completion percentage bar
- Six section cards with status indicators and navigation
- "Send for Approval" button (enabled when profile is 100% complete)
- Status-based alerts for pending approval and approved states
- Mobile-responsive grid layout with Romanian language interface

**Dashboard Sections**:
- `/dashboard/athlete/profile` - Profile management with photo upload and security features
- `/dashboard/athlete/media` - Media upload system with drag-and-drop
- `/dashboard/athlete/story` - Story builder with guided questions
- `/dashboard/athlete/achievements` - Full CRUD achievement management
- `/dashboard/athlete/campaigns` - Campaign management (requires profile approval)
- `/dashboard/athlete/supporters` - Supporter relationship management

**Profile Completion Tracking**:
- Real-time calculation of completion percentage
- Four tracked sections:
  - Profile Photo: Checks for uploaded image
  - Achievements: Minimum 2 required
  - Media: At least 1 photo or video
  - Story: 50% completion (9 out of 18 questions)
- Dynamic status updates as athletes progress

**Approval Workflow**:
- Server action to update profile status
- Validation of all requirements before submission
- Campaign creation disabled until approved
- Visual feedback for different states
- Rate limited: 3 submissions per day

**Technical Implementation**:
- **Data Layer**: `/src/data-access/profile-completion.ts`
- **Business Logic**: `/src/use-cases/profile-completion.ts`
- **UI Components**: 
  - `/src/components/dashboard/profile-completion-bar.tsx`
  - `/src/components/dashboard/dashboard-section-card.tsx`
- **Server Actions**: Type-safe with `zsa` validation
- **Navigation**: Breadcrumb navigation on all pages

#### Enhanced Dashboard Features

**Profile Management** (`/dashboard/athlete/profile`):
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

**Achievement Management** (`/dashboard/athlete/achievements`):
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

**Media Upload** (`/dashboard/athlete/media`):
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

**Story Builder** (`/dashboard/athlete/story`):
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

#### Dashboard Architecture
```
/src/app/dashboard/athlete/
├── page.tsx (main dashboard with completion tracking)
├── actions.ts (profile approval with rate limiting)
├── send-for-approval-button.tsx (client component for approval)
├── profile/
│   ├── page.tsx (complete profile management)
│   ├── actions.ts (security actions with rate limiting)
│   ├── password-change-form.tsx (password change component)
│   └── delete-account-dialog.tsx (account deletion component)
├── media/
│   ├── page.tsx (media gallery with upload)
│   ├── actions.ts (CRUD operations with rate limiting)
│   ├── media-upload-container.tsx (upload orchestration)
│   └── components/
│       ├── media-upload-zone.tsx (drag-drop interface)
│       └── media-grid.tsx (gallery with reordering)
├── story/
│   ├── page.tsx (story builder interface)
│   ├── actions.ts (save/delete with rate limiting)
│   ├── components/
│   │   ├── story-builder.tsx (main component)
│   │   ├── story-question-card.tsx (question interface)
│   │   └── story-progress-bar.tsx (progress tracking)
│   └── hooks/
│       └── use-story-autosave.ts (auto-save logic)
├── achievements/
│   ├── page.tsx (server component wrapper)
│   ├── actions.ts (CRUD with rate limiting)
│   ├── achievements-client.tsx (client interface)
│   ├── achievement-form.tsx (add/edit form)
│   └── delete-achievement-dialog.tsx (delete confirmation)
├── campaigns/page.tsx (campaign management, requires approval)
└── supporters/page.tsx (supporter management)

/src/components/dashboard/
├── profile-completion-bar.tsx (progress visualization)
└── dashboard-section-card.tsx (reusable section cards)

/src/emails/
├── verify-email.tsx (verification with consent attachments)
├── password-changed.tsx (security notification)
├── account-deleted.tsx (deletion confirmation)
├── magic-link.tsx (passwordless login)
└── parent-notification.tsx (minor registration)

/src/data-access/
├── profile-completion.ts (completion calculations)
├── achievements.ts (CRUD operations)
├── media.ts (upload/management)
└── story.ts (question management)

/src/use-cases/
├── profile-completion.ts (approval workflow)
├── users.ts (registration logic)
├── media.ts (upload validation)
└── story.ts (save/delete logic)
```

## Important Development Notes

### Database Management
- Always review generated migrations before applying
- Use `db:push` for quick development iterations
- Use `db:generate` + `db:migrate` for production changes
- Docker containers required for local PostgreSQL

#### Database Schema

**Users table (`ap_user`)** - Extended with athlete-specific fields:
- `role` (enum: 'athlete', 'fan') - Determines registration flow
- `fullName`, `dateOfBirth`, `phone` - Personal information
- `sport`, `city`, `country`, `clubAffiliation` - Athletic details
- `parentEmail`, `parentPhone` - Required for minors (<18)
- `profileStatus` (enum: 'incomplete', 'pending_approval', 'approved', 'rejected')
- `emailVerified` - Timestamp of email verification

**Athlete Achievements (`ap_athlete_achievements`)**:
- Links to user via `userId` with cascade delete
- Fields: `competitionName`, `year`, `category`, `place`, `additionalInfo`
- Supports 1-10 achievements per athlete
- Indexes for performance on userId

**Athlete Media (`ap_athlete_media`)**:
- Stores media metadata and upload status
- Fields: `type`, `mediaId`, `originalFilename`, `fileSizeBytes`
- Video fields: `durationSeconds`, `thumbnailId`
- Dimensions: `width`, `height`
- Status tracking: `uploadStatus`, `errorMessage`
- Order management: `orderIndex`

**Athlete Story Answers (`ap_athlete_story_answers`)**:
- Question-based content storage
- Fields: `questionId`, `categoryId`, `answer`, `charCount`
- Unique constraint on (userId, questionId)
- Indexes for category queries

**Sessions (`ap_session`)**:
- Session ID (hashed token)
- User ID reference
- Expiry timestamp
- Automatic cleanup of expired sessions

**Email Verification (`ap_verify_email_tokens`)**:
- 32-character tokens with 7-day expiry
- Verification endpoint: `/api/login/verify-email?token=XXX`

### Stripe Integration
- Webhook endpoint expects signature verification
- Payment data cached locally to reduce API dependency
- Test webhook locally with `npm run stripe:listen`
- Campaign IDs in URLs differ from database IDs

### Server Components & Actions
- Prefer Server Components for data fetching
- Use Server Actions for mutations with `authenticatedAction`
- All actions use `zsa` for type-safe validation
- **Rate Limiting on All CRUD Operations**:
  - Security actions: 1-3 attempts/hour
  - Data modifications: 10-30 operations/hour
  - File uploads: 5 uploads/minute
  - Use `rateLimitByKey` from `/src/lib/limiter.ts`
- Error handling with Romanian translations
- Optimistic updates where appropriate

### Testing Strategy
- Unit tests with Vitest
- Component tests with React Testing Library
- API mocking with MSW
- Run single test: `npm test -- path/to/test`

### Performance Considerations
- Images served via Cloudflare R2
- Next.js Image component with proper dimensions
- Database queries optimized with proper indexes
- Cache strategic data with `unstable_cache`

## Common Development Tasks

### Adding a New Feature
1. Create database schema in `/src/db/schema/`
2. Generate and apply migrations
3. Add data access functions in `/src/data-access/`
4. Implement use cases in `/src/use-cases/`
5. Create Server Actions for mutations
6. Build UI components (Server Components preferred)
7. Add tests for critical paths

### Working with Campaigns
- Campaign URLs use custom IDs, not database IDs
- Progress calculations include platform fees
- Newsletter subscriptions captured during checkout
- Email notifications sent for key events

### Working with Athlete Dashboard
- Profile completion calculated in real-time using `/src/data-access/profile-completion.ts`
- Dashboard sections use consistent card components from `/src/components/dashboard/`
- Profile approval workflow managed through `/src/use-cases/profile-completion.ts`
- All dashboard pages include breadcrumb navigation for better UX
- Status-based UI rendering based on `profileStatus` field in database
- Campaign creation disabled until profile status is 'approved'

### Working with Dashboard Features

**Profile Management**:
- Profile photo upload integrated with Cloudflare R2
- Password change with PBKDF2 hashing and session cleanup
- Account deletion with cascade behavior
- Security email notifications
- Rate limiting on all actions

**Achievement Management**:
- Full CRUD with min/max validation (2-10 achievements)
- Visual medal badges for placements
- Timeline sorting by year and place
- Form validation with Romanian error messages
- Rate limiting on all operations

**Media Upload**:
- Drag-and-drop with progress tracking
- Video thumbnail generation client-side
- Reorder functionality with drag handles
- Cloudflare R2 storage with secure API endpoints
- Metadata extraction for dimensions and duration

**Story Builder**:
- 18 questions across 5 categories
- Auto-save with debouncing
- Character counting and validation
- Progress tracking with visual indicators
- Example answers for guidance

### Security Best Practices
- All mutations require authentication
- Rate limiting on all CRUD operations
- Public vs private error distinction
- Session invalidation on security actions
- Hard delete with proper cascade behavior
- Romanian language for all user-facing messages

### Environment Variables
Required variables are defined in `.env.example`. Key services:
- DATABASE_URL for PostgreSQL
- STRIPE_* for payment processing
- AWS_* for file storage
- RESEND_API_KEY for emails
- NEXT_PUBLIC_* for client-side config