# AthletePath.pro - Athlete Registration & Onboarding PRD

## Current Implementation Status

### What's Already Built (As of July 2025)

The platform has evolved from a basic registration system to include a comprehensive multi-step athlete registration flow:

#### Enhanced Registration Flow (Phase 1 - COMPLETED)
- **Role Selection Page** at `/sign-up`:
  - Clean card-based UI for choosing between Athlete and Fan roles
  - Athlete card highlights key benefits (showcase achievements, receive donations, launch campaigns)
  - Fan card emphasizes supporting Romanian athletes
  - Mobile-responsive design with hover effects

- **Fan Registration** at `/sign-up/fan`:
  - Original simple registration flow preserved
  - Email, password, and password confirmation
  - Maintains existing functionality for non-athlete users

- **Multi-Step Athlete Registration** at `/sign-up/athlete`:
  - **3-step process with visual progress indicator**
  - **Session storage for form persistence** (data saved between steps)
  - **Step 1: Personal Information (33% progress)**
    - Full name with Romanian character support
    - Email with duplicate validation
    - Password fields with confirmation
    - Date of birth with calendar picker (minimum age: 9 years)
    - Phone number with Romanian format auto-formatting
    - Sport selection dropdown (18 sports + "Other")
    - City selection dropdown (42 Romanian cities)
    - Optional club affiliation
    - **Age-based conditional logic**: Shows parent/guardian fields for minors (<18)
    - Parent email validation (must differ from athlete email)
  
  - **Step 2: Sports Achievements (66% progress)**
    - Dynamic form supporting 1-10 achievements
    - Competition name, year (last 10 years dropdown), category, place (1-50)
    - Optional additional info field (50 chars max)
    - Add/remove achievement functionality
    - Minimum 1 achievement required for registration
  
  - **Step 3: Legal Consent (100% progress)**
    - Terms & Conditions and Privacy Policy checkboxes
    - Clear explanation of consent document process
    - Parent consent confirmation for minors
    - Submit button triggers complete registration

- **Post-Registration Flow**:
  - Automatic login after successful registration
  - Redirect to athlete's dashboard
  - Welcome email with personalized greeting
  - Consent form attachments included
  - Parent notification email for minor athletes

#### Email Verification System
- **Verification token** generation (32 characters, 7-day expiry)
- **Email notification** in Romanian containing:
  - Verification link to `/api/login/verify-email?token=XXX`
  - Two PDF attachments: adult consent form and minor consent form
  - Instructions to print, sign, and email consent forms to contact@athletepath.pro
- **Verification endpoint** that:
  - Validates token and updates emailVerified timestamp
  - Redirects to `/verify-success` page

#### Authentication & Session Management
- **Custom session implementation** (not using NextAuth)
- **HTTP-only cookies** with 30-day duration
- **Session refresh** mechanism (extends sessions accessed within 15 days of expiry)
- **Google OAuth** support as alternative registration method

#### Current Database Schema
```sql
-- Users table (ap_user) - UPDATED
- id (serial primary key)
- email (unique)
- emailVerified (timestamp)
- role (enum: 'athlete', 'fan') DEFAULT 'fan'
- date_of_birth (timestamp)
- phone (text)
- full_name (text)
- sport (text)
- country (text) DEFAULT 'Romania'
- city (text)
- club_affiliation (text)
- parent_email (text)
- parent_phone (text)
- profile_status (enum: 'incomplete', 'pending_approval', 'approved', 'rejected') DEFAULT 'incomplete'

-- Athlete Achievements table (ap_athlete_achievements) - NEW
- id (serial primary key)
- userId (references ap_user, cascade delete)
- competition_name (text, required)
- year (integer, required)
- category (text)
- place (integer)
- additional_info (text)
- created_at (timestamp)

-- Accounts table (ap_accounts)
- id (serial primary key)
- userId (references ap_user)
- accountType ('email' or 'google')
- password (hashed, for email accounts)
- salt (for password hashing)
- createdAt, updatedAt

-- Profiles table (ap_profile)
- id (serial primary key)
- userId (references ap_user)
- displayName (uses full_name for athletes, auto-generated for fans)
- bio (text, optional)
- imageId (optional)

-- Email verification tokens (ap_verify_email_tokens)
- id (serial primary key)
- userId (references ap_user)
- token (unique)
- expiresAt

-- Sessions table (ap_session)
- id (text primary key - hashed token)
- userId (references ap_user)
- expiresAt
```

