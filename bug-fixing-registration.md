# Bug Fixing - Registration & Athlete Dashboard

## 1. Athlete Dashboard - Approved Profile Changes Require Admin Approval

### Current Behavior
Once a profile is approved, the athlete can still change things on their profile and it seems to be no approval flow for future changes on the approved profile. Because of this, on approved profiles, any further changes can go directly live.

### Expected Behavior
Implement the approval flow once changes are in place on approved profiles. By doing so, any changes on approved profiles will need to go to the Admin who will approve the profile after reviewing it, and only then the changes to be live.

### Solution Plan
1. **Add profile change tracking**
   - Create a system to track when an approved profile has been modified
   - Store both current approved version and pending changes

2. **Implement approval workflow**
   - When an athlete with an approved profile makes changes, save them as "pending"
   - Keep the live profile unchanged until admin approval
   - Send notification to admin about pending changes

3. **Create admin review interface**
   - Add a section in admin panel to review pending profile changes
   - Show comparison between current approved version and proposed changes
   - Allow admin to approve or reject changes

4. **Update athlete dashboard**
   - Show visual indicator when profile has pending changes
   - Display message that changes are awaiting admin approval
   - Show both current live version and pending version to athlete

5. **Database changes**
   - Add `pending_changes` JSON field to athlete profiles table
   - Add `has_pending_changes` boolean flag
   - Add `last_change_date` timestamp
   - Create audit log table for profile change history

---

## 2. Landing Page - Action Buttons Should Be More General for User Accounts

### Current Behavior
The landing page states what the website actually does, but the part with the athlete widget is complicating things from a UI perspective.

### Expected Behavior
Remove the widget with the campaign.

### Solution Plan
1. **Simplify landing page UI**
   - Remove the athlete campaign widget from the landing page
   - Focus on clear, general call-to-action buttons
   - Make the purpose of the site clearer without specific examples

2. **Update landing page content**
   - Keep the explanation of what AthletePath does
   - Remove specific campaign examples
   - Add more general "Create Account" or "Get Started" buttons

---

## 3. Athlete Funnel - Split Registration Process into Multiple Stages

### Current Behavior
Once a future athlete wants to join and clicks on Sunt Sportiv, he is currently displayed the following funnel with multiple pieces of information and fields to fill in, but his account is not yet created. The entire registration process shows all fields at once on a single funnel.

#### Current Technical Flow:
1. **3-step funnel** (all data collected before account creation):
   - Step 1: Personal Info (email, password, name, DOB, phone, sport, city, club, parent info if minor)
   - Step 2: Achievements (sports achievements) 
   - Step 3: Consent (terms acceptance)
2. **Account creation happens only at the end** via `athleteSignUpAction`
3. **Email verification sent after complete registration** with consent documents attached
4. **Data stored in sessionStorage** during the funnel process
5. **After registration**, user is redirected to `/dashboard/athlete`

### Expected Behavior
Break down the registration into multiple stages:
1. **Stage 1**: Account creation (email and password only)
2. **Stage 2**: Email verification
3. **Stage 3**: Profile completion (personal and sports info)
4. **Stage 4**: Legal consent and document sending
5. **Stage 5**: Complete achievements in dashboard (mandatory card)

### New Technical Flow

#### Stage 1: Account Creation (`/sign-up/athlete/create-account`)
- **Fields**: Email and password only
- **Actions**:
  - Create user account with `email_verified: false`
  - Send verification email (without documents)
  - Redirect to verification waiting page

#### Stage 2: Email Verification (`/sign-up/athlete/verify-email`)
- **Display**: "Check your email" message
- **Features**:
  - Resend email option
  - Auto-redirect after verification
  - Link to check spam folder

#### Stage 3: Profile Completion (`/sign-up/athlete/complete-profile`)
- **Step 1: Personal Information**
  - Full name
  - Date of birth
  - Phone number
- **Step 2: Sports Information**
  - Sport (with "Altul" custom input)
  - City
  - Club affiliation (optional)
- **Step 3: Parent Info** (conditional - only if DOB indicates minor)
  - Parent email
  - Parent phone
- **Data Storage**: Save to database (not sessionStorage)

#### Stage 4: Legal Consent (`/sign-up/athlete/consent`)
- **Actions**:
  - Show consent checkboxes
  - Send email with appropriate documents
  - Update profile status to "pending_approval"

#### Stage 5: Dashboard Completion
- **Achievements**: Mandatory card in dashboard
- **Profile cannot be submitted for approval** without achievements

### Solution Plan

1. **Create new pages and components**
   - `/sign-up/athlete/create-account` - Email/password only
   - `/sign-up/athlete/verify-email` - Verification waiting page
   - `/sign-up/athlete/complete-profile` - Modified funnel for authenticated users
   - `/sign-up/athlete/consent` - Consent and document sending

2. **Update authentication flow**
   - Create account immediately with minimal data
   - Add `profileCompletionStep` field to track progress
   - Implement guards to ensure proper flow sequence

