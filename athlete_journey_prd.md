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
3. **Athlete Dashboard**: ✅ **COMPLETED** - Full dashboard with completion tracking and navigation
4. **Validation Working**: All form validations functional
5. **Data Persistence**: Registration data successfully saved to all tables
6. **Profile Completion**: ✅ **COMPLETED** - Real-time tracking and approval workflow implemented
7. **Dashboard Navigation**: ✅ **COMPLETED** - All section routes and breadcrumb navigation working

### Technical Debt & Next Steps

1. **Phase 2 Completed** ✅:
   - ~~Design athlete dashboard layout~~ ✅ DONE
   - ~~Plan profile completion tracking system~~ ✅ DONE
   - ~~Create approval workflow structure~~ ✅ DONE
   - ~~Create proper athlete dashboard routing~~ ✅ DONE

2. **Phase 3 Preparation**:
   - Implement profile photo upload system
   - Design profile editing interface
   - Plan contact information update workflow
   - Create password change functionality

3. **Future Improvements**:
   - Add progress save/restore from database
   - Implement profile photo upload during registration
   - Add sport-specific achievement templates
   - Create admin notification for new registrations
   - Update email templates with athlete personalization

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
- ✅ **Phase 2**: Athlete Dashboard Foundation - **COMPLETED**
- ✅ **Phase 3**: Profile Management - **COMPLETED**
- ✅ **Phase 4**: Media Management - **COMPLETED**
- ✅ **Phase 5**: Story Building System - **COMPLETED**
- ✅ **Phase 6**: Enhanced Achievements - **COMPLETED**
- 📋 **Phase 7-10**: Planned and documented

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

#### Phase 2: Athlete Dashboard Foundation (Weeks 3-4) ✅ COMPLETED

**Objective**: Create the main dashboard interface with navigation to all athlete features and profile completion tracking

**Implementation Summary**:
Phase 2 has been successfully implemented with a comprehensive athlete dashboard that provides:

1. **Profile Completion Tracking System**
   - Real-time calculation of profile completion percentage
   - Tracks completion for: profile photo, media, story, achievements
   - Dynamic status updates as athletes progress through sections
   - Business logic for determining approval readiness

2. **Enhanced Dashboard UI**
   - Interactive progress bar with color-coded status indicators
   - "Send for Approval" button (enabled when profile is 100% complete)
   - Six section cards with visual status indicators and navigation
   - Responsive grid layout optimized for mobile and desktop
   - Romanian language interface throughout

3. **Dashboard Section Navigation**
   - Complete route structure for all athlete features:
     - `/dashboard/athlete/profile` - Profile management (placeholder)
     - `/dashboard/athlete/media` - Media upload (placeholder for Phase 4)
     - `/dashboard/athlete/story` - Story builder (placeholder for Phase 5)
     - `/dashboard/athlete/achievements` - View achievements from registration
     - `/dashboard/athlete/campaigns` - Campaign management (requires approval)
     - `/dashboard/athlete/supporters` - Supporter relationship management
   - Breadcrumb navigation on all section pages
   - Back button functionality to return to main dashboard

4. **Profile Approval Workflow**
   - Server action to update profile status from 'incomplete' to 'pending_approval'
   - Validation ensuring all requirements are met before submission
   - Status-based UI showing different states (new, incomplete, pending, approved)
   - Campaign creation disabled until profile approval

5. **Status-Based Interface**
   - Alert notifications for pending approval and approved states
   - Welcome message with onboarding instructions for new athletes
   - Conditional rendering based on profile completion percentage
   - Visual feedback for completed vs incomplete sections

**Technical Implementation Details**:
- **Data Layer**: `/src/data-access/profile-completion.ts` - Calculates completion percentages
- **Business Logic**: `/src/use-cases/profile-completion.ts` - Handles approval workflow
- **UI Components**: 
  - `/src/components/dashboard/profile-completion-bar.tsx` - Progress visualization
  - `/src/components/dashboard/dashboard-section-card.tsx` - Reusable section cards
- **Pages**: Enhanced main dashboard and placeholder pages for all sections
- **Server Actions**: Profile approval submission with validation

