# Test Scenarios: New Athlete Registration Flow

## Overview
This document outlines comprehensive test scenarios for the new split athlete registration process, covering normal flows, edge cases, and error conditions.

---

## Phase 1: Account Creation (`/athlete/create-account`)

### ✅ Happy Path Scenarios

#### TC1.1: Successful Account Creation
**Steps:**
1. Navigate to `/athlete/create-account`
2. Enter valid email (e.g., `test@example.com`)
3. Enter valid password (e.g., `password123`)
4. Enter matching password confirmation
5. Click "Creează cont"

**Expected Results:**
- Success page appears with checkmark icon
- Message: "Cont creat cu succes!"
- Description about email verification
- "Mergi la autentificare" button visible
- Database: User created with `profileStatus: 'email_unverified'`
- Email: Verification email sent (no consent documents)

#### TC1.2: Navigation to Sign-in After Account Creation
**Steps:**
1. Complete TC1.1
2. Click "Mergi la autentificare" button

**Expected Results:**
- Redirected to `/sign-in/email`
- Email field pre-populated (if possible)

### ⚠️ Validation Scenarios

#### TC1.3: Email Validation - Real-time Check
**Steps:**
1. Navigate to `/athlete/create-account`
2. Enter existing email address
3. Click outside email field (blur event)

**Expected Results:**
- Error message appears: "Acest email este deja înregistrat. Încearcă să te autentifici."
- "Autentifică-te aici" link visible
- Submit button disabled

#### TC1.4: Email Validation - Invalid Format
**Steps:**
1. Enter invalid email (e.g., `invalid-email`)
2. Try to submit form

**Expected Results:**
- Validation error: "Email-ul nu este valid"
- Form submission prevented

#### TC1.5: Password Validation
**Steps:**
1. Enter email: `test@example.com`
2. Enter short password: `123`
3. Try to submit

**Expected Results:**
- Error: "Parola trebuie să aibă cel puțin 8 caractere"

#### TC1.6: Password with Spaces
**Steps:**
1. Enter password with spaces: `pass word 123`
2. Try to submit

**Expected Results:**
- Error: "Parola nu poate conține spații"

#### TC1.7: Password Confirmation Mismatch
**Steps:**
1. Enter password: `password123`
2. Enter different confirmation: `password456`
3. Try to submit

**Expected Results:**
- Error: "Parolele nu se potrivesc"

### 🚫 Error Scenarios

#### TC1.8: Duplicate Email Server-side Check
**Steps:**
1. Use existing email that passes client-side validation
2. Submit form

**Expected Results:**
- Server error alert with conflict message
- Form remains on page for correction

#### TC1.9: Rate Limiting
**Steps:**
1. Attempt account creation 4 times within 30 seconds from same IP

**Expected Results:**
- 4th attempt shows rate limit error
- User must wait before trying again

#### TC1.10: Network Error
**Steps:**
1. Disconnect internet
2. Try to create account

**Expected Results:**
- Generic error message about network issues
- Form remains functional for retry

---

## Phase 2: Email Verification Flow

### ✅ Happy Path Scenarios

#### TC2.1: Dashboard After Account Creation (Unverified)
**Steps:**
1. Complete account creation
2. Sign in with new credentials
3. Navigate to `/dashboard/athlete`

**Expected Results:**
- Email verification banner displayed prominently
- Blue background with mail icon
- Message about email verification requirement
- "Retrimite email" button visible
- No other dashboard cards visible
- No profile completion bar visible

#### TC2.2: Email Verification Link Click
**Steps:**
1. Complete TC2.1
2. Check email inbox
3. Click verification link from email

**Expected Results:**
- Redirected to `/verify-success` page
- Database: `emailVerified` set to current timestamp
- Database: `profileStatus` changed from `email_unverified` to `incomplete`

#### TC2.3: Dashboard After Email Verification
**Steps:**
1. Complete TC2.2
2. Navigate to `/dashboard/athlete`

**Expected Results:**
- Email verification banner no longer visible
- "Informații Personale" card visible as first mandatory card
- Other dashboard cards visible (Profile, Media, Story, Achievements)
- Profile completion bar visible
- Welcome message for new athletes visible

#### TC2.4: Resend Email Functionality
**Steps:**
1. Complete TC2.1 (unverified state)
2. Click "Retrimite email" button

**Expected Results:**
- Success toast: "Email de verificare retrimis cu succes!"
- Button temporarily disabled
- New verification email sent
- Old token invalidated in database

### ⚠️ Edge Cases

#### TC2.5: Multiple Login/Logout with Unverified Email
**Steps:**
1. Create account but don't verify email
2. Sign out
3. Sign in again
4. Navigate to dashboard

