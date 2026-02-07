# Textile Production Schedule Optimizer

A full-stack web application that optimizes textile factory production schedules to minimize dyeing machine cleaning time between color transitions. Orders are sequenced by color family (WHITE → LIGHT → MEDIUM → DARK → BLACK), with RUSH orders prioritized within each family, reducing cleaning overhead and improving deadline compliance.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Quick Start (Docker)](#quick-start-docker)
- [Docker Hub Images](#docker-hub-images)
- [Local Development](#local-development)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Cleaning Time Rules](#cleaning-time-rules)
- [Google OAuth Setup](#google-oauth-setup)

---

## Tech Stack

| Layer      | Technologies |
|-----------|--------------|
| **Backend** | Java 17, Spring Boot 3.2, Spring Data JPA, Spring Security, JWT, PostgreSQL, Maven |
| **Frontend** | React 18, Vite 5, TailwindCSS, Axios, React Router, @react-oauth/google |
| **DevOps** | Docker, Docker Compose, Nginx |

---

## Project Structure

```
Hackathon_Hcl_Tech/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/textile/
│   │   ├── config/             # WebConfig, SampleDataInitializer
│   │   ├── controller/         # REST controllers
│   │   ├── dto/                # Request/Response DTOs
│   │   ├── entity/             # JPA entities, enums
│   │   ├── exception/          # GlobalExceptionHandler, ResourceNotFoundException
│   │   ├── repository/         # JPA repositories
│   │   ├── security/           # JWT filter, JwtUtil, SecurityConfig
│   │   └── service/            # Business logic
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── application-docker.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                   # React (Vite) SPA
│   ├── src/
│   │   ├── api/                # Axios API clients (auth, orders, schedule, dashboard, simulation)
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # AuthContext
│   │   └── pages/              # Dashboard, OrderCreation, ScheduleView, Simulation, etc.
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Features

- **Landing page** – Hero, features, and call-to-action
- **Authentication** – Email/password login and signup, JWT-based sessions
- **Google OAuth** – Sign in with Google (optional)
- **Orders** – Create, edit, and delete orders with:
  - Order name, color, color family (WHITE, LIGHT, MEDIUM, DARK, BLACK)
  - Quantity (100–1000 meters), deadline, order type (RUSH, STANDARD, BULK)
- **Schedule optimization** – WHITE → LIGHT → MEDIUM → DARK → BLACK progression; RUSH orders first within each family
- **Export schedule** – Download optimized schedule as CSV or PDF for reports and factory floor display
- **Metrics** – Total cleaning time, efficiency score, time saved vs FIFO, deadline compliance
- **Dashboard** – Orders by color family and type, cleaning time saved, overdue and approaching-deadline alerts
- **Simulation** – Run optimization simulation (e.g. 100 test cases) and view results by test case ID
- **Sample data** – Loaded on first run when the database is empty

---

## Prerequisites

- **Docker & Docker Compose** (for containerized run), or
- **Java 17**, **Maven**, **Node.js 18+**, **PostgreSQL 14+** (for local run)

---

## Quick Start (Docker)

```bash
docker-compose up --build
```

- **Frontend:** http://localhost:3000  
- **Backend API:** http://localhost:8081/api  
- **PostgreSQL:** `localhost:5433` (user: `postgres`, password: `postgres`, DB: `textile`)

Backend in Docker uses port **8081** (mapped from container 8080). Frontend build uses `VITE_API_URL=http://localhost:8081/api` from docker-compose.

---

## Docker Hub Images

Pre-built images are published on Docker Hub and can be used to run the app without building locally.

| Image | Registry |
|-------|----------|
| **Backend** | `kathulavikasreddy/textile_optimizer_backend:latest` |
| **Frontend** | `kathulavikasreddy/textile_optimizer_frontend:latest` |

### Pull and run

```bash
docker pull kathulavikasreddy/textile_optimizer_backend:latest
docker pull kathulavikasreddy/textile_optimizer_frontend:latest
```

Use these image names in your `docker-compose.yml` or run them with your own PostgreSQL and networking setup.

### Build, tag, and push (maintainers)

From the project root, after building the images (e.g. with `docker-compose build`):

```bash
# Tag local images for Docker Hub
docker tag textile_optimizer_backend kathulavikasreddy/textile_optimizer_backend:latest
docker tag textile_optimizer_frontend kathulavikasreddy/textile_optimizer_frontend:latest

# Push (requires: docker login)
docker push kathulavikasreddy/textile_optimizer_backend:latest
docker push kathulavikasreddy/textile_optimizer_frontend:latest
```

---

## Local Development

### 1. Database

PostgreSQL must be running. Example:

- **Host:** localhost  
- **Port:** 5432  
- **Database:** `textile`  
- **User:** `postgres`  
- **Password:** (match `spring.datasource.password` in `application.properties`)

Create the database if needed:

```bash
createdb textile
```

### 2. Backend

```bash
cd backend
./mvnw spring-boot:run
```

API: **http://localhost:8080**

### 3. Frontend

```bash
cd frontend
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:8080/api, optional VITE_GOOGLE_CLIENT_ID
npm install
npm run dev
```

App: **http://localhost:3000** (or the port Vite prints).

---

## Configuration

### Backend (`backend/src/main/resources/application.properties`)

| Property | Description | Example |
|----------|-------------|--------|
| `spring.datasource.url` | PostgreSQL JDBC URL | `jdbc:postgresql://localhost:5432/textile` |
| `spring.datasource.username` | DB user | `postgres` |
| `spring.datasource.password` | DB password | (your password) |
| `server.port` | Server port | `8080` |
| `app.jwt.secret` | JWT signing secret (min 32 chars) | (your secret) |
| `app.jwt.expiration` | JWT expiry (ms) | `86400000` (24h) |
| `app.google.client-id` | Google OAuth client ID | (optional) |

### Frontend (`.env`)

| Variable | Description | Example |
|----------|-------------|--------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8080/api` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID | (optional) |

---

## API Reference

Base URL: `http://localhost:8080/api` (local) or `http://localhost:8081/api` (Docker).

**Authentication:** All endpoints except `/api/auth/**` require the JWT in the header:

```http
Authorization: Bearer <token>
```

---

### Auth (`/api/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login with email and password |
| POST | `/api/auth/signup` | No | Register a new user |
| POST | `/api/auth/google` | No | Authenticate with Google credential |
| GET | `/api/auth/me` | Yes | Get current user profile |

#### POST `/api/auth/login`

**Request body:**

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Response:** `200 OK`

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "type": "Bearer",
  "id": 1,
  "email": "user@example.com",
  "name": "User Name"
}
```

#### POST `/api/auth/signup`

**Request body:**

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123"
}
```

- `name`: 2–100 characters  
- `email`: valid email  
- `password`: min 6 characters  

**Response:** Same as login (`token`, `type`, `id`, `email`, `name`).

#### POST `/api/auth/google`

**Request body:**

```json
{
  "credential": "google-id-token-from-google-sign-in"
}
```

**Response:** Same as login.

#### GET `/api/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK` – same user object as login; `401` if not authenticated.

---

### Orders (`/api/orders`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | Yes | Create order |
| GET | `/api/orders` | Yes | List all orders |
| PUT | `/api/orders/{id}` | Yes | Update order |
| DELETE | `/api/orders/{id}` | Yes | Delete order |

#### POST `/api/orders`

**Request body:**

```json
{
  "orderName": "Order A",
  "color": "Navy Blue",
  "colorFamily": "DARK",
  "quantity": 500,
  "deadline": "2025-02-15T18:00:00",
  "orderType": "RUSH"
}
```

- `orderName`: string (required)  
- `color`: string (required)  
- `colorFamily`: `"WHITE"` \| `"LIGHT"` \| `"MEDIUM"` \| `"DARK"` \| `"BLACK"`  
- `quantity`: number, 100–1000 (meters)  
- `deadline`: ISO-8601 date-time  
- `orderType`: `"RUSH"` \| `"STANDARD"` \| `"BULK"`  

**Response:** `201 Created`

```json
{
  "id": 1,
  "orderName": "Order A",
  "color": "Navy Blue",
  "colorFamily": "DARK",
  "quantity": 500,
  "deadline": "2025-02-15T18:00:00",
  "orderType": "RUSH",
  "productionTime": 120.5,
  "cleaningTimeFromPrevious": null,
  "positionInSchedule": null,
  "deadlineStatus": "OK"
}
```

#### GET `/api/orders`

**Response:** `200 OK` – array of order objects (same shape as above).

#### PUT `/api/orders/{id}`

**Request body:** Same as POST create.  
**Response:** `200 OK` – updated order.

#### DELETE `/api/orders/{id}`

**Response:** `204 No Content`.

---

### Schedule (`/api/schedule`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/schedule/optimize` | Yes | Run schedule optimization |
| GET | `/api/schedule` | Yes | Get current optimized schedule |

#### POST `/api/schedule/optimize`

**Response:** `200 OK`

```json
{
  "schedule": [ /* list of OrderResponseDTO with positionInSchedule, cleaningTimeFromPrevious */ ],
  "totalCleaningTime": 180.0,
  "fifoCleaningTime": 320.0,
  "totalOrders": 10,
  "cleaningTimeSaved": 140.0,
  "efficiencyScore": 85.5,
  "deadlineCompliance": 100.0,
  "extraCapacity": 2
}
```

#### GET `/api/schedule`

**Response:** `200 OK` – same structure as optimize (last optimized result or empty schedule).

---

### Dashboard (`/api/dashboard`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/dashboard/analytics` | Yes | Dashboard metrics and alerts |

#### GET `/api/dashboard/analytics`

**Response:** `200 OK`

```json
{
  "totalOrders": 25,
  "scheduleReady": true,
  "ordersByColorFamily": { "WHITE": 5, "LIGHT": 6, "MEDIUM": 4, "DARK": 6, "BLACK": 4 },
  "ordersByOrderType": { "RUSH": 8, "STANDARD": 12, "BULK": 5 },
  "cleaningTimeSaved": 240.0,
  "averageCleaningTimeSavedPerOrder": 9.6,
  "fifoCleaningTime": 520.0,
  "optimizedCleaningTime": 280.0,
  "efficiencyScore": 88.2,
  "deadlineCompliance": 96.0,
  "overdueOrders": [
    { "id": 3, "orderName": "Late Order", "deadline": "2025-02-01T12:00:00", "orderType": "RUSH", "deadlineStatus": "OVERDUE" }
  ],
  "approachingDeadlineOrders": [
    { "id": 7, "orderName": "Urgent", "deadline": "2025-02-08T10:00:00", "orderType": "RUSH", "deadlineStatus": "APPROACHING" }
  ]
}
```

- `approachingDeadlineOrders`: deadline within 24 hours.  
- `overdueOrders`: deadline in the past.

---

### Simulation (`/api/simulation`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/simulation/run` | Yes | Run simulation (e.g. 100 test cases) |
| GET | `/api/simulation/{testCaseId}` | Yes | Get a specific test case result |

#### GET `/api/simulation/run`

**Response:** `200 OK` – array of simulation results:

```json
[
  {
    "testCaseId": 1,
    "ordersCount": 15,
    "fifoCleaningTime": 380.0,
    "optimizedCleaningTime": 195.0,
    "improvementPercent": 48.7,
    "orders": [ /* list of SimulationOrder */ ]
  }
]
```

#### GET `/api/simulation/{testCaseId}`

**Response:** `200 OK` – single `SimulationTestCaseResult`; `404` if not found.

---

## Enums Reference

**ColorFamily:** `WHITE` \| `LIGHT` \| `MEDIUM` \| `DARK` \| `BLACK`  

**OrderType:** `RUSH` \| `STANDARD` \| `BULK`  

**DeadlineStatus (response only):** `OK` \| `APPROACHING` \| `OVERDUE`

---

## Cleaning Time Rules

| Transition | Cleaning time |
|------------|----------------|
| Same color family | 5 min |
| Light → Dark | 15 min |
| Dark → Light | 45 min |
| White → Black | 60 min |
| Other | 20 min |

Optimization orders by color family (WHITE → LIGHT → MEDIUM → DARK → BLACK) and prioritizes RUSH within each family to minimize total cleaning time and improve deadline compliance.

---

## Google OAuth Setup

1. Open [Google Cloud Console – Credentials](https://console.cloud.google.com/apis/credentials).
2. Create an **OAuth 2.0 Client ID** (Web application).
3. Add **Authorized JavaScript origins:**  
   `http://localhost:3000`, `http://localhost:8080` (and `http://localhost:8081` if using Docker).
4. Add **Authorized redirect URIs** if your flow uses them.
5. **Backend:** Set `app.google.client-id=` in `application.properties` to your Client ID.
6. **Frontend:** In `.env` set `VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com`.

---

## License

Internal/educational use as per project context.