**Current Completion Tracking**:
- Profile Photo: Checks existing profile table for imageId
- Achievements: Counts achievements from registration (minimum 2 required)
- Media: Counts uploaded photos and videos (minimum 1 required) ✅ COMPLETED
- Story: Tracks answered questions with 50% completion requirement ✅ COMPLETED

**Key Features Working**:
- Athletes see 25% completion after registration (achievements section complete)
- Profile approval button disabled until 100% completion
- Navigation to all dashboard sections functional
- Mobile-responsive design tested and working
- Romanian language consistency maintained

**Database Compatibility**:
- Uses existing `profileStatus` field in users table
- No new database migrations required
- Ready for future media and story table implementations

### Phase 3: Profile Management (Week 5) ✅ COMPLETED

**Objective**: Implement complete profile management with photo upload and account settings

**Implementation Summary**:
Phase 3 has been successfully implemented with a comprehensive profile management system that provides:

1. **Profile Information Display**
   - Complete athlete registration data display in organized sections
   - Auto-calculated age from date of birth with Romanian formatting
   - Parent/guardian information for minors with conditional display
   - Contact information with email verification status
   - Profile photo integration with existing upload infrastructure

2. **Profile Photo Management**
   - Integrated existing Cloudflare R2 upload system
   - Upload specifications: JPG, PNG formats, 5MB max size
   - Real-time profile completion percentage updates
   - Rate limiting (3 uploads per minute) for security
   - Image display with fallback to default profile image

3. **Security Features Implementation**
   - **Password Change System**:
     - Current password verification required
     - Minimum 8 character validation with confirmation matching
     - Show/hide password toggles for better UX
     - Email notification sent on successful change
     - All user sessions invalidated (force re-login on all devices)
     - `PasswordChangedEmail` template with security tips

   - **Account Deletion System**:
     - Confirmation dialog with clear warnings about permanent deletion
     - Password verification required for deletion
     - Explicit consent checkbox with consequences explanation
     - **Hard delete implementation** (permanent, immediate removal)
     - Email notification sent before account deletion
     - `AccountDeletedEmail` template explaining permanent nature
     - All related data cascade deleted (achievements, sessions, profiles)

4. **Enhanced User Experience**
   - Card-based layout maintaining dashboard consistency
   - Security settings section with "Danger Zone" for account deletion
   - Clear messaging about permanent nature of account deletion
   - Romanian language interface throughout
   - Mobile-responsive design

**Technical Implementation Details**:
- **Frontend Components**:
  - `/src/app/dashboard/athlete/profile/page.tsx` - Main profile page
  - `/src/app/dashboard/athlete/profile/password-change-form.tsx` - Password change component
  - `/src/app/dashboard/athlete/profile/delete-account-dialog.tsx` - Account deletion component
  - `/src/app/dashboard/athlete/profile/actions.ts` - Server actions for security features

- **Email Templates**:
  - `/src/emails/password-changed.tsx` - Password change notification
  - `/src/emails/account-deleted.tsx` - Account deletion confirmation

- **Security Architecture**:
  - Type-safe server actions using `zsa`
  - Password verification using existing PBKDF2 implementation
  - Session management with automatic cleanup
  - Hard delete with cascade behavior for data integrity

**Key Features Working**:
- Athletes can view all registration information in organized sections
- Profile photo upload contributes to completion tracking
- Password changes force re-authentication on all devices
- Account deletion is permanent with clear user warnings
- Email notifications for all security events
- Mobile-responsive design tested and working

**Database Compatibility**:
- Uses existing profile upload infrastructure
- No new database migrations required
- Maintains referential integrity with cascade deletes
- Ready for Phase 4 media upload implementation

**User Stories Completed**:
✅ As an athlete, I can upload and manage my profile photo  
✅ As an athlete, I can view my basic information  
✅ As an athlete, I can see my contact information  
✅ As an athlete, I can change my password securely  
✅ As an athlete, I can delete my account permanently

### Phase 4: Media Management (Week 6) ✅ COMPLETED

**Objective**: Enable athletes to showcase visual content with storage optimization

**Implementation Summary**:
Phase 4 has been successfully implemented with a comprehensive media management system that provides:

1. **Multi-File Upload System**
   - **Drag-and-drop interface** using react-dropzone with visual feedback
   - **Batch upload support**: Up to 4 files simultaneously
   - **Real-time progress tracking** with individual file status
   - **File validation**: Client-side checks for type, size, and limits
   - **Upload limits**: 3 photos maximum, 1 video maximum per athlete
   - **Supported formats**: 
     - Photos: JPG, PNG, WebP (max 10MB each)
     - Videos: MP4, MOV (max 30MB, 60 seconds)

2. **Advanced Media Features**
   - **Automatic metadata extraction**:
     - Image dimensions (width/height) captured client-side
     - Video duration extracted using HTML5 video API
     - All metadata stored in database for future use
   - **Video thumbnail generation** (Client-side implementation):
     - Automatic thumbnail extraction at 1-second mark
     - Maintains aspect ratio with max 800x600 dimensions
     - JPEG format with 0.8 quality setting
     - Uploaded alongside video for gallery display
   - **Drag-and-drop reordering** using @dnd-kit library:
     - Visual drag handles on hover
     - Smooth animations during reorder
     - Order persisted to database
     - Mobile-friendly touch support

3. **Media Gallery Interface**
   - **Responsive grid layout**: 3 columns desktop, 2 tablet, 1 mobile
   - **Rich media display**:
     - Photos show actual images with hover effects
     - Videos display extracted thumbnails with play button overlay
     - Duration badges on video thumbnails
     - Status indicators (uploading, completed, failed)
   - **Lightbox viewer** for full-size viewing:
     - Full resolution photo display
     - Video playback with native controls
     - Media details (size, dimensions, duration)
   - **Delete functionality** with confirmation dialog
   - **Empty states** with helpful upload prompts

4. **Storage Architecture**
   - **Cloudflare R2 integration** for file storage:
     ```
     users/{userId}/media/
     ├── photos/{mediaId}.{ext}
     ├── videos/{mediaId}.{ext}
     └── thumbnails/{thumbnailId}.jpg
     ```
   - **Secure API endpoints**:
     - `/api/media/[mediaId]` - Serves media files with authentication
     - `/api/thumbnail/[thumbnailId]` - Serves video thumbnails
     - Streaming response for optimal performance
     - Proper content-type headers and caching

5. **Security & Performance**
   - **Authentication**: Only authenticated athletes can upload/view their media
   - **Authorization**: Users can only manage their own media
   - **Rate limiting**: 5 uploads per minute per user
   - **File validation**: Both client and server-side validation
   - **Streaming architecture**: Files streamed through API for security
   - **Optimized loading**: Thumbnails load first, full media on demand

**Technical Implementation Details**:
- **Frontend Components**:
  - `/src/app/dashboard/athlete/media/page.tsx` - Main media page
  - `/src/app/dashboard/athlete/media/media-upload-container.tsx` - Upload orchestration
  - `/src/app/dashboard/athlete/media/components/media-upload-zone.tsx` - Drag-drop interface
  - `/src/app/dashboard/athlete/media/components/media-grid.tsx` - Gallery with reordering
  - `/src/lib/video-thumbnail.ts` - Client-side thumbnail extraction utilities

- **Backend Implementation**:
  - `/src/app/dashboard/athlete/media/actions.ts` - Server actions for CRUD operations
  - `/src/use-cases/media.ts` - Business logic and validation
  - `/src/data-access/media.ts` - Database operations
  - `/src/lib/media-upload.ts` - Upload utilities and path generation
  - `/src/app/api/media/[mediaId]/route.ts` - Media serving endpoint
  - `/src/app/api/thumbnail/[thumbnailId]/route.ts` - Thumbnail serving endpoint
  - `/src/app/api/streams.ts` - Streaming utilities for media proxy