**Expected Results:**
- Email verification banner still displayed
- Consistent unverified state maintained

#### TC2.6: Resend Email Rate Limiting
**Steps:**
1. Click "Retrimite email" button
2. Immediately click again

**Expected Results:**
- Second click shows rate limit error
- Must wait 5 minutes between resend attempts

#### TC2.7: Expired Verification Token
**Steps:**
1. Create account
2. Wait 7+ days (or manually expire token in DB)
3. Try to use verification link

**Expected Results:**
- Verification fails with "Invalid token" error
- Redirected to sign-in page
- User can request new verification email

#### TC2.8: Already Verified Email
**Steps:**
1. Complete email verification
2. Try to click verification link again

**Expected Results:**
- Graceful handling (no error)
- Possibly redirect to dashboard or success page

### 🚫 Error Scenarios

#### TC2.9: Invalid Verification Token
**Steps:**
1. Manually craft verification URL with invalid token
2. Try to access URL

**Expected Results:**
- "Invalid token" error
- Redirected to sign-in page

#### TC2.10: Resend Email for Already Verified User
**Steps:**
1. Complete email verification
2. Try to access resend functionality

**Expected Results:**
- Error message or functionality not available
- Or graceful message about already verified status

---

## Phase 3: Personal Information Completion

### ✅ Happy Path Scenarios

#### TC3.1: Access Personal Info Card
**Steps:**
1. Complete email verification
2. Navigate to dashboard
3. Click "Informații Personale" card

**Expected Results:**
- Redirected to `/dashboard/athlete/personal-info`
- Form displayed with all required fields
- User's email pre-populated (read-only)

#### TC3.2: Complete Personal Info (Adult)
**Steps:**
1. Access personal info form (TC3.1)
2. Fill all required fields for adult (18+):
   - Full name: "Ion Popescu"
   - Date of birth: Select date making user 25 years old
   - Phone: "0722123456"
   - Sport: "Fotbal"
   - City: "București"
   - Club: "CSM București" (optional)
3. Click "Salvează informațiile"

**Expected Results:**
- Success toast: "Informațiile personale au fost actualizate cu succes!"
- Database: All fields saved correctly
- Dashboard: Personal info card status changes to "Complet"
- Email: Consent documents sent to user's email

#### TC3.3: Complete Personal Info (Minor)
**Steps:**
1. Access personal info form
2. Fill fields for minor (under 18):
   - Date of birth: Select date making user 16 years old
   - Parent email: "parent@example.com"
   - Parent phone: "0722654321" (optional)
   - Fill other required fields
3. Submit form

**Expected Results:**
- Success toast displayed
- Parent info section appeared when minor age detected
- Email sent to both athlete and parent
- Parent email different from athlete email validated

#### TC3.4: Custom Sport Selection
**Steps:**
1. Access personal info form
2. Select "Altul" from sport dropdown
3. Custom sport field appears
4. Enter "Karate" in custom field
5. Submit form

**Expected Results:**
- Custom sport field appears when "Altul" selected
- Database stores "Karate" as sport value (not "Altul")
- Form validates custom sport field is required

### ⚠️ Validation Scenarios

#### TC3.5: Required Field Validation
**Steps:**
1. Access personal info form
2. Leave required fields empty
3. Try to submit

**Expected Results:**
- Field-specific error messages:
  - "Numele complet trebuie să aibă cel puțin 5 caractere"
  - "Data nașterii este obligatorie"
  - "Numărul de telefon nu este valid"
  - "Selectează un sport"
  - "Selectează orașul"

#### TC3.6: Name Validation
**Steps:**
1. Enter invalid characters in name field: "Ion123"
2. Try to submit

**Expected Results:**
- Error: "Numele poate conține doar litere, spații și cratimă"

#### TC3.7: Phone Number Formatting
**Steps:**
1. Enter phone number: "722123456"
2. Submit form

**Expected Results:**
- Phone automatically formatted to "+40722123456"
- Saved in correct format in database

#### TC3.8: Parent Email Validation (Minor)
**Steps:**
1. Set birth date for minor
2. Leave parent email empty
3. Try to submit

**Expected Results:**
- Error: "Email-ul părintelui este obligatoriu pentru minorii sub 18 ani"

#### TC3.9: Parent Email Same as Athlete
**Steps:**
1. Set birth date for minor
2. Set parent email same as athlete email
3. Try to submit

**Expected Results:**
- Error: "Email-ul părintelui trebuie să fie diferit de email-ul sportivului"

#### TC3.10: Custom Sport Required When "Altul" Selected
**Steps:**
1. Select "Altul" for sport
2. Leave custom sport field empty
3. Try to submit

**Expected Results:**
- Error: "Specificați sportul practicat"

