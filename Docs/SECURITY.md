# Security Best Practices

## Authentication & Sessions
- All mutations require authentication
- Session tokens: 20-byte random values encoded in base32
- HTTP-only cookies with secure flag in production
- 30-day session duration with 15-day refresh interval
- Force logout on all devices after password change
- Session invalidation on security actions

## Rate Limiting
All CRUD operations are rate limited to prevent abuse:

### Authentication Actions
- Global authenticated: 10 requests per 10 seconds per user
- Registration: 3 attempts per 30 seconds per IP
- Login: 3 attempts per 10 seconds per email
- Password reset: 1 request per 30 seconds per email

### Dashboard Actions
- Security actions: 1-3 attempts/hour
- Data modifications: 10-30 operations/hour
- File uploads: 5 uploads/minute
- Profile approval: 3 submissions per day

### Specific Limits
- Password changes: 3/hour
- Account deletion: 1/hour
- Achievement operations:
  - Create: 10/hour
  - Update: 20/hour
  - Delete: 10/hour
- Media uploads: 5/minute
- Story saves: 30/hour

## Error Handling
- Public vs private error distinction
- Never expose internal error details to users
- Log security events appropriately
- User-friendly error messages in Romanian

## Data Protection
- PBKDF2 hashing for passwords
- Hard delete with proper cascade behavior
- Sanitize all user inputs
- Validate file uploads (type, size, content)

## File Upload Security
- Strict file type validation
- Maximum file size limits:
  - Photos: 10MB
  - Videos: 30MB (60s max)
- Content type verification
- Secure storage in Cloudflare R2
- Generate unique file identifiers

## Session Security
- Automatic session extension when accessed
- Session cleanup for expired tokens
- Secure cookie settings:
  - httpOnly: true
  - secure: true (production)
  - sameSite: "lax"
  - path: "/"

## Input Validation
- Server-side validation with `zsa`
- Type-safe validation schemas
- Romanian phone number formatting
- Email validation
- Age restrictions (minimum 9 years)

## Access Control
- Role-based access (athlete, fan)
- Profile status validation
- Campaign creation requires approved profile
- Parent consent for minors

## Security Headers
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy
- Permissions Policy

## Best Practices
1. Never log sensitive information
2. Always validate user inputs
3. Use parameterized queries
4. Implement proper CORS policies
5. Regular security audits
6. Keep dependencies updated
7. Use environment variables for secrets
8. Implement proper backup strategies