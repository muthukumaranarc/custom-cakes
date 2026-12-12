# Sample Order Workflow

## Catalog order
1. Customer browses products / searches / filters.
2. Adds product to cart (size/qty/options).
3. Proceeds to checkout (contact, address, delivery date/slot, payment).
4. Server validates price/availability and creates order.
5. Order status timeline:
   - `placed` -> `baking` -> `quality_check` -> `out_for_delivery` -> `delivered`
   - Exception states: `cancelled`, `refund_pending`, `refunded`.

## Custom cake order
1. Customer configures cake in builder.
2. Frontend requests price quote (`/custom-cakes/quote`).
3. Customer adds custom cake to cart and checks out.
4. Bakery confirms design (optional review step) then bakes.
5. Same delivery timeline as catalog orders.

## Frontend demo behavior (no backend)
- Cart, wishlist, custom-cake draft, and feedback are stored in `localStorage`.
- Checkout creates a local demo order record and shows confirmation.
- "Buy again" copies an order item into cart.
- Invoice download uses browser print/PDF.
