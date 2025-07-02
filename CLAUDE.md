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
- Custom implementation in `/src/auth.ts`
- Supports email/password and Google OAuth
- Session management with HTTP-only cookies (30-day duration)
- Session refresh mechanism (extends sessions accessed within 15 days of expiry)
- Magic link authentication available

#### Enhanced Registration System (Phase 1 - COMPLETED)
The platform features a comprehensive multi-step registration flow:

**Role Selection** (`/sign-up`):
- Card-based UI for choosing between Athlete and Fan roles
- Athletes get 3-step registration process
- Fans use simplified single-step flow

**Multi-Step Athlete Registration** (`/sign-up/athlete`):
- **Step 1: Personal Information (33% progress)**
  - Full name, email, password with validation
  - Date of birth (minimum age: 9 years)
  - Phone number with Romanian format auto-formatting
  - Sport selection (18 sports + "Other")
  - City selection (42 Romanian cities)
  - Optional club affiliation
  - Age-based conditional logic: parent/guardian fields for minors (<18)
  - Parent email validation (must differ from athlete email)

- **Step 2: Sports Achievements (66% progress)**
  - Dynamic form supporting 1-10 achievements
  - Fields: competition name, year, category, place, additional info
  - Minimum 1 achievement required

- **Step 3: Legal Consent (100% progress)**
  - Terms & Conditions and Privacy Policy checkboxes
  - Parent consent confirmation for minors
  - Consent document process explanation

**Post-Registration Flow**:
- Automatic login after successful registration
- Redirect to athlete dashboard
- Email verification with consent form attachments
- Parent notification email for minor athletes

**Technical Implementation**:
- Form data persistence using sessionStorage
- Progress tracking with visual indicators
- Romanian phone number formatting (+40 prefix)
- Date validation with `date-fns` library
- Dynamic form arrays using `react-hook-form`
- Conditional rendering for age-based fields

#### Athlete Dashboard System (Phase 2 - COMPLETED)
The platform features a comprehensive athlete dashboard with profile completion tracking:

**Dashboard Structure** (`/dashboard/athlete`):
- Main dashboard with profile completion percentage bar
- Six section cards with status indicators and navigation
- "Send for Approval" button (enabled when profile is 100% complete)
- Status-based alerts for pending approval and approved states
- Mobile-responsive grid layout with Romanian language interface

**Dashboard Sections**:
- `/dashboard/athlete/profile` - Profile management with photo upload and security features
- `/dashboard/athlete/media` - Media upload system (placeholder for Phase 4)
- `/dashboard/athlete/story` - Story builder interface (placeholder for Phase 5)
- `/dashboard/athlete/achievements` - View achievements from registration
- `/dashboard/athlete/campaigns` - Campaign management (requires profile approval)
- `/dashboard/athlete/supporters` - Supporter relationship management

**Profile Completion Tracking**:
- Real-time calculation of completion percentage based on four sections
- Profile Photo: Checks existing profile table for `imageId`
- Achievements: Counts achievements from registration (minimum 2 required)
- Media: Placeholder returning 0% (to be implemented in Phase 4)
- Story: Placeholder returning 0% (to be implemented in Phase 5)
- Dynamic status updates as athletes progress through sections

**Approval Workflow**:
- Server action to update profile status from 'incomplete' to 'pending_approval'
- Validation ensuring all requirements are met before submission
- Campaign creation disabled until profile is approved
- Visual feedback for different profile states (new, incomplete, pending, approved)

**Technical Implementation**:
- **Data Layer**: `/src/data-access/profile-completion.ts` - Completion calculations
- **Business Logic**: `/src/use-cases/profile-completion.ts` - Approval workflow
- **UI Components**: 
  - `/src/components/dashboard/profile-completion-bar.tsx` - Progress visualization
  - `/src/components/dashboard/dashboard-section-card.tsx` - Reusable section cards
- **Server Actions**: `/src/app/dashboard/athlete/actions.ts` - Profile approval
- **Navigation**: Breadcrumb navigation on all section pages with back buttons

#### Profile Management System (Phase 3 - COMPLETED)
The platform features a comprehensive profile management system with security features:

**Profile Management** (`/dashboard/athlete/profile`):
- Complete athlete information display with organized sections
- Profile photo upload integrated with existing Cloudflare R2 infrastructure
- Auto-calculated age display with Romanian date formatting
- Parent/guardian information for minors with conditional display
- Contact information with email verification status indicators

