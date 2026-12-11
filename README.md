# FORMA Market — V3

A full-stack creative e-commerce marketplace built for the CodeAlpha Full Stack Development internship, Task 1 (Simple E-commerce Store).

## Project structure

```text
CodeAlpha_FormaMarket/
├── frontend/   # React + Vite + TypeScript storefront and admin UI
├── backend/    # Express REST API + MongoDB models
├── package.json
├── .gitignore
└── README.md
```

## V3 improvements

- Persistent wishlist with a dedicated page, navigation count, product-card save controls and product-detail save controls.
- Wishlist persists in browser localStorage across refreshes on the same device.
- Debounced shop search to reduce repeated API requests while typing.
- Improved responsive wishlist layouts and empty state.
- Existing customer storefront, cart, authentication, checkout, order history and protected admin product/order management retained.
- Frontend and backend remain separate folders in one Git repository.

## Technology

- Frontend: React 18, Vite, TypeScript, React Router, Tailwind CSS, Framer Motion, Lucide React.
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Helmet and express-rate-limit.

## Requirements

- Node.js 20 or newer recommended.
- MongoDB local instance or MongoDB Atlas database.

## Setup

1. Extract the ZIP and open the `CodeAlpha_FormaMarket` folder in VS Code.
2. Install root dependencies and both application dependencies:

   ```bash
   npm run install:all
   ```

3. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, a long random `JWT_SECRET`, and `CLIENT_URL`.
4. Copy `frontend/.env.example` to `frontend/.env`. Set `VITE_API_URL=http://localhost:5000/api` for local development.
5. (Optional) Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `backend/.env` to create/update a development admin account.
6. Add sample products and the optional admin account:

   ```bash
   npm run seed
   ```

7. Start frontend and backend together:

   ```bash
   npm run dev
   ```

Frontend: http://localhost:5173  
Backend: http://localhost:5000  
Health check: http://localhost:5000/api/health

## Useful commands

```bash
npm run dev       # run frontend and backend together
npm run build     # build the frontend
npm run start     # start the backend in production mode
npm run seed      # seed sample products and optional admin
```

## Main customer features

- Browse, search, filter and sort products.
- View product details and stock availability.
- Save/remove products from wishlist.
- Add products to cart and update quantities.
- Register/login with password hashing and JWT authentication.
- Checkout and place orders (Cash on Delivery flow).
- View order history and order status.

## Admin features

- Protected admin dashboard and summary metrics.
- Create, edit and delete products.
- Review customer orders and update order statuses.
- Monitor low-stock products.

## Important notes

- Wishlist and cart are browser-local and are not synchronized across devices.
- Configure real MongoDB credentials and unique JWT secrets before deployment.
- Never commit `.env` files, API secrets or real customer data.
- Use HTTPS in production and configure `CLIENT_URL` and `VITE_API_URL` for the deployed domains.
- Payment gateway integration is not included; the checkout currently uses Cash on Delivery.

## CodeAlpha submission

Repository name: `CodeAlpha_FormaMarket`

Keep both `frontend/` and `backend/` in this same repository. Include a project demo video and GitHub repository link in your LinkedIn project post, then submit through the internship submission form.
