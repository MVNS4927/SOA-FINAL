# MarketGrid Commerce — Multi-Vendor E-Commerce Platform

A multi-tenant e-commerce microservices platform built with **Spring Boot**, **Spring Cloud (Gateway, Eureka, OpenFeign)**, **PostgreSQL**, **React + Vite**, **Docker**, and **Render Blueprint IaC (`render.yaml`)**.

## Architecture

| Component | Path | Default Port | Description |
| :--- | :--- | :--- | :--- |
| **Eureka Server** | `backend/eureka-server` | `8761` | Service discovery registry |
| **API Gateway** | `backend/api-gateway` | `8080` | Central routing, CORS, and JWT validation (`X-User-Id`, `X-User-Email`, `X-User-Role`) |
| **User Service** | `backend/user-service` | `8081` | Registration, BCrypt login, JWT issuance (`CUSTOMER`, `VENDOR`, `ADMIN`), schema `user_db` |
| **Vendor Service** | `backend/vendor-service` | `8082` | Vendor onboarding (`PENDING`, `APPROVED`, `REJECTED`), Admin approval, schema `vendor_db` |
| **Product Service** | `backend/product-service` | `8083` | Vendor-isolated catalog & stock reservation via OpenFeign (`VendorClient`), schema `product_db` |
| **Order Service** | `backend/order-service` | `8084` | Multi-vendor combined order placement & stock reservation via OpenFeign (`ProductClient`), schema `order_db` |
| **Common Library** | `backend/common-library` | — | Shared `JwtUtil` |
| **Frontend** | `frontend/` | `5173` | React 18 + Vite 6 storefront, Vendor Dashboard, and Admin Dashboard |

---

## Local Containerized Run (`docker-compose`)

No local PostgreSQL, Java, or Node installation is required:

```bash
cp .env.example .env
docker compose up --build -d
```

- **Storefront UI**: http://localhost:5173
- **API Gateway**: http://localhost:8080
- **Eureka Dashboard**: http://localhost:8761

---

## Cloud Deployment on Render (`render.yaml` Blueprint)

The root [`render.yaml`](./render.yaml) provisions the entire stack in one step:
- `marketgrid-db` (Render Managed PostgreSQL 16 with 4 isolated schemas: `user_db`, `vendor_db`, `product_db`, `order_db`)
- `marketgrid-eureka-server`
- `marketgrid-user-service`, `marketgrid-vendor-service`, `marketgrid-product-service`, `marketgrid-order-service`
- `marketgrid-api-gateway`
- `marketgrid-frontend` (Render Static Site with SPA rewrite)

### Deployment Steps
1. Open [Render Dashboard](https://dashboard.render.com) → **New + → Blueprint**.
2. Select `MVNS4927/SOA-FINAL` (`main` branch) and click **Apply**.
3. Wait for `marketgrid-db` and `marketgrid-eureka-server` to become healthy.
4. **Verify hostnames if Render adds a random suffix**:
   - If `marketgrid-eureka-server` gets a suffixed hostname (e.g., `marketgrid-eureka-server-xxxx.onrender.com`), update `EUREKA_CLIENT_SERVICEURL_DEFAULTZONE` in the `marketgrid-shared` environment group to `https://<your-eureka-hostname>/eureka/`.
   - If `marketgrid-api-gateway` gets a suffixed hostname, update `VITE_API_BASE_URL` on `marketgrid-frontend` to `https://<your-api-gateway-hostname>.onrender.com` and trigger a manual deploy on the frontend.
5. **Free Tier Cold Start Tip**: Wake `marketgrid-eureka-server` and `marketgrid-api-gateway` first if services have been idle for 15+ minutes.
