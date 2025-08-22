# Pending Changes Approval Workflow

## Overview
This feature implements an approval workflow for changes made by athletes with approved profiles. When an approved athlete makes changes to their profile, these changes are saved as "pending" and require admin approval before going live.

## Implementation Details

### Database Changes
- Added `pending_changes` JSON column to store proposed updates
- Added `has_pending_changes` boolean flag  
- Added `last_change_date` timestamp

### Key Files Modified

1. **Database Schema**: `/src/db/schema.ts`
   - Added new fields to users table

2. **Data Access**: `/src/data-access/pending-changes.ts`
   - New functions for managing pending changes
   - `savePendingChanges()`, `getPendingChanges()`, `approvePendingChanges()`, `rejectPendingChanges()`

3. **Use Cases**: `/src/use-cases/users.tsx`
   - Modified `updatePersonalInfoUseCase` to check profile status
   - If approved, saves changes to pending_changes instead of main fields

4. **Personal Info Form**: `/src/app/dashboard/athlete/personal-info/components/personal-info-form.tsx`
   - Shows banner when profile has pending changes
   - Displays both current and pending values
   - Visual indicators for fields with pending changes

5. **Admin Review**: `/src/app/dashboard/[...slug]/admin-internal/profiles/profile-review.tsx`
   - Added pending changes section with side-by-side comparison
   - Shows all fields that have pending changes

6. **Admin Actions**: `/src/app/dashboard/[...slug]/admin-internal/profiles/profile-approval-actions.tsx`
   - Added approve/reject buttons for pending changes
   - Separate actions for profile approval vs pending changes approval

7. **Server Actions**: `/src/app/dashboard/[...slug]/admin-internal/profiles/actions.ts`
   - Added `approvePendingChangesAction` and `rejectPendingChangesAction`

8. **Athlete Dashboard**: `/src/app/dashboard/athlete/page.tsx`
   - Shows alert when athlete has pending changes
   - Displays last change date

## Migration Instructions

1. Run the database migration:
   ```bash
   # Generate the migration
   npm run db:generate
   
   # Apply the migration
   npm run db:migrate
   ```

   Or manually apply the SQL from `/src/db/migrations/add-pending-changes-tracking.sql`

2. Restart the development server

## How It Works

1. **Athlete Makes Changes**:
   - If profile status is 'approved', changes go to `pending_changes`
   - User sees immediate feedback that changes are pending approval
   - Original data remains visible to public

2. **Admin Reviews Changes**:
   - Admin sees pending changes section in profile review
   - Side-by-side comparison of current vs pending values
   - Can approve or reject with reason

3. **After Approval**:
   - Pending changes merge into main profile fields
   - `pending_changes` cleared
   - `has_pending_changes` set to false
   - Athlete notified via email

4. **After Rejection**:
   - Pending changes cleared
   - Athlete notified via email with reason
   - Can make new changes

## Edge Cases Handled

- Multiple pending changes accumulate (last change overwrites)
- Date serialization/deserialization in JSON
- Custom sports handling
- Minor/parent information changes
- Email notifications for both approval and rejection