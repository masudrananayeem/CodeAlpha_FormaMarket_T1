# FORMA Market — V2 Premium Edition

A full-stack creative e-commerce marketplace built for the CodeAlpha Full Stack Development internship (Task 1: Simple E-commerce Store). The repository keeps the frontend and backend separate while sharing one GitHub repository.

## V2 highlights

- Premium, responsive editorial storefront with curated product collections.
- Product catalogue with category filters, text search, sorting and product detail pages.
- Persistent shopping cart, customer registration/login and JWT-protected sessions.
- Checkout with server-side price/stock validation, Cash on Delivery and order history.
- Admin control room with sales/order/customer/product overview.
- Admin product CRUD (create, edit, delete) and order status management.
- Low-stock overview and stock restoration when an order is cancelled.
- MongoDB/Mongoose models, password hashing, Helmet, CORS, request rate limits and centralized API errors.

## Repository structure

```text
CodeAlpha_FormaMarket/
├── frontend/                 # React + Vite + TypeScript + Tailwind
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/             # Storefront, account, checkout, admin
│       ├── services/
│       └── types.ts
├── backend/                  # Node.js + Express + MongoDB
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or newer recommended
- npm
- MongoDB local instance or MongoDB Atlas database

## Setup

1. Extract the ZIP and open the `CodeAlpha_FormaMarket` folder in VS Code.
2. Install all dependencies from the repository root:

   ```bash
   npm run install:all
   ```

3. Configure the backend:

   ```bash
   cp backend/.env.example backend/.env
   ```

   Set `MONGODB_URI`, a long random `JWT_SECRET`, and `CLIENT_URL` in `backend/.env`.

4. Configure the frontend:

   ```bash
   cp frontend/.env.example frontend/.env
   ```

   Set `VITE_API_URL=http://localhost:5000/api` for local development.

5. (Optional but recommended) Add an admin account to `backend/.env` before seeding:

   ```env
   SEED_ADMIN_EMAIL=admin@formamarket.local
   SEED_ADMIN_PASSWORD=Choose-A-Strong-Password
   ```

6. Seed the sample product catalogue and optional admin account:

   ```bash
   npm run seed
   ```

7. Start frontend and backend together from the repository root:

   ```bash
   npm run dev
   ```

8. Open `http://localhost:5173`. The API health endpoint is `http://localhost:5000/api/health`.

## Admin workspace

After seeding with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`, sign in using those credentials and open `/admin` (or choose **Studio admin** in the navigation). The admin role is assigned only by the backend seed configuration; public registration always creates a customer account.

Admin capabilities:

- View revenue, order, customer and product totals.
- Review recent orders and low-stock items.
- Create, edit and delete products.
- Update order fulfilment status.

## Main API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health |
| GET | `/api/products` | Public | Product listing, filtering, search, sorting |
| GET | `/api/products/:slug` | Public | Product details |
| POST | `/api/auth/register` | Public | Customer registration |
| POST | `/api/auth/login` | Public | Login and JWT |
| GET | `/api/auth/me` | Signed in | Current user |
| POST | `/api/orders` | Signed in | Place an order |
| GET | `/api/orders/my-orders` | Signed in | Customer order history |
| GET | `/api/admin/dashboard` | Admin | Dashboard metrics |
| GET | `/api/admin/orders` | Admin | All orders |
| PATCH | `/api/admin/orders/:id/status` | Admin | Update order status |
| POST | `/api/products` | Admin | Create product |
| PATCH | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

## Scripts

From repository root:

- `npm run install:all` — install root, backend and frontend dependencies.
- `npm run dev` — run backend and frontend concurrently.
- `npm run build` — build the frontend for production.
- `npm run seed` — insert sample products and optionally create/update the admin account.
- `npm start` — start the backend in production mode.

## Deployment notes

Deploy `frontend` and `backend` as separate services from this same GitHub repository. Set the frontend build command to `npm install && npm run build` with output directory `dist`. Set the backend start command to `npm start`. Configure production `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend origin), and frontend `VITE_API_URL` (your deployed backend `/api` URL). Never commit `.env` files or real secrets.

## Important project notes

- Product images in the seed catalogue use remote Unsplash image URLs; internet access is needed to display them.
- Checkout currently supports Cash on Delivery; no online payment gateway is claimed or integrated.
- This archive contains source code and setup instructions. Install dependencies and connect MongoDB in your own environment before runtime testing and deployment.
