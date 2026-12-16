# FORMA Market V5 — Feature Notes

## Creative discovery
- Curated collection landing page links to the existing server-filtered product catalogue.
- Admins can add custom category names while creating/editing products; storefront filters load categories from the API.
- Artist directory is generated from product records; artist detail pages use backend artist filtering and server-side pagination.
- Product detail supports selectable alternate images, artist/edition information, stock visibility and customer reviews.

## Community and retention
- Signed-in customers can submit one review per product. New reviews start in `pending` state and are not public until an administrator approves them.
- Administrators can approve or reject reviews from the Reviews workspace.
- Newsletter signups are normalized and stored uniquely. The public signup endpoint is rate-limited.
- Administrators can browse the subscriber list with server-side pagination, copy the visible page's email addresses and remove a subscriber.

## Administration
- Dashboard includes pending review and newsletter subscriber counts.
- Reviews and newsletter subscribers have separate admin pages.
- Existing product, order and customer pagination remains server-side.

## Licensing and third-party assets
- Project source code is licensed under the MIT License in `LICENSE`.
- Remote image URLs, fonts and other third-party assets remain subject to their respective owners' terms and licenses; the MIT license does not relicense those assets.
