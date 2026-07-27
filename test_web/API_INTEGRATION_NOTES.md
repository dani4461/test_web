# API Integration Notes

Your backend already had a complete, working REST API (Express + MySQL, JWT auth) —
routes and controllers for auth, hotels, rooms, food, drinks, cart, and orders.
The piece that was missing was the **frontend actually calling it**: the
`frontend/src/services` folder was empty and every page used hardcoded mock
data with `setTimeout`s instead of real requests.

## What was added

**`frontend/src/services/`** — a thin fetch-based API client, one file per resource:
- `api.js` — base request helper (adds `Authorization: Bearer <token>` header, parses JSON, throws on non-2xx with the backend's `message`)
- `authService.js` — signup, login, getMe, logout, token/user storage
- `hotelService.js`, `roomService.js`, `foodService.js`, `drinkService.js` — list/get/book
- `cartService.js` — get/add/update/remove cart items
- `orderService.js` — checkout, order history, booking history

**`frontend/.env`** — `REACT_APP_API_URL=http://localhost:5000/api` (points the frontend at your backend)

## What was changed

- **`Login.js` / `Signup.js`** — now call `authService.login` / `authService.signup` against
  `/api/auth/login` and `/api/auth/signup` instead of faking a user with `setTimeout`.
- **`App.js`** — session is now backed by the JWT returned from the API (stored in
  `localStorage`), and verified against `GET /api/auth/me` on load so a stale/expired
  token doesn't leave you "logged in" with a dead session.
- **`Dashboard.js`** — this was the core of the app. All hardcoded arrays (hotels, rooms,
  food, drinks) were removed and replaced with live calls to the API, refetched whenever
  you search/filter. The cart is now the real, persisted MySQL cart (`/api/cart`) instead
  of local component state, and "Place Order" calls `/api/orders/checkout`, which creates
  a real order row and clears the cart server-side. Hotel and room booking buttons now
  call `/api/hotels/:id/book` and `/api/rooms/:id/book` and show the real total price the
  server calculated.

## Running it

```bash
# Backend
cd backend
npm install
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql   # sample hotels/rooms/food/drinks
npm start        # http://localhost:5000

# Frontend (separate terminal)
cd frontend
npm install
npm start         # http://localhost:3000
```

Make sure `backend/.env` has correct MySQL credentials (`DB_USER`, `DB_PASSWORD`, `DB_NAME`),
and that `frontend/.env`'s `REACT_APP_API_URL` matches wherever your backend actually runs.

## Not touched

Nothing left mock/unwired anymore — `HotelBooking.js`, `RoomBooking.js`, and
`FoodOrdering.js` are now real, routed pages:

- `/hotels` → `HotelBooking.js` (uses `hotelService`)
- `/rooms` → `RoomBooking.js` (uses `roomService`)
- `/food` → `FoodOrdering.js` (uses `foodService`, plus `cartService` and
  `orderService` so "Add to Cart" and "Place Order" actually persist to MySQL
  instead of just showing an alert)

All three are registered in `App.js` and, like `/dashboard`, are protected
routes — you must be logged in to view them, since booking a hotel/room and
using the cart both require a valid JWT on the backend. This also finally
makes the "Hotels" / "Rooms" / "Food Order" links in your `Navbar.js` work —
previously they pointed at routes that didn't exist.
