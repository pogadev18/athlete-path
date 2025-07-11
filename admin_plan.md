# AthletePath Admin Area Implementation Plan

## Overview

This document outlines the implementation of a secure, hidden admin area for AthletePath that allows the platform owner to review and manage athlete profiles. The system prioritizes security through obscurity while maintaining simplicity.

## Security Approach

### Hidden Route Pattern
- Admin area accessible via secret path: `/dashboard/[ADMIN_SECRET_PATH]/`
- Path stored in server-only environment variable (no NEXT_PUBLIC prefix)
- No public indication of admin functionality existence
- 404 response for all unauthorized access attempts

### Authentication & Authorization
- Leverages existing authentication system
- Requires both:
  1. Valid user session (authenticated)
  2. `isAdmin = true` flag on user record
- No separate admin login interface

## Implementation Steps

### Phase 1: Database Schema Update

Add `isAdmin` field to users table:

```sql
ALTER TABLE ap_user ADD COLUMN is_admin BOOLEAN DEFAULT FALSE;

-- Manually set admin status for your user
UPDATE ap_user SET is_admin = TRUE WHERE email = 'your-email@example.com';
```

### Phase 2: Environment Configuration
1. Update `src/env.ts`:
```typescript
export const env = createEnv({
  server: {
    // ... existing vars
    ADMIN_SECRET_PATH: z.string().min(1),
  },
  // ... rest of config
})
```

### Phase 3: Admin Authentication Layer

Create `src/lib/admin.ts`:
```typescript
import { getCurrentUser } from '@/lib/session'
import { getUser } from '@/data-access/users'
import { notFound } from 'next/navigation'

export async function assertAdmin() {
  const currentUser = await getCurrentUser()
  if (!currentUser) {
    notFound()
  }

  const user = await getUser(currentUser.id)
  if (!user?.isAdmin) {
    notFound()
  }

  return user
}
```

Create admin action wrapper in `src/lib/safe-action.ts`:
```typescript
export const adminAction = createServerActionProcedure()
  .experimental_shapeError(shapeErrors)
  .handler(async () => {
    const user = await assertAdmin()
    
    await rateLimitByKey({
      key: `${user.id}-admin`,
      limit: 30,
      window: 60000 // 1 minute
    })
    
    return { user }
  })
```

### Phase 4: Dynamic Route Structure

Create `/src/app/dashboard/[...slug]/page.tsx`:
```typescript
import { notFound } from 'next/navigation'
import { env } from '@/env'
import { assertAdmin } from '@/lib/admin'
import AdminLayout from './admin-internal/layout'
import AdminOverview from './admin-internal/overview'

export default async function DynamicAdminPage({ params }: { params: { slug: string[] } }) {
  // Check if this is the admin path
  if (params.slug?.[0] !== env.ADMIN_SECRET_PATH) {
    notFound()
  }

  // Verify admin access
  await assertAdmin()

  // Route to appropriate admin page
  const adminPath = params.slug.slice(1).join('/')
  
  if (!adminPath || adminPath === '') {
    return <AdminLayout><AdminOverview /></AdminLayout>
  }
  
  // Handle other admin routes
  notFound()
}
```

### Phase 5: Admin Dashboard Features

#### 1. Admin Overview (`admin-internal/overview.tsx`)
- Pending profiles count
- Recent approvals/rejections
- Quick stats dashboard

#### 2. Profile Review List (`admin-internal/profiles/profiles-list.tsx`)
- Table with columns:
  - Athlete Name
  - Sport
  - City
  - Date Submitted
  - Status
  - Actions
- Filters:
  - Status (pending_approval, approved, rejected)
  - Sport
  - Date range
- Search by name or email

#### 3. Profile Review Detail (`admin-internal/profiles/profile-review.tsx`)
- Complete athlete information display
- Sections:
  - Personal Information
  - Achievements (with verification checklist)
  - Media Gallery
  - Story Answers
  - Parent Contact (for minors)
- Action buttons:
  - Approve Profile
  - Reject Profile (with reason)
  - Request More Information

### Phase 6: Admin Server Actions

Create `/src/app/dashboard/[...slug]/admin-internal/profiles/actions.ts`:

```typescript
export const approveProfileAction = adminAction
  .input(z.object({ userId: z.number() }))
  .handler(async ({ input }) => {
    await updateUserProfileStatus(input.userId, 'approved')
    // Send approval email to athlete
  })

export const rejectProfileAction = adminAction
  .input(z.object({ 
    userId: z.number(),
    reason: z.string().min(10)
  }))
  .handler(async ({ input }) => {
    await updateUserProfileStatus(input.userId, 'rejected')
    // Store rejection reason
    // Send rejection email with reason
  })
```

### Phase 7: Data Access Layer

Create `src/data-access/admin.ts`:
```typescript
export async function getPendingProfiles() {
  return await database.query.users.findMany({
    where: eq(users.profileStatus, 'pending_approval'),
    orderBy: desc(users.createdAt)
  })
}

export async function getProfileWithDetails(userId: number) {
  // Join user, achievements, media, story answers
  // Return complete profile data
}

export async function updateUserProfileStatus(
  userId: number, 
  status: 'approved' | 'rejected'
) {
  return await database
    .update(users)
    .set({ profileStatus: status })
    .where(eq(users.id, userId))
}
```

### Phase 8: Security Considerations

1. **No Client-Side References**
   - Never import admin routes in client components
   - No admin navigation in regular UI
   - Admin features completely isolated

2. **Error Handling**
   - Always return 404 (not 403) for unauthorized access
   - No hints about admin functionality existence
   - Log admin actions for audit trail

3. **Rate Limiting**
   - Admin actions limited to 30 per minute
   - Profile approvals limited to 100 per hour
   - Prevents accidental bulk actions

4. **Future Enhancements**
   - Two-factor authentication for admin accounts
   - Admin action audit log table
   - IP whitelisting
   - Email alerts for admin actions

## Testing Plan

1. Create test athlete account with complete profile
2. Submit profile for approval
3. Access admin area using secret path
4. Review and approve/reject profile
5. Verify status updates and email notifications
6. Test security (wrong paths return 404)

## Deployment Checklist

- [ ] Set ADMIN_SECRET_PATH in production env
- [ ] Run database migration for isAdmin field
- [ ] Update your user record to set isAdmin = true
- [ ] Deploy and test admin access
- [ ] Monitor for any 404s on admin path attempts

## Usage

Once deployed, access the admin area at:
```
https://athletepath.pro/dashboard/[YOUR_SECRET_PATH]/
```

Replace `[YOUR_SECRET_PATH]` with the value from your environment variable.