**Security Features**:
- **Password Change System**:
  - Current password verification required
  - Form validation with password confirmation matching
  - Show/hide password toggles for better user experience
  - Email notifications sent on successful password changes
  - All user sessions invalidated (force re-login on all devices)
  - Professional email template with security tips

- **Account Deletion System**:
  - Modal confirmation dialog with clear warnings
  - Password verification required for account deletion
  - Explicit consent checkbox with consequences explanation
  - Hard delete implementation (permanent, immediate removal)
  - Email notification sent before account deletion
  - All related data cascade deleted (achievements, sessions, profiles)

**Technical Implementation**:
- **Frontend Components**:
  - `/src/app/dashboard/athlete/profile/page.tsx` - Main profile page
  - `/src/app/dashboard/athlete/profile/password-change-form.tsx` - Password change form
  - `/src/app/dashboard/athlete/profile/delete-account-dialog.tsx` - Account deletion dialog
  - `/src/app/dashboard/athlete/profile/actions.ts` - Server actions for security features

- **Email Templates**:
  - `/src/emails/password-changed.tsx` - Password change notification
  - `/src/emails/account-deleted.tsx` - Account deletion confirmation

- **Security Architecture**:
  - Type-safe server actions using `zsa` for validation
  - PBKDF2 password hashing with existing infrastructure
  - Session management with automatic cleanup
  - Hard delete with proper cascade behavior

#### Dashboard Architecture
```
/src/app/dashboard/athlete/
├── page.tsx (main dashboard with completion tracking)
├── actions.ts (server actions for profile approval)
├── profile/
│   ├── page.tsx (complete profile management)
│   ├── actions.ts (password change & account deletion)
│   ├── password-change-form.tsx (password change component)
│   └── delete-account-dialog.tsx (account deletion component)
├── media/page.tsx (media upload placeholder)
├── story/page.tsx (story builder placeholder)
├── achievements/page.tsx (view achievements from registration)
├── campaigns/page.tsx (campaign management, requires approval)
└── supporters/page.tsx (supporter management)

/src/components/dashboard/
├── profile-completion-bar.tsx (progress visualization)
└── dashboard-section-card.tsx (reusable section cards)

/src/emails/
├── password-changed.tsx (password change notification)
└── account-deleted.tsx (account deletion confirmation)

/src/data-access/
└── profile-completion.ts (completion tracking logic)

/src/use-cases/
└── profile-completion.ts (approval workflow business logic)
```

## Important Development Notes

### Database Management
- Always review generated migrations before applying
- Use `db:push` for quick development iterations
- Use `db:generate` + `db:migrate` for production changes
- Docker containers required for local PostgreSQL

#### Current Registration Schema
The enhanced registration system uses these key tables:

**Users table (`ap_user`)** - Extended with athlete-specific fields:
- `role` (enum: 'athlete', 'fan') - Determines registration flow
- `date_of_birth`, `phone`, `full_name`, `sport` - Personal information
- `country` (default: 'Romania'), `city`, `club_affiliation` - Location data
- `parent_email`, `parent_phone` - Required for minors (<18)
- `profile_status` (enum: 'incomplete', 'pending_approval', 'approved', 'rejected')

**Athlete Achievements table (`ap_athlete_achievements`)** - New table:
- Links to user via `userId` with cascade delete
- Fields: `competition_name`, `year`, `category`, `place`, `additional_info`
- Supports 1-10 achievements per athlete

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
- Use Server Actions for mutations
- Implement optimistic updates with React Query
- All actions use `zsa` for type-safe validation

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

### Working with Profile Management
- Profile photo upload integrated with existing Cloudflare R2 infrastructure
- Password change system uses existing PBKDF2 hashing with automatic session cleanup
- Account deletion implements hard delete with cascade behavior for data integrity
- Security features include email notifications using professional templates
- All profile actions use type-safe server actions with `zsa` validation
- Profile page maintains consistency with dashboard card-based layout
- Age calculation and Romanian date formatting handled automatically

### Environment Variables
Required variables are defined in `.env.example`. Key services:
- DATABASE_URL for PostgreSQL
- STRIPE_* for payment processing
- AWS_* for file storage
- RESEND_API_KEY for emails
- NEXT_PUBLIC_* for client-side config