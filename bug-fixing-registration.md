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

## 3. Athlete Funnel - "Altul" Sport Selection Missing Text Input inside personal-info.tsx

### Current Behavior
When selecting "Altul" as a sport, the sport will remain as such until the end of the funnel and later on the campaign cards or profile of the athlete.

### Expected Behavior
Inside personal-info.tsx we have a const SPORTS. We should add a seperate table inside the DB with all these sports and populate the form with these values.

When selecting "Altul" as a sport, another field should come up on the page as a text input field, to allow the user to specify the sport he is practicing - that value from the field will be further used within the app and inserted inside the DB.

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

## 4. Athlete Funnel - Missing Warning for Parent/Tutor Checkbox

### Current Behavior
There is no checkbox for the athelte / parent (if minor) that accepts Terms and Conditions and Privacy Policy rules.

### Expected Behavior
Add such checkbox inside "Informatii Personale" card in the dashboard and store this value inside DB.
Make a boolean inside the DB that the user has accepted the terms and conditions and privacy policies.

---

## 5. Athlete Dashboard - Profile Picture Not Displayed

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