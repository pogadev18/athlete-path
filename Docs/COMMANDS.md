# Essential Commands

## Development
```bash
npm run dev              # Start development server (localhost:3000)
npm run stripe:listen    # Listen to Stripe webhooks locally (required for payments)
```

## Database Operations
```bash
npm run db:studio        # Open visual database explorer
npm run db:push          # Quick schema sync (development only)
npm run db:generate      # Generate migration files (review before applying)
npm run db:migrate       # Apply migrations
npm run db:reset         # Clear, migrate, and seed database
```

## Code Quality
```bash
npm test                 # Run tests with Vitest
npm run test:coverage    # Generate coverage report
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run build            # Build for production
```

## Testing
```bash
npm test                 # Run all tests
npm test -- path/to/test # Run single test file
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report
```

## Environment Setup
```bash
cp .env.example .env     # Create environment file
docker-compose up -d     # Start PostgreSQL database
npm install              # Install dependencies
npm run db:push          # Sync database schema
```

## Production Build
```bash
npm run build            # Create production build
npm run start            # Start production server
```