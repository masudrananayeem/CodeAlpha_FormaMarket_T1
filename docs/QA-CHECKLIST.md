# Manual QA checklist

Run these checks against a configured MongoDB database before submitting the project.

## Customer storefront

- [ ] Homepage and featured products load.
- [ ] Shop search, category filters and sorting work together.
- [ ] Pagination changes the server-returned product page and displays correct totals.
- [ ] Product detail page displays the selected product.
- [ ] Registration rejects invalid input and duplicate email addresses.
- [ ] Login/logout work and protected customer endpoints reject missing/expired tokens.
- [ ] Cart and wishlist persist after refresh.
- [ ] Checkout validates required shipping fields.
- [ ] Server recalculates order prices and checks stock before placing an order.
- [ ] Stock decreases after a successful order.
- [ ] Customer sees only their own order history and order history pagination works.

## Admin panel

- [ ] Admin can sign in at the separate admin URL.
- [ ] Customer account cannot sign in to the admin panel.
- [ ] Dashboard metrics and low-stock list load.
- [ ] Product create, edit and delete work.
- [ ] Product search and pagination work for more than one page of products.
- [ ] Order search, status filter and pagination work.
- [ ] Admin can update order status; cancelled orders cannot be reopened.
- [ ] Customer search and pagination work.
- [ ] Suspending a customer blocks future login; restoring allows login again.
- [ ] Direct calls to admin endpoints without admin role return HTTP 403.

## Responsive and reliability checks

- [ ] Storefront navigation works at 360px, 768px and desktop widths.
- [ ] Product grids, forms, cart and checkout do not overflow horizontally.
- [ ] Admin sidebar collapses into a mobile menu.
- [ ] Admin tables scroll horizontally on small screens without breaking the page.
- [ ] Loading, empty and API error states are visible and understandable.
- [ ] Both frontend production builds complete successfully.
- [ ] Backend health endpoint responds and MongoDB connection is stable.

## V5 creative commerce features

- [ ] Collections landing page opens each category in the shop with the correct filter selected.
- [ ] Artist directory lists makers from the product catalogue.
- [ ] Artist detail page filters products by artist and supports server-side pagination.
- [ ] Product image thumbnails switch the main product image.
- [ ] Signed-in customer can submit a 1–5 star review with a title and comment.
- [ ] New reviews remain pending and do not appear publicly before approval.
- [ ] Admin can view pending, approved and rejected reviews and moderate them.
- [ ] Only approved reviews contribute to the public product rating summary.
- [ ] Newsletter rejects invalid email addresses and stores normalized unique addresses.
- [ ] Newsletter endpoint rate limit responds after repeated submissions.
- [ ] Admin subscriber list is paginated and the visible page can be copied.
- [ ] Dashboard pending-review and subscriber metrics match the database.
- [ ] `LICENSE` is present at repository root and third-party assets are documented separately.