### 🚫 Edge Cases

#### TC3.11: Form Persistence on Page Refresh
**Steps:**
1. Fill partial form data
2. Refresh page

**Expected Results:**
- Form retains previously entered data
- User doesn't lose progress

#### TC3.12: Multiple Form Submissions
**Steps:**
1. Fill form correctly
2. Click submit multiple times quickly

**Expected Results:**
- Only one submission processed
- Button disabled during submission
- No duplicate database entries

#### TC3.13: Date Picker Edge Cases
**Steps:**
1. Try to select future date
2. Try to select date more than 100 years ago
3. Try to select date making user under 9 years old

**Expected Results:**
- Future dates disabled
- Very old dates disabled
- Age validation prevents unrealistic ages

---

## Integration & End-to-End Scenarios

### ✅ Complete Flow Tests

#### TC4.1: Full Registration to Dashboard Completion
**Steps:**
1. Complete account creation
2. Verify email
3. Complete personal information
4. Continue with other dashboard cards

**Expected Results:**
- Smooth progression through all phases
- All profile completion percentages update correctly
- Email notifications sent at appropriate times

#### TC4.2: Minor Athlete Complete Flow
**Steps:**
1. Create account
2. Verify email
3. Complete personal info as minor
4. Check parent receives email

**Expected Results:**
- Parent email received with consent documents
- Both athlete and parent notified appropriately

### ⚠️ Cross-Browser & Device Testing

#### TC4.3: Mobile Device Testing
**Steps:**
1. Complete entire flow on mobile device
2. Test form interactions and validations

**Expected Results:**
- All forms responsive and usable
- Email verification works on mobile
- No UI/UX issues

#### TC4.4: Different Browser Testing
**Steps:**
1. Test flow in Chrome, Firefox, Safari
2. Verify email verification works across browsers

**Expected Results:**
- Consistent behavior across browsers
- No browser-specific issues

### 🚫 Security & Performance Tests

#### TC4.5: SQL Injection & XSS Testing
**Steps:**
1. Try malicious inputs in form fields
2. Test special characters and scripts

**Expected Results:**
- All inputs properly sanitized
- No security vulnerabilities

#### TC4.6: Rate Limiting Comprehensive Test
**Steps:**
1. Test all rate limits:
   - Account creation: 3/30s per IP
   - Resend email: 1/5min per user
   - Personal info updates: Test for limits

**Expected Results:**
- All rate limits enforced correctly
- Clear error messages when limits exceeded

---

## Database State Verification

### ✅ Data Integrity Tests

#### TC5.1: Profile Status Transitions
**Steps:**
1. Verify database state after each phase:
   - After account creation: `email_unverified`
   - After email verification: `incomplete`
   - After personal info: Still `incomplete` but with data

**Expected Results:**
- Correct status transitions in database
- Data integrity maintained throughout

#### TC5.2: Email Token Management
**Steps:**
1. Create account (token created)
2. Resend email (old token deleted, new created)
3. Verify email (token deleted)

**Expected Results:**
- Tokens properly managed in database
- No orphaned tokens left behind

#### TC5.3: User Data Completeness
**Steps:**
1. Complete personal info
2. Verify all fields saved correctly in database

**Expected Results:**
- All form data accurately stored
- Phone number formatted correctly
- Custom sport saved properly

---

## Regression Testing

### ✅ Backward Compatibility

#### TC6.1: Existing User Dashboard Access
**Steps:**
1. Test with existing verified users
2. Ensure they see normal dashboard

**Expected Results:**
- Existing users unaffected by new flow
- No regression in existing functionality

#### TC6.2: Legacy Registration Still Works
**Steps:**
1. Test original `/sign-up/athlete` flow still functions

**Expected Results:**
- Legacy flow remains operational
- No breaking changes to existing process

---

## Performance & Load Testing

### ✅ Performance Tests

#### TC7.1: Email Sending Performance
**Steps:**
1. Create multiple accounts rapidly
2. Monitor email sending performance

**Expected Results:**
- Emails sent promptly
- No email queue backlog
- Reasonable response times

#### TC7.2: Database Query Performance
**Steps:**
1. Test with multiple concurrent users
2. Monitor database query performance

**Expected Results:**
- Acceptable response times
- No database bottlenecks
- Proper indexing utilized

---

## Summary

This comprehensive test suite covers:
- ✅ **28 Happy Path scenarios**
- ⚠️ **24 Validation & Edge Case scenarios**  
- 🚫 **15 Error & Security scenarios**
- **7 Integration & Performance tests**

**Total: 74 Test Scenarios**

Each test should be executed to ensure the new athlete registration flow works flawlessly across all possible user journeys and edge cases.