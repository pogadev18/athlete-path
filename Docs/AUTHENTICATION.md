# Authentication & Registration Flow

## Core Authentication System
- **Custom implementation** in `/src/auth.ts` and `/src/lib/session.ts`
- **Session Management**:
  - HTTP-only cookies with secure flag in production
  - 30-day session duration with 15-day refresh interval
  - Session tokens: 20-byte random values encoded in base32
  - Automatic session extension when accessed within 15 days of expiry
  - Force logout on all devices after password change

## Authentication Methods
1. **Email/Password**: Traditional registration with PBKDF2 hashing

## Security Features
- **Rate Limiting** (in-memory with configurable windows):
  - Global authenticated: 10 requests per 10 seconds per user
  - Registration: 3 attempts per 30 seconds per IP
  - Login: 3 attempts per 10 seconds per email
  - Password reset: 1 request per 30 seconds per email
- **Error Handling**: Public vs private error distinction
- **Authentication Wrappers**:
  - `authenticatedAction`: For logged-in users
  - `unauthenticatedAction`: For public actions

## Registration System

### Role Selection (`/sign-up`)
- Card-based UI for choosing between Athlete and Fan roles
- Athletes use new split registration process
- Fans use simplified single-step flow

### New Athlete Registration Flow (Split Process)

The athlete registration has been redesigned to improve user experience by splitting the process into multiple stages with early account creation.

#### **Phase 1: Account Creation (`/athlete/create-account`)**
- **Simple Registration Form**:
  - Email address (with real-time uniqueness validation)
  - Password (min 8 characters, no spaces allowed)
  - Password confirmation
- **Email Validation**:
  - Real-time check on email field blur
  - Immediate error if email already exists with "Sign in instead" link
  - Prevents form submission with duplicate emails
- **Account Creation Process**:
  - Creates user with `role: 'athlete'` and `profileStatus: 'email_unverified'`
  - Generates email verification token
  - Sends simple verification email (no consent documents yet)
  - Shows success page with link to sign-in
- **Rate Limiting**: 3 attempts per 30 seconds per IP

#### **Phase 2: Email Verification Flow**
- **Post-Login Dashboard State**:
  - Users with unverified emails see limited dashboard
  - Email verification banner prominently displayed
  - No access to other dashboard features until verified
- **Email Verification Banner**:
  - Clear instructions to check email and verify
  - "Resend verification email" button with rate limiting (1 per 5 minutes)
  - Real-time feedback on resend actions
- **Verification Process**:
  - User clicks verification link from email
  - Updates `emailVerified` timestamp
  - Changes `profileStatus` from `email_unverified` to `incomplete`
  - Redirects to dashboard with full access

#### **Phase 3: Profile Completion in Dashboard**
- **Personal Information Card** (First mandatory card):
  - Reuses fields from original registration form
  - Full name, date of birth, phone number
  - Sport selection (18 sports + "Other" with custom text field)
  - City selection (42 Romanian cities)
  - Optional club affiliation
  - Age-based conditional logic: parent/guardian fields for minors (<18)
  - Parent email validation (must differ from athlete email)
- **Consent Documents Flow**:
  - Triggered after personal info completion
  - Sends consent documents via email with attachments
  - Parent notification email for minor athletes
- **Existing Dashboard Cards**:
  - Profile completion continues with existing cards
  - Media upload, story builder, achievements
  - All cards unlock progressively after email verification

### Legacy Athlete Registration (`/sign-up/athlete`) - DEPRECATED
The original 3-step registration process is now deprecated in favor of the new split flow:

**Step 1: Personal Information (33% progress)**
- Full name, email, password (min 8 characters)
- Date of birth (minimum age: 9 years)
- Phone number with Romanian format auto-formatting (+40)
- Sport selection (18 sports + "Other")
- City selection (42 Romanian cities)
- Optional club affiliation
- Age-based conditional logic: parent/guardian fields for minors (<18)
- Parent email validation (must differ from athlete email)

**Step 2: Sports Achievements (66% progress)**
- Dynamic form supporting 1-10 achievements
- Fields: competition name, year, category, place, additional info
- Minimum 1 achievement required for registration
- Year validation (last 10 years from registration)

**Step 3: Legal Consent (100% progress)**
- Terms & Conditions and Privacy Policy checkboxes
- Parent consent confirmation for minors
- Consent document process explanation

### Fan Registration (`/sign-up/fan`)
- Simple single-step form
- Email and password only
- Automatic random display name generation

### Profile Status Flow for Athletes
1. **`email_unverified`**: Initial state after account creation
   - Dashboard shows email verification banner only
   - No access to other features
2. **`incomplete`**: After email verification
   - Full dashboard access with mandatory cards
   - Profile completion cards visible
3. **`pending_approval`**: After profile completion submitted for review
   - Waiting for admin approval
4. **`approved`**: Profile approved by admin
   - Can create campaigns and full platform access
5. **`rejected`**: Profile rejected by admin
   - Must fix issues and resubmit

### Technical Implementation
- Form data persistence using sessionStorage
- Progress tracking with visual indicators
- Romanian phone number formatting
- Date validation with `date-fns` library
- Dynamic form arrays using `react-hook-form`
- Server actions with `zsa` validation
- Rate limiting on all registration endpoints

## Sign-In Flow

### Email/Password Login (`/sign-in/email`)
- Standard email/password authentication
- Rate limited: 3 attempts per 10 seconds per email
- Session creation with 30-day expiry
- Redirects to dashboard after successful login

### Password Reset Flow

**Forgot Password** (`/sign-in/forgot-password`):
- Email input with validation
- Rate limiting: 1 request per 30 seconds per email
- Sends reset email with secure token

**Reset Password** (`/reset-password`):
- Token validation from email link
- New password input (min 8 characters)
- Rate limited: 2 attempts per 30 seconds per IP
- Invalidates all user sessions after password change
- Email notification sent on successful reset


## Email Verification
- 32-character tokens with 7-day expiry
- Verification endpoint: `/api/login/verify-email?token=XXX`
- Stored in `ap_verify_email_tokens` table
- Automatic cleanup of expired tokens