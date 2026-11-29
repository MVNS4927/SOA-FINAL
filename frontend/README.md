# MarketGrid Frontend

React + Vite (JavaScript) frontend for the Multi-Vendor E-Commerce Microservices backend.
It talks **only to the API Gateway** (`http://localhost:8080`). No mock data is used.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 (Node.js 20 or newer is recommended).

The Gateway URL defaults to `http://localhost:8080`. To change it, copy `.env.example` to `.env`
and edit `VITE_API_BASE_URL`.

## Before you start the frontend

1. Start Eureka, User, Vendor, Product, Order services and the API Gateway.
2. The API Gateway must allow CORS for the origin `http://localhost:5173`
   (methods GET, POST, PUT, DELETE, OPTIONS; headers `Authorization` and `Content-Type`).
   Configure CORS in the Gateway only, not again in the individual services, or the browser
   will see duplicate CORS headers and block the response.

## Pages

| Route | Access | Purpose |
|-------|--------|---------|
| `/` | public | Landing page |
| `/register`, `/login` | public | Create account, sign in (JWT stored in `localStorage` as `token`) |
| `/products`, `/products/:id` | public route* | Browse active products, details, add to cart |
| `/cart` | public route | Client-side cart (kept in the browser, no backend cart API) |
| `/checkout` | logged in | Enter shipping address, `POST /api/orders` |
| `/orders`, `/orders/:id` | logged in | `GET /api/orders`, `GET /api/orders/{id}` |

\* The Gateway decides whether product endpoints need a token. The JWT is always sent when the
user is logged in, and a 401 response clears the token and redirects to `/login`.

## API calls used

- `POST /api/auth/register` with `{ name, email, password }`
- `POST /api/auth/login` with `{ email, password }` (the JWT is read from `token`, `accessToken`, `access_token` or `jwt`)
- `GET /api/products`, `GET /api/products/{id}`
- `POST /api/orders` with **only** `{ items: [{ productId, quantity }], shippingAddress }`
- `GET /api/orders`, `GET /api/orders/{id}`

Prices, `userId`, `vendorId` and `totalAmount` are never sent; the backend calculates them.

## Project structure

```
src/
  components/  Navbar, ProductCard, ProductImage, ProtectedRoute, Loading, Alert, Field, StatusBadge, OrderSummary
  context/     AuthContext (JWT + role), CartContext (client-side cart)
  pages/       Home, Login, Register, Products, ProductDetails, Cart, Checkout, Orders, OrderDetails
  services/    api.js (fetch wrapper), authService.js, productService.js, orderService.js
  utils/       jwt.js (decode payload for UI only), format.js (price/date helpers)
```

The role shown in the navbar is decoded from the JWT for display only. The backend enforces authorization.
Vendor and admin dashboards are not included because no vendor/admin endpoint contracts were provided.

Prices are formatted as INR in `src/utils/format.js`; change the currency there if needed.
