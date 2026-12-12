# Sugarloom – Fresh Troll Report (Frontend)

**Scope:** Frontend only (`frontend/`, React + Vite + Tailwind). No backend (by design).  
**Environment:** Local frontend checked at `http://localhost:5173/` (pages/buttons clicked through).  
**Status:** Demo frontend with localStorage-based sample workflow.

---

## What was checked (quick troll pass)

Pages/routes clicked through:
- `/` landing
- `/products`
- `/custom-cake`
- `/cart`
- `/checkout` (empty-cart guard)
- `/orders`
- `/feedback`
- `/help`
- `/account`
- `/nope` (404)

Buttons/flows poked:
- Nav search (desktop/mobile), product filters, add-to-cart, wishlist toggle
- Custom cake builder options, save design, add to cart, add & go to cart
- Cart qty/remove/clear, proceed to checkout
- Checkout validation/place demo order
- Orders time filter, buy again, invoice/print, support/feedback links
- Feedback validation/submit, help search/FAQ accordion, newsletter subscribe
- Account sign in/out demo

---

## The main troll (reported)

### 1. Custom cakes need more informations before finalizing the order (BIG TROLL)
This was real. Before, a custom cake could be added to cart with almost no confirmation details.

**Fix applied in code now (frontend):**
- Custom cake builder requires: **occasion, recipient name, cake message, contact number, delivery date** before adding to cart.
- Shows inline validation errors + toast when required info is missing.
- “Add & go to cart” only navigates when validation passes.
- Cart shows custom-cake details (recipient/occasion/message/contact/delivery date) and warns if details are missing.
- Checkout blocks placing an order if a custom cart item is missing required custom details.

**Still troll-worthy (next improvements):**
- No delivery **time slot** / pickup-vs-delivery choice.
- No address capture in builder (checkout collects address, but custom cake should confirm delivery mode earlier).
- Reference photo is filename-only (no preview/upload/storage).
- No allergy notes / serving guidance confirmation / design approval step.
- Contact number format is only lightly validated.

---

## New trolls found (current state)

### 2. Checkout is still demo-only (but at least honest)
- “Place demo order” creates a local order in `localStorage`.
- No real payment, no real backend, no real order tracking.
- Good enough for frontend demo; dangerous if someone thinks it’s real.

### 3. Cart/Orders/Feedback/Newsletter are browser-local
- Data lives in `localStorage` (`sugarloom_store_v1`).
- Clearing browser storage = goodbye cart/orders/feedback.
- Different device/browser = no shared state (expected until backend).

### 4. Product catalog is static and tiny
- Only 6 hardcoded products.
- No product detail page, no size/weight options, no real availability.
- “Photo Cakes” category is no longer a fake filter option (categories come from data now) — less troll, but still limited catalog.

### 5. Search is basic (works, but not smart)
- Nav search and products-page search work via query string (`/products?q=...`).
- It’s simple text matching only (no suggestions, no typo tolerance, no category-aware ranking).

### 6. Orders actions are demo actions
- Invoice opens a printable window (nice), not a real PDF from backend.
- “Buy again” copies items into cart (works), but doesn’t verify current availability/price.
- “Get support” just routes to Help with order context.
- No real cancel/return/modify flow.

### 7. Account is a fake door
- Sign in/out only toggles local demo state.
- No OTP, no profile edit, no saved addresses, no order history per real user.

### 8. Images are heavy
- PNG assets are large (1MB+ each). Looks good, loads heavy.
- Needs WebP/AVIF + responsive sizes for production.

### 9. Accessibility/UX nits still hanging around
- Color-swatch buttons are usable but could be clearer for keyboard/screen-reader users.
- Some “demo/local” messaging is subtle.
- No toast history / undo for cart remove.
- Mobile menu closes on link click (good) but no Escape-key handling/focus trap.

### 10. The “troll-proofing” still depends on frontend discipline
- Prices/totals are calculated on the client (fine for demo).
- Real backend must validate prices, stock, delivery slots, and order ownership.

---

## Buttons/pages status (current)

| Area | Status | Troll level |
|---|---|---|
| Landing | Working | Low |
| Products filters/search | Working (frontend) | Low |
| Add to cart / wishlist | Working (local state) | Low |
| Custom cake builder | Improved, required details added | Medium |
| Cart | Working (local state) | Low |
| Checkout | Demo order only | Medium |
| Orders | Demo data + local orders | Medium |
| Feedback | Local submit demo | Medium |
| Help | Working | Low |
| Account | Demo auth | Medium |
| 404 | Working | Low |

---

## Next sensible fixes (if we continue)

1. Add delivery slot + pickup/delivery + address fields to custom-cake flow.
2. Add product detail modal/page and proper checkout item options.
3. Add form-level phone/date validation and clearer error summary.
4. Add “clear demo data” button in Account.
5. Optimize images and add route/lazy loading.
6. When backend is ready, replace localStorage workflow with real API calls (see `backend/sample-workflow/`).

---

## Final troll

The app no longer pretends the cart is always `(2)`.  
Now it only pretends the bakery backend exists. Progress.
