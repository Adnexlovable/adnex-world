# Start collecting payments with Shopify

## Goal
Enable built-in payments for ADNEX so customers can buy physical products (machinery, vehicles, gear) online.

## Context
- Seller country: Oman
- Product type: physical goods (heavy machinery, luxury 4x4 vehicles, outdoor/camping gear)
- Built-in Stripe and Paddle are not available for this combination; Shopify is the supported built-in option.

## Plan

1. Enable Shopify integration
   - Create a new Shopify development store (default, since no existing store was provided).
   - Explain the 30-day unclaimed-store window and the 120-day post-claim free trial.

2. Connect store data to the app
   - After enable, retrieve the Shopify connection details and credentials.
   - Set up server-side calls to fetch products/collections from Shopify via the Lovable connector gateway.

3. Build storefront UI
   - Add a Shopify-powered product grid/listing page.
   - Add product detail pages linked from the grid.
   - Reuse the existing dark/reddish-orange theme.

4. Cart and checkout
   - Add an "Add to cart" flow using Shopify's checkout or cart API.
   - Redirect buyers to Shopify checkout to complete payment.

5. Verify
   - Confirm products load, cart works, and checkout redirects successfully in preview.

## Notes
- Claiming the store is deferred until the user explicitly asks to claim.
- A paid Shopify plan is required after the post-claim trial to go live selling.