3. **Remove achievements from registration**
   - Delete `achievements.tsx` step
   - Remove from STEPS array in `athlete-registration-content.tsx`
   - Update `AthleteRegistrationData` type

4. **Update database and API**
   - Allow partial user creation
   - Create separate endpoints for each stage
   - Update validation to be stage-specific

5. **Modify email flows**
   - Send verification email immediately after account creation
   - Send consent documents only after consent step
   - Different email templates for each stage

6. **Dashboard updates**
   - Add "Complete Achievements" mandatory card
   - Block profile submission until achievements added
   - Show profile completion percentage

---

## 4. Athlete Funnel - Required Fields Not Marked with Asterisk

### Current Behavior
The fields that are required are not marked with the * sign.

### Expected Behavior
On the entire funnel, all fields that are mandatory should be signaled accordingly with the * sign.

### Solution Plan
1. **Add asterisk indicators**
   - Add * to all mandatory field labels
   - Ensure consistent styling across all forms
   - Update form validation to match required fields

2. **Add legend**
   - Add "* Required field" legend at the top of forms
   - Use consistent color (typically red) for asterisks

---

## 5. Athlete Funnel - "Altul" Sport Selection Missing Text Input

### Current Behavior
When selecting "Altul" as a sport, the sport will remain as such until the end of the funnel and later on the campaign cards or profile of the athlete.

### Expected Behavior
When selecting "Altul" as a sport, another field should come up on the page as a text input field, to allow the user to specify the sport he is practicing - that value from the field will be further used within the app.

### Solution Plan
1. **Add conditional field**
   - When "Altul" (Other) is selected, show text input field
   - Add placeholder text: "Specificați sportul practicat"
   - Make the field required when "Altul" is selected

2. **Update data handling**
   - Store custom sport name in database
   - Display custom sport name on profile and campaign cards
   - Add validation for custom sport input

---

## 6. Athlete Funnel - Date Dropdown Arrows Not Expanding

### Current Behavior
Start the Athlete Funnel, click on the calendar icon from the Data Nașterii field, click the drop-down arrows from the date field. Notice that the drop-downs are not expanding.

### Expected Behavior
Same behavior should be in place when clicking the drop-down arrows, as when we are clicking the year or month.

### Solution Plan
1. **Fix date picker functionality**
   - Debug the date picker dropdown click handlers
   - Ensure arrows trigger the same expansion as clicking month/year text
   - Test across different browsers

2. **Consider alternative date picker**
   - If current implementation is buggy, consider using a more robust date picker library
   - Ensure accessibility compliance

---

## 7. Athlete Funnel - Missing Warning for Parent/Tutor Checkbox

### Current Behavior
Start the Athlete Funnel. Make sure you select a birth date that will fall under you being under 18 years old. Move with the flow until you reach Step 3. Do not check the checkboxes from the bottom of the page or tick only one of the first 2. Press Finalizează Înregistrarea. Notice that the system correctly informs the user that the first 2 checkboxes need to be checked (correct behaviour). In the same time, notice that for the additional checkbox for Părinte/Tutore, no warning message is in place.

### Expected Behavior
The warning message should appear, just as in the case where we tick the first 2 checkboxes but leaving the 3rd one not checked.

### Solution Plan
1. **Add validation for parent/tutor checkbox**
   - Add validation rule for minors (under 18)
   - Show warning message when parent/tutor checkbox is not checked
   - Ensure all three checkboxes are validated before submission

2. **Update error messages**
   - Add specific error message for parent/tutor consent
   - Ensure consistent styling with other validation messages

---

## 8. Athlete Funnel - Duplicate Email Warning Only at End

### Current Behavior
Start the Athlete Funnel. Make sure you are using for this athlete, an email address that is already used for another athlete and already registered on the website. Fill in all the mandatory fields from all the funnel. Notice that the system correctly informs the user that this email is already used BUT it is too late in the flow to do so.

### Expected Behavior
This validation should be in place at the start of the funnel when the user sets the email and the password. This bug will not be in place if you implement the improvement suggestion I mentioned at the beginning of the excel, starting line 100.

### Solution Plan
1. **Add early email validation**
   - Implement real-time email validation on blur event
   - Check email uniqueness when user leaves the email field
   - Show immediate feedback if email is already registered

2. **Improve user experience**
   - Add "Email already registered? Sign in here" link
   - Prevent user from proceeding with duplicate email
   - Save user's time by catching this early

---

## 9. Athlete Dashboard - Missing Email Verification Card

### Current Behavior
From the start of the funnel and until the athlete reaches the Dashboard, there is no information message/validation message that the email has to be verified (this might be implemented by the improvement added within the excel at step 176). But now, reaching the end of the funnel and the Dashboard is in place, here we can notice that no Mandatory Card is in place, like the Profilul Meu one, to inform the user about the Verificare Email.

### Expected Behavior
Add on the Dashboard a Mandatory Card for Verificare Email.

