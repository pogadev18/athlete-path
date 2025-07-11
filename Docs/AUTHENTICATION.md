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
- Athletes get 3-step registration process
- Fans use simplified single-step flow

### Multi-Step Athlete Registration (`/sign-up/athlete`)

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

### Post-Registration Flow for Athletes
- Automatic login after successful registration
- Email verification with 7-day token expiry
- Consent form attachments:
  - `formular_consimtamant_majori.docx` for adults
  - `formular_consimtamant_minori.docx` for minors
- Parent notification email for minor athletes
- Redirect to appropriate dashboard (athlete/fan)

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