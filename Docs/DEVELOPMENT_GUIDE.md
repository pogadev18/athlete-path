# Development Guide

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

### Following Conventions
When making changes to files, first understand the file's code conventions. Mimic code style, use existing libraries and utilities, and follow existing patterns.
- NEVER assume that a given library is available, even if it is well known. Whenever you write code that uses a library or framework, first check that this codebase already uses the given library. For example, you might look at neighboring files, or check the package.json.
- When you create a new component, first look at existing components to see how they're written; then consider framework choice, naming conventions, typing, and other conventions.
- When you edit a piece of code, first look at the code's surrounding context (especially its imports) to understand the code's choice of frameworks and libraries. Then consider how to make the given change in a way that is most idiomatic.
- Always follow security best practices. Never introduce code that exposes or logs secrets and keys. Never commit secrets or keys to the repository.

### Code Style
- Follow existing patterns in the codebase
- Use TypeScript strict mode
- Prefer Server Components over Client Components - only when it makes sense
- Use server actions for mutations

## Testing Strategy
- Unit tests with Vitest
- Component tests with React Testing Library
- API mocking with MSW
- Run single test: `npm test -- path/to/test`

## Performance Considerations
- Images served via Cloudflare R2
- Next.js Image component with proper dimensions
- Database queries optimized with proper indexes
- Cache strategic data with `unstable_cache`

## Environment Variables
Required variables are defined in `.env.example`. Key services:
- DATABASE_URL for PostgreSQL
- STRIPE_* for payment processing
- AWS_* for file storage
- RESEND_API_KEY for emails
- NEXT_PUBLIC_* for client-side config

## Development Best Practices
1. **Component Structure**:
   - Prefer Server Components for data fetching
   - Use Client Components only when necessary (interactivity)
   - Keep components small and focused

2. **Data Fetching**:
   - Use server actions for mutations
   - Implement proper error handling
   - Add rate limiting to all public endpoints

3. **State Management**:
   - Use React Query for server state
   - Local state with useState/useReducer
   - Form state with react-hook-form

4. **Database Operations**:
   - Always use transactions for multi-table operations
   - Implement proper indexes
   - Use Drizzle ORM for type safety

5. **Error Handling**:
   - Distinguish between public and private errors
   - Log errors appropriately
   - Provide user-friendly error messages in Romanian