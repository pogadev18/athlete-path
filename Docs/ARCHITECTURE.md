# Architecture Overview

## Layered Architecture

The codebase follows a clean architecture pattern with clear separation of concerns:

1. **Data Access Layer** (`/src/data-access/`): Database queries using Drizzle ORM
2. **Use Case Layer** (`/src/use-cases/`): Business logic and validation
3. **Server Actions**: Form submissions and mutations using `zsa` for type safety
4. **Components**: Server and Client components in `/src/app/` and `/src/components/`

## Key Directories

### Application Structure
- `/src/app/` - Next.js pages and API routes
- `/src/components/ui/` - Reusable UI components
- `/src/components/dashboard/` - Dashboard-specific components
- `/src/db/schema/` - Database schema definitions
- `/src/emails/` - React Email templates
- `/src/hooks/` - Custom React hooks
- `/drizzle/` - Database migrations

### Registration Flow Structure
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

### Dashboard Flow Structure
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

## Detailed Directory Structure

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

## Campaign Progress System

The platform tracks campaign funding in real-time:
1. Stripe webhook (`/api/webhooks/stripe`) processes payment events
2. Payment data stored in `ap_campaign_payments` table
3. Progress calculations use `unstable_cache` for performance
4. Cache invalidation via `revalidateTag('campaign-progress')`
5. Platform fee: 20% of gross amount

## Server Components & Actions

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