# Deployment guide

## 1. Backend API

Deploy the `backend/` folder as a Node.js web service. Configure:

- `NODE_ENV=production`
- `PORT` (provided by the hosting platform)
- `MONGODB_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (strong unique secret)
- `JWT_EXPIRES_IN=7d` or your preferred expiry
- `CLIENT_URL=https://your-storefront-domain,https://your-admin-domain`

Build command: `npm install` (or platform install command). Start command: `npm start`.

Do not set `SEED_ADMIN_PASSWORD` to a public/sample value. Create the admin account through a secure one-time environment configuration and remove seed credentials after the account is created.

## 2. Customer storefront

Create a static frontend deployment with root directory `frontend/storefront`.

- Build command: `npm install && npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://your-api-domain/api`
- Environment variable: `VITE_ADMIN_URL=https://your-admin-domain`

Configure SPA fallback/rewrite so all paths return `index.html`.

## 3. Admin panel

Create a second static frontend deployment with root directory `frontend/admin`.

- Build command: `npm install && npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://your-api-domain/api`
- Environment variable: `VITE_STOREFRONT_URL=https://your-storefront-domain`

Configure SPA fallback/rewrite so all paths return `index.html`.

## 4. Final checks

- Add both frontend domains to backend `CLIENT_URL`.
- Confirm `/api/health` returns `{ "status": "ok" }`.
- Test admin login and verify non-admin accounts receive HTTP 403 on admin APIs.
- Test product creation, editing, deletion, order status changes and customer suspension.
- Check the storefront and admin panel on mobile, tablet and desktop widths.
