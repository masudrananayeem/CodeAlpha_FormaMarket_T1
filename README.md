# FORMA Market — CodeAlpha Task 1 (Creative Commerce Edition (V5))

FORMA Market is a full-stack, multi-page e-commerce application prepared for the CodeAlpha Full Stack Development internship, Task 1: Simple E-commerce Store. The customer storefront and administrator panel are separate frontend applications, while both use one shared backend API. The V5 creative-commerce edition adds artist discovery, curated collections, moderated product reviews and newsletter audience management. All three parts remain in one Git repository.

## Repository structure

```text
CodeAlpha_FormaMarket_T1/
├── frontend/
│   ├── storefront/              # Customer website — React + Vite + TypeScript
│   │   └── src/
│   │       ├── components/
│   │       ├── context/
│   │       ├── pages/
│   │       ├── services/
│   │       └── types.ts
│   └── admin/                   # Separate admin application — React + Vite + TypeScript
│       └── src/
│           ├── components/
│           ├── layouts/
│           ├── pages/
│           ├── services/
│           └── types.ts
├── backend/                     # Express REST API + MongoDB/Mongoose
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── server.js
├── docs/
│   ├── ASSETS.md
│   ├── FEATURES-V5.md
│   ├── DEPLOYMENT.md
│   └── QA-CHECKLIST.md
├── package.json
├── .gitignore
├── LICENSE
├── SECURITY.md
└── README.md
```

## Technology stack

- Storefront and admin: React 18, TypeScript, Vite, React Router, Framer Motion (storefront), Lucide React.
- Backend: Node.js, Express, MongoDB, Mongoose.
- Security: JWT authentication, bcrypt password hashing, role-based admin authorization, Helmet, CORS allowlist, rate limiting.

## Applications and local URLs

| Application | URL | Purpose |
|---|---|---|
| Customer storefront | http://localhost:5173 | Browse products, cart, checkout, account, wishlist and orders |
| Admin panel | http://localhost:5174 | Dashboard, products, orders and customers |
| Backend API | http://localhost:5000 | REST API |
| Health check | http://localhost:5000/api/health | API status |

## Setup on Windows / VS Code

**1. Requirements**

Install Node.js 20 LTS or newer and have a MongoDB local instance or MongoDB Atlas connection available.

**2. Extract and open the repository root**

Open the folder containing this README in VS Code. Do not open only `frontend/storefront` or `frontend/admin`.

**3. Install dependencies**

```bash
npm run install:all
```

**4. Configure the backend**

Copy `backend/.env.example` to `backend/.env`. Set your MongoDB connection string and replace `JWT_SECRET` with a long random secret. Set a private admin email and password for local development.

**5. Configure both frontend apps**

Copy `frontend/storefront/.env.example` to `frontend/storefront/.env` and `frontend/admin/.env.example` to `frontend/admin/.env`. The defaults are correct for local development.

**6. Seed sample products and create the development admin**

```bash
npm run seed
```

The seed script inserts or updates the sample products by slug; it does not delete the existing catalogue. If both `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` are configured, it creates or updates that admin account. Change the sample password before using the app beyond local development.

**7. Start all three services**

```bash
npm run dev
```

Open the storefront and admin URLs listed above. Use the admin email/password configured in `backend/.env` to sign in at the admin URL.

## V5 creative commerce additions

- MIT License for the project source code (`LICENSE`).
- Editorial collection discovery page and artist/maker directory generated from catalogue data.
- Artist detail pages with backend filtering and server-side pagination.
- Product image gallery, artist/edition metadata, community rating summary and review form.
- Customer reviews enter a moderation queue; administrators can approve or reject them. Only approved reviews appear publicly.
- Newsletter signup with normalized unique emails and API rate limiting.
- Admin review moderation and paginated newsletter audience pages, including subscriber removal.
- Admin-created custom product categories are reflected in the storefront category filters.
- Dashboard indicators for pending reviews and newsletter subscribers.

## Customer website pages and features

- Home page with featured products and editorial sections.
- Shop page with category filters, debounced search, sorting and server-side pagination.
- Product details page.
- Registration and login.
- Persistent cart and wishlist (browser local storage).
- Checkout with server-side price and stock verification; Cash on Delivery.
- Customer order history with server-side pagination and order status display.
- Responsive navigation, product grids, forms and mobile layouts.

## Separate admin panel pages and controls

- Secure admin login; the API checks the admin role on every protected admin endpoint.
- Overview dashboard: sales total, order count, customer count, product count, pending review count, subscriber count, recent orders and low-stock list.
- Products: create, edit, delete, search and server-side pagination.
- Orders: search, filter by status, server-side pagination and status updates.
- Customers: search, server-side pagination and suspend/restore customer accounts.
- Reviews: paginated moderation queue with approve/reject controls.
- Subscribers: paginated newsletter audience with copy-page and remove controls.
- Product categories: create custom category names while editing or adding a product.
- Suspending an account prevents subsequent login and invalidates protected API access.

## Pagination and scalability notes

- Storefront product listing is paginated by the backend; the browser only receives the current page.
- Admin product, order, customer, review and subscriber lists use backend `skip`/`limit` pagination and total-count metadata.
- API pagination defaults to 10 records and caps page size at 100 for admin lists; public product listing caps page size at 60.
- Search and status filters are applied before counting and pagination, so the page count reflects the filtered result set.
- MongoDB indexes include product text search, unique product slug, unique user email and timestamp-backed sort fields. For very large catalogues, consider compound indexes and cursor pagination after measuring query plans.

## Useful commands

```bash
npm run dev                 # Start API, storefront and admin together
npm run build               # Production build both frontend apps
npm run build:storefront    # Build customer website only
npm run build:admin         # Build admin panel only
npm run check:backend       # Check backend JavaScript syntax
npm run seed                # Seed sample catalogue and optional admin account
npm run start               # Start backend in production mode
```

## Deployment overview

Deploy the backend as a Node.js service and connect it to MongoDB Atlas. Deploy `frontend/storefront` and `frontend/admin` as two separate static sites. Set each frontend's `VITE_API_URL` to the deployed API URL plus `/api`. Set the backend `CLIENT_URL` to the comma-separated list of both deployed frontend origins. Detailed notes are in `docs/DEPLOYMENT.md`.

## License

This repository source code is licensed under the MIT License. Third-party images, fonts and other assets retain their own licenses; see `docs/ASSETS.md`.

## Important production notes

- Never commit `.env` files, MongoDB credentials, JWT secrets or admin passwords.
- Use HTTPS for all deployed apps and API requests.
- Do not use the sample admin credentials in production.
- Customer reviews require administrator approval before public display. Newsletter subscribers can be viewed and copied page-by-page from the admin panel.
- The current checkout supports Cash on Delivery only; no online payment gateway is integrated.
- Cart and wishlist are stored locally in the browser and are not synchronized between devices.
- Before final submission, complete the manual test cases in `docs/QA-CHECKLIST.md` against your own MongoDB instance.

## CodeAlpha submission

Repository name: `CodeAlpha_FormaMarket`

Keep `frontend/storefront`, `frontend/admin` and `backend` inside the same repository. Upload the complete source code, publish a short project walkthrough video with the repository link on LinkedIn, and submit through the CodeAlpha submission form as instructed in the internship brief.
