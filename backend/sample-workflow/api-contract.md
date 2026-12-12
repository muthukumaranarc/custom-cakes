# Sample API Contract (Frontend Reference)

Base URL: `/api`

## Products
- `GET /products` — query: `q`, `category`, `minPrice`, `maxPrice`, `rating`, `dietary`, `sort`, `page`
- `GET /products/:id`

## Cart (guest or authenticated)
- `GET /cart`
- `POST /cart/items` body: `{ productId | customCakeId, qty, options }`
- `PATCH /cart/items/:itemId` body: `{ qty }`
- `DELETE /cart/items/:itemId`

## Custom cake
- `POST /custom-cakes/quote` body: builder config -> `{ breakdown, total, estimatedDelivery }`
- `POST /custom-cakes` body: builder config + reference photo -> `{ customCakeId }`

## Orders
- `POST /orders` body: cart + delivery/contact/payment -> `{ orderId, status }`
- `GET /orders` (current user)
- `GET /orders/:id` (status timeline + items + totals)

## Feedback / Support
- `POST /feedback` body: `{ rating, orderId?, categories[], message, recommend, contact? }`
- `POST /newsletter` body: `{ email }`

## Auth (suggested)
- `POST /auth/otp/request`
- `POST /auth/otp/verify`
- `GET /me`

## Notes
- Client price is an estimate; server confirms final quote.
- Order totals are computed server-side (subtotal, discount, delivery, GST, grand total).
- Upload reference photos via `POST /uploads` (signed URL or multipart).
