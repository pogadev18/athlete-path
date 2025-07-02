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

### Environment Variables
Required variables are defined in `.env.example`. Key services:
- DATABASE_URL for PostgreSQL
- STRIPE_* for payment processing
- AWS_* for file storage
- RESEND_API_KEY for emails
- NEXT_PUBLIC_* for client-side config