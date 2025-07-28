# Admin Setup Guide

This guide explains how to set up and use the new admin system based on the `ap_candy_rockets` table.

## Overview

The admin system uses a separate authentication table (`ap_candy_rockets`) that is completely independent from regular user accounts. This provides enhanced security through:

- Separate credential storage
- PIN-based two-factor authentication
- Manual admin creation only (no programmatic creation)
- Independent session management
- Rate-limited login attempts

## Initial Setup

### 1. Run Database Migrations

First, apply the database migrations to create the `ap_candy_rockets` table and remove the old `isAdmin` column:

```bash
npm run db:migrate
```

### 2. Generate Admin Credentials

Use the provided script to generate hashed credentials for your admin account:

```bash
npx tsx scripts/generate-admin.ts <username> <password> <pin>
```

Example:
```bash
npx tsx scripts/generate-admin.ts admin1 'MySecurePassword123!' 1234
```

This will output an SQL command that you need to run manually.

### 3. Insert Admin into Database

Copy the SQL command from the previous step and run it in your database:

```sql
INSERT INTO ap_candy_rockets (username, password_hash, salt, pin_hash, pin_salt) 
VALUES ('admin1', '<generated_hash>', '<generated_salt>', '<generated_pin_hash>', '<generated_pin_salt>');
```

### 4. Set Environment Variable

Make sure your `ADMIN_SECRET_PATH` environment variable is set:

```env
ADMIN_SECRET_PATH=your-secret-admin-path
```

## Accessing the Admin Area

1. Navigate to: `/dashboard/[ADMIN_SECRET_PATH]/`
2. You'll see the admin login form
3. Enter your username, password, and 4-digit PIN
4. After successful login, you'll have access to the admin area (30 minutes session)

## Security Features

- **Rate Limiting**: 5 login attempts per IP address per 15 minutes
- **Session Timeout**: Admin sessions expire after 30 minutes of inactivity
- **Session Refresh**: Sessions are automatically refreshed on each request
- **Secure Cookies**: Admin sessions use httpOnly, secure cookies
- **No Programmatic Creation**: Admins can only be created via manual SQL

## Managing Admin Accounts

### Create New Admin
```bash
npx tsx scripts/generate-admin.ts newadmin SecurePass456! 5678
# Run the generated SQL in your database
```

### Disable Admin Account
```sql
UPDATE ap_candy_rockets SET is_active = false WHERE username = 'admin1';
```

### Re-enable Admin Account
```sql
UPDATE ap_candy_rockets SET is_active = true WHERE username = 'admin1';
```

### View All Admins
```sql
SELECT id, username, created_at, last_login, is_active 
FROM ap_candy_rockets;
```

## Troubleshooting

### Forgot Admin Credentials
You'll need to create a new admin account using the script or update the existing one:

```bash
tsx scripts/generate-admin.ts admin1 NewPassword789! 9999
# This generates new hashes - update the existing record with these values
```

### Session Issues
If you're having session problems:
1. Clear your browser cookies
2. Try logging in again
3. Check that cookies are enabled for your domain

### Rate Limit Hit
If you hit the rate limit:
- Wait 15 minutes before trying again
- Or access from a different IP address

## Important Notes

1. **Never commit admin credentials** to version control
2. **Keep the ADMIN_SECRET_PATH** secret and complex
3. **Use strong passwords** - at least 12 characters with mixed case, numbers, and symbols
4. **Choose random PINs** - avoid sequences like 1234, 0000, etc.
5. **Regularly review admin access** - disable unused admin accounts
6. **Monitor admin actions** - all admin actions are logged

## Future Enhancements

Consider implementing:
- Admin action audit logs
- IP whitelisting
- Two-factor authentication via SMS/Email
- Admin permission levels
- Automatic session timeout warnings