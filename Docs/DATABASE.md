# Database Schema & Management

## Database Management
- Always review generated migrations before applying
- Use `db:push` for quick development iterations
- Use `db:generate` + `db:migrate` for production changes
- Docker containers required for local PostgreSQL

## Database Operations Commands
```bash
npm run db:studio        # Open visual database explorer
npm run db:push          # Quick schema sync (development only)
npm run db:generate      # Generate migration files (review before applying)
npm run db:migrate       # Apply migrations
npm run db:reset         # Clear, migrate, and seed database
```

## Database Schema

### Users Table (`ap_user`)
Extended with athlete-specific fields:
- `role` (enum: 'athlete', 'fan') - Determines registration flow
- `fullName`, `dateOfBirth`, `phone` - Personal information
- `sport`, `city`, `country`, `clubAffiliation` - Athletic details
- `parentEmail`, `parentPhone` - Required for minors (<18)
- `profileStatus` (enum: 'incomplete', 'pending_approval', 'approved', 'rejected')
- `emailVerified` - Timestamp of email verification

### Athlete Achievements (`ap_athlete_achievements`)
- Links to user via `userId` with cascade delete
- Fields: `competitionName`, `year`, `category`, `place`, `additionalInfo`
- Supports 1-10 achievements per athlete
- Indexes for performance on userId

### Athlete Media (`ap_athlete_media`)
- Stores media metadata and upload status
- Fields: `type`, `mediaId`, `originalFilename`, `fileSizeBytes`
- Video fields: `durationSeconds`, `thumbnailId`
- Dimensions: `width`, `height`
- Status tracking: `uploadStatus`, `errorMessage`
- Order management: `orderIndex`

### Athlete Story Answers (`ap_athlete_story_answers`)
- Question-based content storage
- Fields: `questionId`, `categoryId`, `answer`, `charCount`
- Unique constraint on (userId, questionId)
- Indexes for category queries

### Sessions (`ap_session`)
- Session ID (hashed token)
- User ID reference
- Expiry timestamp
- Automatic cleanup of expired sessions

### Email Verification (`ap_verify_email_tokens`)
- 32-character tokens with 7-day expiry
- Verification endpoint: `/api/login/verify-email?token=XXX`

### Campaign Tables
- `ap_campaigns` - Main campaign data
- `ap_campaign_payments` - Payment tracking for real-time progress
- Campaign IDs in URLs differ from database IDs for security

## Database Best Practices
- Use transactions for multi-table operations
- Implement proper indexes for query performance
- Use cascade delete where appropriate
- Regular cleanup of expired tokens and sessions
- Backup strategy for production data