**Database Schema Implemented**:
```sql
CREATE TABLE ap_athlete_media (
  id SERIAL PRIMARY KEY,
  userId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  type ENUM('photo', 'video'),
  mediaId VARCHAR(255) UNIQUE NOT NULL,
  originalFilename VARCHAR(500),
  fileSizeBytes INTEGER,
  width INTEGER,
  height INTEGER,
  durationSeconds INTEGER, -- for videos only
  thumbnailId VARCHAR(255), -- for video thumbnails
  orderIndex INTEGER DEFAULT 0,
  uploadStatus ENUM('uploading', 'processing', 'completed', 'failed') DEFAULT 'uploading',
  errorMessage TEXT,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX athlete_media_user_id_idx ON ap_athlete_media(userId);
CREATE INDEX athlete_media_order_idx ON ap_athlete_media(userId, orderIndex);
```

**Key Features Working**:
- Multi-file drag-and-drop upload with progress tracking ✓
- Automatic video thumbnail extraction and display ✓
- Drag-and-drop reordering with persistence ✓
- Secure media serving through authenticated API ✓
- Real-time profile completion updates ✓
- Full Romanian language interface ✓
- Mobile-responsive design tested and working ✓

**Profile Completion Integration**:
- Media section contributes to overall profile completion
- At least 1 photo or video required for section completion
- Dashboard automatically updates completion percentage
- "Send for Approval" enabled when all sections complete

**User Stories Completed**:
✅ As an athlete, I can upload up to 3 photos  
✅ As an athlete, I can upload 1 video (max 60 seconds)  
✅ As an athlete, I can manage and reorder my media  
✅ As an athlete, I see upload progress and errors  
✅ As an athlete, I see video thumbnails in my gallery  
✅ As an athlete, my media uploads contribute to profile completion

### Phase 5: Story Building System (Weeks 7-8) ✅ COMPLETED

**Objective**: Implement comprehensive storytelling feature with guided questions

**Implementation Summary**:
Phase 5 has been successfully implemented with a complete story building system that provides:

1. **Comprehensive Question System**
   - **18 questions across 5 thematic categories**:
     - **Despre începuturi** (3 questions) - How it all began
     - **Sacrificii și obstacole** (4 questions) - Challenges and defining moments
     - **Visuri și motivație** (3 questions) - Dreams and motivation 
     - **Sprijin și fani** (4 questions) - Support and fan connection
     - **Mesaj pentru generația următoare** (4 questions) - Legacy and inspiration
   - **Rich question content** with thoughtful prompts designed to elicit emotional responses
   - **Example answers** for each question to guide athletes and overcome writer's block
   - **Character validation**: 100-500 characters per answer with real-time feedback

2. **Advanced User Interface**
   - **Tab-based category navigation** with completion indicators
   - **Interactive question cards** with:
     - Real-time character counting with color-coded quality indicators
     - Auto-save functionality with 2-second debouncing
     - Visual status indicators (saving, saved, error states)
     - Example answer toggle for each question
   - **Progressive completion tracking** with visual progress bars
   - **Mobile-responsive design** optimized for all screen sizes

3. **Intelligent Auto-Save System**
   - **Debounced auto-save** (2-second delay) prevents unnecessary API calls
   - **Smart answer deletion**: When text is cleared completely, answer is removed from database
   - **Edge case handling**: Prevents old answers from reappearing on page refresh
   - **Visual feedback** for all save states including deletion ("Se șterge...", "Răspuns șters")
   - **Session persistence** maintains answers across page reloads

4. **Completion Requirements & Tracking**
   - **50% completion requirement**: Minimum 9 out of 18 questions for profile approval
   - **Real-time progress calculation** updates completion percentage as answers are added/removed
   - **Category-specific tracking** shows progress for each thematic section
   - **Dashboard integration** contributes to overall profile completion percentage
   - **Quality validation** ensures answers meet minimum character requirements

5. **Professional User Experience**
   - **Breadcrumb navigation** with clear path back to dashboard
   - **Success celebrations** when minimum completion is reached
   - **Clear guidance** on requirements and progress toward approval
   - **Romanian language interface** throughout all interactions
   - **Consistent design** matching existing dashboard patterns