### Solution Plan
1. **Add email verification card**
   - Create mandatory card similar to "Completare profil"
   - Show "Verificare Email" with incomplete status
   - Update progress bar to include email verification step

2. **Card functionality**
   - Add "Verify Email" button
   - Include "Resend verification email" option
   - Remove card once email is verified
   - Update overall progress percentage

---

## 10. Athlete Dashboard - Invalid Dashboard Screen After Sign In

### Current Behavior
An athlete already registered to the platform. Access https://dev.athletepath.pro/sign-in/email. Login with the athlete you have as a prerequisited. Upon logging in, notice that the system redirects the user to an invalid Dashboard screen where all the info is missing.

### Expected Behavior
Upon logging in with an athlete, redirect him/her to https://dev.athletepath.pro/dashboard/athlete.

### Solution Plan
1. **Fix redirect logic**
   - Update post-login redirect to point to correct dashboard URL
   - Ensure user role is checked and appropriate dashboard is loaded
   - Fix routing configuration

2. **Add fallback handling**
   - If dashboard data fails to load, show appropriate error
   - Implement proper loading states
   - Add retry mechanism for failed data fetches

---

## 11. Athlete Dashboard - Profile Picture Not Displayed

### Current Behavior
The bug is that the profile picture is not displayed on the Profilul Meu. The Improvement is that you can rename Choose File button into "Alege fișier" to align with the language of the page + you can make the Choose File button orange to make it more visible and understand that indeed it is a button.

### Expected Behavior
Display profile picture properly and improve the file upload UI.

### Solution Plan
1. **Fix profile picture display**
   - Debug image upload and storage functionality
   - Ensure proper image URL is returned after upload
   - Fix display logic in Profilul Meu section

2. **Improve file upload UI**
   - Translate "Choose File" to "Alege fișier"
   - Style the button with orange color to match site theme
   - Add preview of selected image before upload
   - Show upload progress indicator

---

## 12. Athlete Dashboard - Missing Edit Rights on Profile

### Current Behavior
Currently on the Athlete Dashboard - Profilul Meu there are no Edit rights for the athlete on the pieces of information that can change in the future.

### Expected Behavior
Add Edit rights to the Athlete and upon editing them, the profile should go to the Admin Area for approval of changes. When the admin approves the changes, the profile of the athlete should update automatically.

### Solution Plan
1. **Add edit functionality**
   - Add "Edit" buttons/icons for editable fields
   - Create edit mode for profile sections
   - Allow athletes to modify their information

2. **Implement approval workflow**
   - Save changes as "pending approval"
   - Send notification to admin
   - Keep current version live until approved
   - Update profile after admin approval

---

## 13. Minor Athlete Phone Number Validation

### Current Behavior
The system correctly validates the email of the athlete that needs to be different from the parent/tutor one, in case the athlete is under 18 years old. In the same time, the phone number can be the same without any validation.

### Expected Behavior
I did not report it as a bug as indeed a minor kid can be in the situation that he does not have a phone, so then the number can be the same as the parent/tutor one, but there are low chances to be so in our times. I do suggest adding validations also on phone numbers to be different.

### Solution Plan
1. **Add phone number validation**
   - Add validation to check if minor's phone differs from parent's
   - Show warning message if numbers are identical
   - Allow override with checkbox "Minor uses parent's phone"

2. **Improve UX**
   - Add informational text about phone number requirements
   - Make validation non-blocking but informative
   - Log when minors use parent's phone for analytics

---

## 14. Athlete Dashboard - Improve "Campaniile Mele" Message

### Current Behavior
The message "În curând disponibil" (Coming soon available) with subtext "Funcționalitatea de creare a campaniilor va fi disponibilă în următoarea actualizare."

### Expected Behavior
Rephrase to "Disponibil în curând" (Available soon) to be more grammatically correct in Romanian.

### Solution Plan
1. **Update text**
   - Change "În curând disponibil" to "Disponibil în curând"
   - Review all Romanian translations for consistency
   - Ensure proper grammar throughout the application

---

## 15. Duplicate Entry - Approved Profile Changes

### Note
This is a duplicate of item #1 above. The same issue about approved profiles being able to make changes without going through an approval flow.


---

## 16. Athlete Funnel - Missing Confirmation Email Information

### Current Behavior
The email to confirm the account is sent only at the end of the funnel, but later after implementing #3 Issue above, it will be sent once the user presses Sign Up from the first page he lands on.

### Expected Behavior
Since confirmation emails may be tokenized and expire after a while, or the user forgets to confirm or does not receive the email, it is good practice to add an information icon or message at the bottom of the funnel or somewhere where it fits the UI that will inform the user that by clicking it, an email to confirm his account will be sent. Once the user receives the email and it is confirmed, that message should disappear from the UI.

### Solution Plan
1. **Add email confirmation notice**
   - Add an information bullet/icon in the funnel
   - Display message about confirmation email requirement
   - Include option to resend confirmation email

2. **Implement resend functionality**
   - Add "Resend confirmation email" button/link
   - Show success message when email is resent
   - Remove notice once email is confirmed

---