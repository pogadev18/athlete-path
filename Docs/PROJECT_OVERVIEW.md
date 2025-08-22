# Project Overview

AthletePath is a comprehensive ecosystem for Romanian athletes, built with Next.js 14 and TypeScript, that combines crowdfunding with access to sports specialists - think GoFundMe meets a sports development network, connecting athletes not just with funding but also sports psychologists, medical clinics, and nutrition experts.

## Tech Stack

- **Frontend Framework**: Next.js 14.2.26 with App Router
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL with Drizzle ORM
- **Payments**: Stripe for payment processing
- **File Storage**: AWS S3 / Cloudflare R2 for media storage
- **State Management**: React Query
- **UI**: Tailwind CSS with Radix UI components
- **Email**: Resend for transactional emails

## Key Features

### For Athletes
- Multi-step registration process with parental consent for minors
- Profile builder with achievement tracking
- Media upload (photos and videos)
- Story builder with guided questions
- Campaign creation and management
- Supporter relationship management
- Real-time campaign progress tracking

### For Fans/Supporters
- Simple registration process
- Browse and support athlete campaigns
- Newsletter subscriptions
- Social sharing capabilities
- Benefits for their support (gamification, exposure)

### Platform Features
- Custom authentication system with session management
- Google OAuth integration
- Email verification
- Rate limiting on all critical operations
- Romanian language support throughout
- Mobile-responsive design
- Real-time campaign funding progress
- 20% platform fee on donations