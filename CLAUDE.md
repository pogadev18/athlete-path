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

### Campaign Progress System
The platform tracks campaign funding in real-time:
1. Stripe webhook (`/api/webhooks/stripe`) processes payment events
2. Payment data stored in `ap_campaign_payments` table
3. Progress calculations use `unstable_cache` for performance
4. Cache invalidation via `revalidateTag('campaign-progress')`
5. Platform fee: 20% of gross amount

### Authentication Flow
- Custom implementation in `/src/auth.ts`
- Supports email/password and Google OAuth
- Session management with HTTP-only cookies
- Magic link authentication available

## Important Development Notes

### Database Management
- Always review generated migrations before applying
- Use `db:push` for quick development iterations
- Use `db:generate` + `db:migrate` for production changes
- Docker containers required for local PostgreSQL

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