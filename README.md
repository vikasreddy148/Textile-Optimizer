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

- Create orders with color, color family, quantity, deadline, and order type
- Optimize schedule: WHITE → LIGHT → MEDIUM → DARK → BLACK progression
- Prioritize RUSH orders within each color family
- Minimize cleaning time between color transitions
- View total cleaning time, efficiency score, and time saved
- Sample data loads on first run (when database is empty)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Create order |
| GET | /api/orders | List all orders |
| DELETE | /api/orders/{id} | Delete order |
| POST | /api/schedule/optimize | Run schedule optimization |
| GET | /api/schedule | Get optimized schedule |

## Cleaning Time Rules

- Same family: 5 min
- Light → Dark: 15 min
- Dark → Light: 45 min
- White → Black: 60 min
- Otherwise: 20 min