**Technical Implementation Details**:
- **Frontend Architecture**:
  - `/src/app/dashboard/athlete/story/page.tsx` - Main story interface
  - `/src/app/dashboard/athlete/story/components/story-builder.tsx` - Core orchestration component
  - `/src/app/dashboard/athlete/story/components/story-question-card.tsx` - Individual question interface
  - `/src/app/dashboard/athlete/story/components/story-progress-bar.tsx` - Progress visualization
  - `/src/app/dashboard/athlete/story/hooks/use-story-autosave.ts` - Auto-save logic with deletion handling
  - `/src/app/dashboard/athlete/story/constants/story-questions.ts` - Question definitions and metadata

- **Backend Implementation**:
  - `/src/app/dashboard/athlete/story/actions.ts` - Server actions for CRUD operations
  - `/src/use-cases/story.ts` - Business logic with type-safe validation using `zsa`
  - `/src/data-access/story.ts` - Database operations with completion calculations
  - **Profile completion integration** updates dashboard completion tracking

**Database Schema Implemented**:
```sql
CREATE TABLE ap_athlete_story_answers (
  id SERIAL PRIMARY KEY,
  userId INTEGER REFERENCES ap_user(id) ON DELETE CASCADE,
  questionId VARCHAR(50) NOT NULL,
  categoryId VARCHAR(50) NOT NULL,
  answer TEXT,
  charCount INTEGER DEFAULT 0,
  lastUpdated TIMESTAMP DEFAULT NOW(),
  createdAt TIMESTAMP DEFAULT NOW(),
  UNIQUE(userId, questionId)
);

-- Performance indexes
CREATE INDEX story_answers_user_id_idx ON ap_athlete_story_answers(userId);
CREATE INDEX story_answers_category_idx ON ap_athlete_story_answers(userId, categoryId);
```

**Key Features Working**:
- Complete 18-question story system with thematic organization ✓
- Auto-save with smart deletion handling for edge cases ✓
- Real-time progress tracking with completion validation ✓
- Mobile-responsive interface with professional design ✓
- Integration with profile completion dashboard ✓
- Example answers and guidance for each question ✓
- Character validation with visual quality indicators ✓

**Edge Cases Handled**:
- **Answer deletion**: When users clear text, answers are properly removed from database
- **Session persistence**: Answers preserved across page reloads and navigation
- **Network failures**: Graceful error handling with retry capabilities
- **Validation feedback**: Clear messaging for character requirements and quality
- **Mobile optimization**: Touch-friendly interface with responsive design

**Profile Completion Integration**:
- Story section contributes to overall profile completion percentage
- Requires 50% completion (9 questions) for profile approval eligibility
- Dashboard automatically updates when story milestones are reached
- "Send for Approval" button enabled when all sections including story are complete

**User Stories Completed**:
✅ As an athlete, I can answer guided questions about my sports journey  
✅ As an athlete, I can save my progress and continue later with auto-save  
✅ As an athlete, I can see my story completion percentage in real-time  
✅ As an athlete, I can view example answers to guide my responses  
✅ As an athlete, I can edit or delete my answers with immediate feedback  
✅ As an athlete, my story completion contributes to profile approval eligibility

### Phase 6: Enhanced Achievements (Week 9) ✅ COMPLETED

**Objective**: Expand achievements system with full CRUD capabilities and visual enhancements

**Implementation Summary**:
Phase 6 has been successfully implemented with a comprehensive achievements management system that provides:

1. **Full CRUD Functionality**
   - **Create**: Athletes can add new achievements (maximum 10 total)
   - **Read**: Timeline view with sorting by year and place
   - **Update**: In-place editing with modal forms
   - **Delete**: Confirmation dialogs with minimum 2 achievements validation
   - **Real-time updates**: Profile completion percentage updates automatically

2. **Enhanced User Interface**
   - **Visual medal badges**:
     - 🥇 Gold medal for 1st place
     - 🥈 Silver medal for 2nd place  
     - 🥉 Bronze medal for 3rd place
     - 🏆 Trophy icon for places 4-10
   - **Achievement cards** with organized information display
   - **Count tracking**: Shows current count with min/max indicators
   - **Romanian language** throughout all interfaces
   - **Mobile-responsive** design with dialogs and forms