### Phase 1 Implementation Details

#### Technical Implementation
- **Frontend Structure**:
  - Role selection at `/src/app/(auth)/sign-up/page.tsx`
  - Fan registration moved to `/src/app/(auth)/sign-up/fan/`
  - Athlete registration at `/src/app/(auth)/sign-up/athlete/`
  - Reusable components: `progress-bar.tsx`, `step-navigation.tsx`
  - Step components in `/athlete/steps/`: `personal-info.tsx`, `achievements.tsx`, `consent.tsx`

- **Backend Implementation**:
  - New `registerAthleteUseCase` in `/src/use-cases/users.tsx`
  - `athleteSignUpAction` server action with Zod validation
  - New data access functions in `/src/data-access/achievements.ts`
  - Extended `createUser` function to accept additional fields

- **Key Features Implemented**:
  - Form data persistence using sessionStorage
  - Romanian phone number formatting (+40 prefix)
  - Date validation with `date-fns` library
  - Dynamic form arrays using `react-hook-form`
  - Progress tracking with visual indicators
  - Conditional rendering for minor-specific fields

#### Current Status & Known Issues
1. **Database Migration**: Schema updates need to be applied via `npm run db:push`
2. **Email Templates**: Currently using standard template (personalization pending)
3. **Athlete Dashboard**: Basic placeholder created at `/dashboard/athlete`
4. **Validation Working**: All form validations functional
5. **Data Persistence**: Registration data successfully saved to all tables

### Technical Debt & Next Steps

1. **Immediate Fixes Needed**:
   - Apply database migrations for new columns
   - Update email templates with athlete personalization
   - Create proper athlete dashboard routing

2. **Phase 2 Preparation**:
   - Design athlete dashboard layout
   - Plan profile completion tracking system
   - Create approval workflow structure

3. **Future Improvements**:
   - Add progress save/restore from database
   - Implement profile photo upload during registration
   - Add sport-specific achievement templates
   - Create admin notification for new registrations

---

## Executive Summary

This PRD outlines the implementation plan for a comprehensive athlete registration and onboarding system for AthletePath.pro. The platform aims to connect Romanian athletes with supporters through a structured journey that ensures quality profiles while maintaining a smooth user experience.

**Current State**: Basic email/password registration with email verification (see Current Implementation Status above)
**Target State**: Complete athlete journey with profile management, media uploads, story building, achievements tracking, and campaign management

## Key Business Objectives

1. **Quality Control**: Ensure all athlete profiles meet minimum quality standards before public visibility
2. **Trust Building**: Verify athlete identities and achievements to build supporter confidence
3. **Engagement**: Create compelling athlete profiles that connect emotionally with supporters
4. **Monetization**: Enable athletes to run fundraising campaigns with transparent fee structure (20% platform fee)

## Implementation Phases

### Progress Summary
- ✅ **Phase 1**: Enhanced Registration Flow - **COMPLETED**
- ⏳ **Phase 2**: Athlete Dashboard Foundation - Ready to start
- 📋 **Phase 3-10**: Planned and documented

### Phase 1: Enhanced Registration Flow (Weeks 1-2) ✅ COMPLETED

**Objective**: Implement multi-step registration with role selection and age-based conditional logic

**User Stories**:
- As a user, I can choose between Athlete and Fan roles during registration
- As an athlete, I can complete registration through a 3-step process with progress indicators
- As a minor athlete, I must provide parent/guardian contact information
- As an athlete, I receive email verification and consent documents immediately after registration

**Technical Requirements**:
1. **Role Selection Screen**
   - Two card-based options: Athlete vs Fan
   - Route to appropriate registration flow

2. **Step 1: Personal Information (33% progress)**
   - Form validation:
     - Full name: min 5 chars, letters and spaces only
     - Email: format validation, duplicate check
     - Phone: Romanian format with auto-formatting
     - Date of birth: calendar widget, min age 9 years
   - Sport selection: dropdown with common sports + "Other"
   - Location: Country (Romania) and city dropdowns
   - Optional club affiliation field
   - Conditional fields for minors (< 18):
     - Parent email (must differ from athlete email)
     - Parent phone number

3. **Step 2: Sports Achievements (66% progress)**
   - Dynamic form for 1-10 achievements
   - Fields per achievement:
     - Competition name
     - Year (dropdown, last 10 years)
     - Category (free text with placeholder)
     - Place (numeric, 1-50)
     - Additional info (50 char max)
   - "Add achievement" button
   - Minimum 1 achievement required

