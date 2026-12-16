# Security Policy

## Reporting a vulnerability

Please do not publish credentials, tokens, customer data, or exploitable security details in a public issue. For a private report, contact the repository maintainer through the contact method listed in the repository profile.

## Deployment checklist

- Use a unique, high-entropy `JWT_SECRET` (32+ random characters) and rotate it if exposed.
- Never commit `.env` files, API keys, database credentials, or production admin passwords.
- Restrict MongoDB network access and create a least-privilege database user.
- Configure `CLIENT_URL` with only the exact deployed storefront and admin origins.
- Serve all deployed applications over HTTPS.
- Use a unique production admin account and disable public/admin self-registration.
- Keep Node.js dependencies updated and review security advisories before releases.
- Back up the database and test restore procedures.