3. **Advanced Form System**
   - **Dynamic form validation**:
     - Competition name: 5-255 characters
     - Year: Last 20 years only, no future dates
     - Category: 3-100 characters
     - Place: 1-50
     - Additional info: Optional, max 100 characters
   - **Reusable form component** for both add and edit operations
   - **Real-time validation** feedback with error messages
   - **Year dropdown** for better UX

4. **Security & Rate Limiting**
   - **Rate limits implemented**:
     - Create: 10 achievements per hour per user
     - Update: 20 updates per hour per user
     - Delete: 10 deletions per hour per user
   - **User authorization**: Athletes can only manage their own achievements
   - **Server-side validation** using Zod schemas
   - **Error handling** with Romanian translations for all messages

5. **Business Logic Constraints**
   - **Minimum 2 achievements** required for profile completion
   - **Maximum 10 achievements** per athlete
   - **Delete protection**: Cannot delete if it would go below 2 achievements
   - **Auto-approval**: All achievements are instantly approved (admin review for future)

**Technical Implementation Details**:
- **Frontend Components**:
  - `/src/app/dashboard/athlete/achievements/page.tsx` - Server component wrapper
  - `/src/app/dashboard/athlete/achievements/achievements-client.tsx` - Main client interface
  - `/src/app/dashboard/athlete/achievements/achievement-form.tsx` - Reusable form component
  - `/src/app/dashboard/athlete/achievements/delete-achievement-dialog.tsx` - Delete confirmation

- **Backend Implementation**:
  - `/src/app/dashboard/athlete/achievements/actions.ts` - Server actions with rate limiting
  - Existing data access functions enhanced with full CRUD support
  - Integration with `authenticatedAction` and `rateLimitByKey`

- **Key Features Working**:
  - Full CRUD operations with optimistic UI updates ✓
  - Visual medal badges and sorting ✓
  - Min/max validation with user-friendly warnings ✓
  - Rate limiting protection against abuse ✓
  - Profile completion integration ✓
  - Romanian language interface ✓
  - Mobile-responsive design ✓

**Database Schema** (Using existing structure):
```sql
-- No schema changes required for current implementation
-- Using existing ap_athlete_achievements table
-- Future enhancement: Add fields for admin approval workflow
```

**User Stories Completed**:
✅ As an athlete, I can add new achievements after registration  
✅ As an athlete, I can edit my existing achievements  
✅ As an athlete, I can delete achievements (maintaining minimum 2)  
✅ As an athlete, I see visual badges for my placements  
✅ As an athlete, I see my achievements sorted by year and place  
✅ As an athlete, my achievements contribute to profile completion

**Rate Limiting Implementation**:
All dashboard CRUD operations across the platform now include rate limiting:
- **Security actions**: 1-3 attempts per hour for critical operations
- **Data modifications**: 10-30 operations per hour for regular updates
- **Profile submissions**: 3 per day for approval requests
- Consistent error handling with Romanian translations

### Phase 7: Campaign Management (Weeks 10-11)

**Objective**: Implement fundraising campaign creation and management system

**User Stories**:
- As an athlete, I can create a fundraising campaign
- As an athlete, I can see transparent fee calculations
- As an athlete, I can track campaign progress in real-time
- As an athlete, I can post updates to my campaign

- Only one active campaign allowed at a time
- Campaigns require approval before going live
- Minimum goal: 300 EUR
- Maximum goal: 10,000 EUR
- Platform fee: 20% (transparently displayed)
- Minimum duration: 21 days
- Maximum duration: 180 days (3 months). I am not 100% sure yet about the max duration but this needs to be easy to change anytime.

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
   - Daily/weekly trends (nice to have, not a priority for now)
   - Donor demographics (nice to have, not a priority for now)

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
- As an admin, I can approve, reject, or request more information
- As an admin, I can schedule and conduct verification calls (just manually for now)

**Technical Requirements**:
1. **Review Queue**
   - Filterable list of pending profiles
   - Search and sort

2. **Review Interface**
   - Full profile preview
   - Checklist validation
   - Note-taking system
   - Decision workflow

3. **Verification Process**
   - See athlete / parent email and phone number and be able to manually call them
   - Video call integration (later down the road)
   - Checklist for calls (later down the road)
   - Documentation upload (later down the road)
   - Decision recording (later down the road)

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