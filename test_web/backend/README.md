# Hotel Management System — Backend (Node.js + Express + MySQL)

This is the backend API for your React Hotel Management frontend. It connects to your **local MySQL database** and provides all the endpoints your Dashboard (Hotels, Rooms, Food, Drinks, Cart, Auth) needs.

## 1. Prerequisites

- Node.js v14+ installed
- MySQL Server installed and running on your computer
- The MySQL root password (or a user with privileges to create databases)

## 2. Setup Steps

### Step 1 — Install dependencies
```bash
cd backend
npm install
```

### Step 2 — Create the database and tables
Open a terminal and run (enter your MySQL password when prompted):
```bash
mysql -u root -p < database/schema.sql
```
This creates the `hotel_management` database with all tables (users, hotels, rooms, food_items, drinks, bookings, orders, order_items, cart_items).

### Step 3 — (Optional but recommended) Load sample data
This inserts the same sample hotels/rooms/food/drinks from your original mock data:
```bash
mysql -u root -p hotel_management < database/seed.sql
```

### Step 4 — Configure environment variables
Copy `.env.example` to `.env` and fill in your real MySQL credentials:
```bash
cp .env.example .env
```
Edit `.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=hotel_management
JWT_SECRET=make_this_a_long_random_string
CLIENT_URL=http://localhost:3000
```

### Step 5 — Start the server
```bash
npm start
```
You should see:
```
🚀 Server running on http://localhost:5000
✅ MySQL connected successfully: hotel_management
```

If you see a connection error instead, double-check `DB_PASSWORD` and that MySQL is actually running (`mysql -u root -p` should work from your terminal first).

For auto-restart during development:
```bash
npm run dev
```

## 3. API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Auth? | Description |
|---|---|---|---|
| POST | `/auth/signup` | No | `{ name, email, phone, password }` → creates user, returns JWT |
| POST | `/auth/login` | No | `{ email, password }` → returns JWT |
| GET | `/auth/me` | Yes | Returns logged-in user's profile |
| GET | `/hotels?destination=&minPrice=&maxPrice=` | No | List/search hotels |
| GET | `/hotels/:id` | No | Single hotel |
| POST | `/hotels/:id/book` | Yes | `{ checkIn, checkOut, guests, rooms }` |
| GET | `/rooms?type=&minPrice=&maxPrice=&guests=` | No | List/filter rooms |
| GET | `/rooms/:id` | No | Single room |
| POST | `/rooms/:id/book` | Yes | `{ checkIn, checkOut, guests }` |
| GET | `/food?category=` | No | List food items |
| GET | `/drinks?category=` | No | List drinks |
| GET | `/cart` | Yes | Get current user's cart |
| POST | `/cart` | Yes | `{ itemType: 'food'|'drink', itemId, quantity }` |
| PUT | `/cart/:cartItemId` | Yes | `{ quantity }` |
| DELETE | `/cart/:cartItemId` | Yes | Remove one cart item |
| DELETE | `/cart` | Yes | Clear entire cart |
| POST | `/orders/checkout` | Yes | Converts cart → order, clears cart |
| GET | `/orders` | Yes | Order history |
| GET | `/orders/bookings` | Yes | Hotel/room booking history |

**Auth header** for protected routes:
```
Authorization: Bearer <token>
```

## 4. Connecting Your React Frontend

Your frontend currently uses `localStorage` + mock arrays inside `Dashboard.js`. To connect it to this real backend:

**a) Create an API helper** in `src/api.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...options.headers
    }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  signup: (body) => request('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getHotels: (params = '') => request(`/hotels${params}`),
  getRooms: (params = '') => request(`/rooms${params}`),
  getFood: () => request('/food'),
  getDrinks: () => request('/drinks'),
  getCart: () => request('/cart'),
  addToCart: (body) => request('/cart', { method: 'POST', body: JSON.stringify(body) }),
  checkout: () => request('/orders/checkout', { method: 'POST' })
};
```

**b) In Login.js / Signup.js**, replace the fake `setTimeout` login with:
```javascript
const data = await api.login({ email, password });
localStorage.setItem('token', data.token);
localStorage.setItem('userData', JSON.stringify(data.user));
setIsLoggedIn(true);
navigate('/dashboard');
```

**c) In Dashboard.js**, replace the hardcoded `hotels`, `rooms`, `foodItems`, `coldDrinks` arrays with `useEffect` calls to `api.getHotels()`, `api.getRooms()`, etc., and replace local cart state with calls to `api.getCart()` / `api.addToCart()`.

**d) Add a `.env` file in your frontend root** (not this backend folder):
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 5. Project Structure

```
backend/
├── .env.example
├── .gitignore
├── package.json
├── server.js                 # Express app entry point
├── config/
│   └── db.js                 # MySQL connection pool
├── database/
│   ├── schema.sql            # Run this first — creates DB & tables
│   └── seed.sql              # Run this second — sample data
├── middleware/
│   └── auth.js               # JWT verification middleware
├── controllers/               # Business logic per resource
│   ├── authController.js
│   ├── hotelController.js
│   ├── roomController.js
│   ├── foodController.js
│   ├── drinkController.js
│   ├── cartController.js
│   └── orderController.js
└── routes/                    # Route definitions per resource
    ├── authRoutes.js
    ├── hotelRoutes.js
    ├── roomRoutes.js
    ├── foodRoutes.js
    ├── drinkRoutes.js
    ├── cartRoutes.js
    └── orderRoutes.js
```

## 6. Security Notes

- Passwords are hashed with bcrypt before being stored — never stored in plain text.
- Auth uses JWT tokens (7-day expiry by default, configurable via `JWT_EXPIRES_IN`).
- Change `JWT_SECRET` in `.env` to a long random string before any real deployment.
- CORS is restricted to `CLIENT_URL` — update this if you deploy the frontend elsewhere.
