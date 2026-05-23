# Security Policy

## Reporting Security Vulnerabilities

**Please do not open public issues for security vulnerabilities.** Instead, please email security@example.com with:

1. **Description** of the vulnerability
2. **Steps to reproduce** the issue
3. **Potential impact** of the vulnerability
4. **Suggested fix** (if you have one)

We will acknowledge your report within 48 hours and provide updates on our progress toward a fix.

## Security Measures Implemented

### 1. Authentication & Authorization
- JWT tokens with 15-minute expiry
- Refresh tokens stored in httpOnly cookies
- bcryptjs password hashing with 12 salt rounds
- Role-based access control (planned)

### 2. Data Protection
- HTTPS enforced in production
- SQL injection prevention via Prisma ORM
- XSS prevention with Angular's sanitization
- CORS properly configured

### 3. API Security
- Rate limiting (100 requests per 15 minutes)
- Input validation with Zod schemas
- Request/response compression
- Security headers via Helmet.js (planned)

### 4. File Upload Security
- MIME type validation
- File size limits
- AWS S3 with private ACL
- CloudFront CDN with signed URLs

### 5. Dependencies
- Regular `npm audit` checks
- Automated security scanning via GitHub Actions
- Dependency updates tracked via Dependabot

### 6. Database Security
- PostgreSQL with encryption at rest
- Automated backups
- Connection pooling
- Parameterized queries

## Security Headers

The application implements the following security headers:
```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'
```

## Environment Variables

**Never commit secrets!** Ensure these are set in `.env` files (not in version control):
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `DATABASE_URL`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

## Vulnerability Disclosure Timeline

- **Day 1**: You submit the vulnerability report
- **Day 2**: We acknowledge receipt and begin investigation
- **Day 7**: We confirm the issue and start working on a fix
- **Day 14**: A patch is released (typical timeline)
- **Day 30**: Full disclosure (if appropriate)

We appreciate your responsible disclosure and will credit you appropriately (if you wish).

## Compliance

This project aims to comply with:
- OWASP Top 10 security practices
- Node.js security best practices
- Angular security guidelines

## Contact

For security issues, email: **[YOUR_EMAIL_HERE]**

For general questions, open an issue with the `security` label.
