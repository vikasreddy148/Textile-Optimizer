# Textile Production Schedule Optimizer

A full-stack web application that optimizes textile factory production schedules to minimize dyeing machine cleaning time between color transitions.

## Tech Stack

- **Backend**: Java 17, Spring Boot 3, Spring Data JPA, PostgreSQL, Maven
- **Frontend**: React (Vite), TailwindCSS, Axios
- **DevOps**: Docker, Docker Compose

## Quick Start

### Using Docker (Recommended)

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api

### Local Development

**Backend:**
```bash
# Ensure PostgreSQL is running on localhost:5432 with:
# - Database: textile
# - User: postgres
# - Password: postgres

cd backend
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Features

- **Modern landing page** – Hero, features, CTA sections
- **Auth** – Login and Sign up with email/password
- **Google OAuth** – Sign in with Google
- Create, edit, and delete orders with color, color family, quantity, deadline, and order type
- Optimize schedule: WHITE → LIGHT → MEDIUM → DARK → BLACK progression
- Prioritize RUSH orders within each color family
- Minimize cleaning time between color transitions
- View total cleaning time, efficiency score, and time saved
- **Dashboard analytics** – Orders by color family, RUSH/STANDARD/BULK breakdown, average cleaning time savings
- **Deadline alerts** – Overdue and approaching (within 24h) orders highlighted on dashboard, schedule, and orders
- Sample data loads on first run (when database is empty)

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID (Web application)
3. Add authorized JavaScript origins: `http://localhost:3000`, `http://localhost:8080`
4. Add authorized redirect URIs if needed
5. **Backend**: Set `app.google.client-id` in `application.properties`
6. **Frontend**: Create `.env` with `VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login (email/password) |
| POST | /api/auth/signup | Sign up |
| POST | /api/auth/google | Google OAuth |
| GET | /api/auth/me | Current user |
| POST | /api/orders | Create order |
| GET | /api/orders | List all orders |
| PUT | /api/orders/{id} | Update order |
| DELETE | /api/orders/{id} | Delete order |
| POST | /api/schedule/optimize | Run schedule optimization |
| GET | /api/schedule | Get optimized schedule |
| GET | /api/dashboard/analytics | Dashboard analytics (orders by color/type, cleaning time saved) |

## Cleaning Time Rules

- Same family: 5 min
- Light → Dark: 15 min
- Dark → Light: 45 min
- White → Black: 60 min
- Otherwise: 20 min