4. **Step 3: Legal Consent (100% progress)**
   - Terms & Conditions checkbox
   - Privacy Policy checkbox
   - Info box about consent documents
   - Parent consent confirmation for minors

5. **Post-Registration Flow**
   - Success screen with next steps
   - Automated emails:
     - Verification link
     - Consent documents (PDF attachments)
   - Database updates:
     - Account status: "email_unverified"
     - Profile status: "incomplete"

**Database Schema Updates**:
```sql
-- Add to users table
role ENUM('athlete', 'fan')
date_of_birth DATE
phone VARCHAR(20)
sport VARCHAR(100)
country VARCHAR(100) DEFAULT 'Romania'
city VARCHAR(100)
club_affiliation VARCHAR(200)
parent_email VARCHAR(255)
parent_phone VARCHAR(20)
email_verified_at TIMESTAMP
profile_status ENUM('incomplete', 'pending_approval', 'approved', 'rejected')

-- New achievements table
CREATE TABLE athlete_achievements (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  competition_name VARCHAR(255),
  year INTEGER,
  category VARCHAR(100),
  place INTEGER,
  additional_info VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Phase 2: Athlete Dashboard Foundation (Weeks 3-4)

**Objective**: Create the main dashboard interface with navigation to all athlete features

**User Stories**:
- As an athlete, I can access my dashboard after email verification
- As an athlete, I can see my profile completion status
- As an athlete, I can navigate to different sections of my profile
- As an athlete, I can see when my profile is ready for approval

**Technical Requirements**:
1. **Dashboard Layout**
   - Header with profile completion percentage
   - "Send for Approval" button (disabled until requirements met)
   - Six main section cards:
     - My Profile (with completion indicator)
     - Media (with upload count)
     - My Story (with progress percentage)
     - My Achievements (with count)
     - My Campaigns (with active/total)
     - My Supporters (with total count)

2. **Profile Completion Logic**
   - Track completion requirements:
     - Profile photo uploaded
     - At least 1 media item
     - Story 50% complete
     - At least 2 achievements
   - Update button state based on completion
   - Show completion checklist

3. **Navigation Structure**
   - Each card links to dedicated page
   - Breadcrumb navigation
   - Mobile-responsive design

**API Endpoints**:
- `GET /api/athlete/dashboard` - Dashboard overview data
- `GET /api/athlete/profile-completion` - Completion status
- `POST /api/athlete/submit-for-approval` - Submit profile

### Phase 3: Profile Management (Week 5)

**Objective**: Implement complete profile management with photo upload and account settings

**User Stories**:
- As an athlete, I can upload and manage my profile photo
- As an athlete, I can view my basic information
- As an athlete, I can update my contact information with verification
- As an athlete, I can change my password securely
- As an athlete, I can delete my account

**Technical Requirements**:
1. **Profile Photo Management**
   - Upload specifications:
     - Formats: JPG, PNG
     - Max size: 5MB
     - Auto-compression to 2MB
     - Square crop tool
   - Preview before save
   - Replace existing photo

2. **Information Display**
   - Read-only fields from registration
   - Auto-calculated age
   - Edit restrictions (name changes need admin)

3. **Contact Updates**
   - Email change flow:
     - New email validation
     - Verification email to new address
     - Confirmation required
   - Phone change flow:
     - SMS verification (future phase)
     - Format validation

4. **Security Features**
   - Password change:
     - Current password verification
     - Complexity requirements
     - Email notification
   - Account deletion:
     - Confirmation dialog
     - Soft delete with 30-day recovery
     - Email notification

**File Storage**:
- Integrate with Cloudflare R2
- Image optimization pipeline
- CDN delivery setup

### Phase 4: Media Management (Week 6)

**Objective**: Enable athletes to showcase visual content with storage optimization

**User Stories**:
- As an athlete, I can upload up to 3 photos
- As an athlete, I can upload 1 video (max 60 seconds)
- As an athlete, I can manage and reorder my media
- As an athlete, I see upload progress and errors

**Technical Requirements**:
1. **Upload System**
   - Photo requirements:
     - Formats: JPG, PNG, WebP
     - Max 10MB per photo (compress to 2MB)
     - Resolution: 800x600 to 4000x4000
   - Video requirements:
     - Formats: MP4, MOV
     - Max 30MB, 60 seconds
     - Min resolution: 720p
   - Progress indicators
   - Error handling

2. **Media Management**
   - Drag-and-drop reordering
   - Delete with confirmation
   - Thumbnail generation
   - Gallery preview

3. **Storage Optimization**
   - Client-side compression
   - Progressive upload
   - CDN integration
   - Cleanup on deletion

**Database Schema**:
```sql
CREATE TABLE athlete_media (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  type ENUM('photo', 'video'),
  url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  size_bytes INTEGER,
  duration_seconds INTEGER,
  order_index INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Phase 5: Story Building System (Weeks 7-8)

**Objective**: Implement comprehensive storytelling feature with guided questions

**User Stories**:
- As an athlete, I can answer questions about my sports journey
- As an athlete, I can save my progress and continue later
- As an athlete, I can see my story completion percentage
- As an athlete, I receive writing tips and examples

**Technical Requirements**:
1. **Question Management**
   - 18 questions in 2 categories:
     - Sports Journey (9 questions)
     - Fan Relationships (9 questions)
   - Character counter (100-500 chars)
   - Progress tracking
   - Auto-save functionality

2. **Story Interface**
   - Tabbed or accordion layout
   - Writing tips per question
   - Example answers
   - Quality indicators:
     - Too short warning
     - Optimal length indicator
   - Save button per question

3. **Progress Tracking**
   - Overall percentage
   - Category percentages
   - Visual progress bars
   - Completion badges

**Database Schema**:
```sql
CREATE TABLE athlete_story_answers (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  question_id VARCHAR(50),
  answer TEXT,
  last_updated TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, question_id)
);
```

### Phase 6: Enhanced Achievements (Week 9)

**Objective**: Expand achievements system with approval workflow and visual badges

**User Stories**:
- As an athlete, I can add detailed achievement information
- As an athlete, I can see my achievements in a timeline view
- As an athlete, I can edit achievements (requires re-approval)
- As an admin, I can approve or reject achievement claims

**Technical Requirements**:
1. **Achievement Details**
   - Extended fields:
     - Competition type (National/International/Regional)
     - Month and year
     - Organizer
     - Location
     - Official link
   - Validation rules
   - Duplicate detection

2. **Visual Display**
   - Timeline view by year
   - Medal badges (gold/silver/bronze)
   - Pending/approved status
   - Expandable details

3. **Approval Workflow**
   - Submit for approval
   - Admin review queue
   - Status tracking
   - Email notifications

**Database Updates**:
```sql
ALTER TABLE athlete_achievements ADD
  competition_type ENUM('national', 'international', 'regional'),
  month INTEGER,
  organizer VARCHAR(255),
  location VARCHAR(255),
  official_link VARCHAR(500),
  status ENUM('pending', 'approved', 'rejected'),
  admin_notes TEXT,
  reviewed_at TIMESTAMP,
  reviewed_by INTEGER REFERENCES users(id);
```

### Phase 7: Campaign Management (Weeks 10-11)

**Objective**: Implement fundraising campaign creation and management system

**User Stories**:
- As an athlete, I can create a fundraising campaign
- As an athlete, I can see transparent fee calculations
- As an athlete, I can track campaign progress in real-time
- As an athlete, I can post updates to my campaign

**Technical Requirements**:
1. **Campaign Creation**
   - Form fields:
     - Title (clear, specific)
     - Target amount (300-10,000 EUR)
     - Detailed goal description
     - Budget breakdown (itemized)
     - End date (21-180 days)
   - Fee calculator:
     - Show athlete goal
     - Calculate 20% platform fee
     - Display total to supporters
   - Validation rules

2. **Campaign Management**
   - Real-time progress tracking
   - Update posting (weekly required)
   - Edit capabilities
   - Deadline extension (once)
   - Early closure option

3. **Analytics Dashboard**
   - View counts
   - Conversion rates
   - Average donation
   - Daily/weekly trends
   - Donor demographics

**Integration Requirements**:
- Stripe payment processing
- Webhook handling
- Real-time updates
- Email notifications

### Phase 8: Supporter Management (Week 12)

**Objective**: Build comprehensive supporter relationship management system

**User Stories**:
- As an athlete, I can see all my supporters
- As an athlete, I can track recurring vs one-time support
- As an athlete, I can send thank you messages
- As an athlete, I can see supporter analytics

**Technical Requirements**:
1. **Supporter Dashboard**
   - Key metrics:
     - Total supporters
     - Monthly subscribers
     - Total raised
     - Growth trends
   - Visual charts
   - Export capabilities

2. **Supporter List**
   - Sortable/filterable table:
     - Name/Anonymous
     - Support type
     - Total contributed
     - First/last support date
     - Tier status
   - Bulk actions
   - Search functionality

3. **Communication Tools**
   - Thank you templates
   - Bulk messaging
   - Update broadcasts
   - Engagement tracking

**Database Schema**:
```sql
CREATE TABLE athlete_supporters (
  id SERIAL PRIMARY KEY,
  athlete_id INTEGER REFERENCES users(id),
  supporter_id INTEGER REFERENCES users(id),
  total_contributed DECIMAL(10,2),
  first_support_date DATE,
  last_support_date DATE,
  support_type ENUM('one_time', 'recurring', 'both'),
  tier ENUM('supporter', 'super_fan', 'champion'),
  is_anonymous BOOLEAN DEFAULT FALSE
);
```

### Phase 9: Admin Review System (Week 13)

**Objective**: Implement comprehensive admin tools for profile approval and verification

**User Stories**:
- As an admin, I can review pending athlete profiles
- As an admin, I can verify achievements and identity
- As an admin, I can approve, reject, or request more information
- As an admin, I can schedule and conduct verification calls

**Technical Requirements**:
1. **Review Queue**
   - Filterable list of pending profiles
   - Priority indicators
   - Bulk actions
   - Search and sort

2. **Review Interface**
   - Full profile preview
   - Checklist validation
   - Achievement verification tools
   - Note-taking system
   - Decision workflow

3. **Verification Process**
   - Call scheduling system
   - Video call integration
   - Checklist for calls
   - Documentation upload
   - Decision recording

**Admin Tools**:
- Dashboard with queue stats
- Performance metrics
- Automated reminders
- Audit trail

### Phase 10: Mobile Optimization & Polish (Week 14)

**Objective**: Ensure perfect mobile experience and address edge cases

**User Stories**:
- As an athlete, I can complete the entire journey on mobile
- As an athlete, I receive helpful error messages
- As an athlete, I can recover from interruptions
- As an athlete, I have a smooth, polished experience

**Technical Requirements**:
1. **Mobile Optimization**
   - Responsive layouts
   - Touch-friendly controls
   - Mobile-specific features
   - Performance optimization

2. **Edge Cases**
   - Network interruption handling
   - Session management
   - Data recovery
   - Graceful degradation

3. **Polish Items**
   - Loading states
   - Error boundaries
   - Success feedback
   - Micro-interactions
   - Accessibility (WCAG 2.1)

## Technical Architecture

### Frontend Architecture
- Next.js App Router for all athlete pages
- Server Components for data fetching
- Client Components for interactivity
- React Query for state management
- Zod for form validation
- Tailwind CSS for styling

### Backend Architecture
- Server Actions for mutations
- API routes for complex operations
- Drizzle ORM for database operations
- Background jobs for email/notifications
- Redis for caching (future)

### Infrastructure
- Cloudflare R2 for media storage
- AWS SES for transactional emails
- Stripe for payment processing
- PostgreSQL for data persistence
- Next.js Edge Runtime for performance

## Success Metrics

1. **Registration Completion Rate**: Target 70% of started registrations
2. **Profile Approval Rate**: Target 80% of submitted profiles approved
3. **Time to First Campaign**: Target < 7 days from approval
4. **Media Upload Rate**: Target 90% of athletes upload media
5. **Story Completion Rate**: Target 60% complete full story

## Risk Mitigation

1. **Storage Costs**: Implement compression and limits
2. **Verification Overhead**: Automate initial checks
3. **User Drop-off**: Progressive disclosure, save progress
4. **Content Quality**: Provide examples and guidance
5. **Technical Complexity**: Phased rollout with feature flags

## Future Enhancements

1. **Instagram Integration**: Display social media content
2. **AI-Powered Story Assistant**: Help athletes write compelling stories
3. **Advanced Analytics**: Detailed supporter insights
4. **Mobile App**: Native iOS/Android applications
5. **Multi-language Support**: Expand beyond Romanian market

## Conclusion

This phased approach allows for iterative development while maintaining a clear path to the complete athlete journey. Each phase builds upon the previous, ensuring a stable foundation while delivering value incrementally. The modular architecture supports future enhancements and scaling as the platform grows.