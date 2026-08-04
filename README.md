# Flights & Search API

A REST API for managing cities, airports, airplanes, and flights with search and filtering. Built with **Node.js**, **Express**, **TypeScript**, and **Prisma 7** on **MySQL/MariaDB**, using a layered architecture that separates HTTP handling, business logic, and data access.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Data Model](#data-model)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Response Format](#response-format)
- [Business Rules](#business-rules)
- [Scripts](#scripts)

---

## Features

- **Cities** — Create, read, update, delete, bulk create, and filter by name prefix
- **Airports** — Full CRUD linked to cities (cascade delete when a city is removed)
- **Flights** — Create with validation, list with filters, get by ID, partial update
- **Flight search** — Filter by departure/arrival airport and price range
- **Airplanes** — Seeded reference data; capacity drives `totalSeat` on new flights
- **Request validation** — Middleware checks required fields before flight creation

---

## Tech Stack

| Layer        | Technology                          |
| ------------ | ----------------------------------- |
| Runtime      | Node.js                             |
| Framework    | Express 4                           |
| Language     | TypeScript 5                        |
| ORM          | Prisma 7 (`@prisma/client`)         |
| Database     | MySQL / MariaDB                     |
| DB adapter   | `@prisma/adapter-mariadb`           |
| Dev tooling  | ts-node, nodemon                    |

---

## Architecture

The application follows a **layered (N-tier) architecture**. Each layer has a single responsibility; dependencies flow downward only.

```mermaid
flowchart TB
    Client[HTTP Client] --> Routes[Routes /api/v1]
    Routes --> Middleware[Middlewares]
    Middleware --> Controllers[Controllers]
    Controllers --> Services[Services]
    Services --> Repositories[Repositories]
    Repositories --> Prisma[Prisma Client]
    Prisma --> DB[(MySQL / MariaDB)]

    subgraph "src/"
        Routes
        Middleware
        Controllers
        Services
        Repositories
        Prisma
    end
```

### Layer responsibilities

| Layer          | Role                                                                 |
| -------------- | -------------------------------------------------------------------- |
| **Routes**     | Maps HTTP methods and paths to controller handlers                   |
| **Middleware** | Cross-cutting concerns (e.g. request validation for flights)         |
| **Controllers**| Parses `req`/`res`, calls services, shapes JSON responses            |
| **Services**   | Business rules (time validation, airplane lookup, seat capacity)     |
| **Repository** | Database queries via Prisma; no HTTP or business logic               |
| **Prisma**     | Type-safe ORM; client generated to `src/generated/prisma`          |

### Request flow example (create flight)

```
POST /api/v1/flights
  → flightMiddleware.validateCreateFlight
  → FlightController.create
  → FlightServices.createFlight
      → compareTime(arrival, departure)
      → AirplaneRepository.getAirplane
      → FlightRepository.createFlight
  → JSON response
```

### API versioning

All endpoints are mounted under `/api/v1`:

```
src/index.ts          → app.use("/api", apiRoutes)
src/routes/index.ts   → router.use("/v1", v1ApiRoutes)
src/routes/v1/index.ts → city, airport, flight routes
```

---

## Project Structure

```
FlightsAndSearch-master/
├── prisma/
│   ├── schema.prisma          # Data models & migrations config
│   ├── seed.ts                # Seeds airplane reference data
│   └── migrations/            # SQL migration history
├── src/
│   ├── index.ts               # Express app entry point
│   ├── config/
│   │   └── serverConfig.ts    # PORT from environment
│   ├── routes/
│   │   ├── index.ts           # /api → /v1
│   │   └── v1/index.ts        # Resource routes
│   ├── middlewares/
│   │   ├── index.ts
│   │   └── flight-middleware.ts
│   ├── controllers/           # HTTP handlers
│   │   ├── city-controller.ts
│   │   ├── airport-controller.ts
│   │   └── flight-controller.ts
│   ├── services/              # Business logic
│   │   ├── city-service.ts
│   │   ├── airport-service.ts
│   │   └── flight-services.ts
│   ├── repository/            # Data access
│   │   ├── city-repository.ts
│   │   ├── airport-repository.ts
│   │   ├── flight-repository.ts
│   │   └── airplane-repository.ts
│   ├── lib/
│   │   └── prisma.ts          # PrismaClient + MariaDB adapter
│   ├── utils/
│   │   └── helper.ts          # compareTime utility
│   └── generated/prisma/      # Prisma-generated client (do not edit)
├── prisma.config.ts           # Prisma CLI config (migrations, seed)
├── tsconfig.json
├── package.json
├── .env.example
└── README.md
```

---

## Data Model

```mermaid
erDiagram
    City ||--o{ Airport : "has many"
    Airplane ||..o{ Flight : "airplaneId (logical)"
    Airport ||..o{ Flight : "departureAirportId"
    Airport ||..o{ Flight : "arrivalAirportId"

    City {
        int id PK
        string name UK
        datetime createdAt
        datetime updatedAt
    }

    Airport {
        int id PK
        string name
        string address
        int cityId FK
        datetime createdAt
        datetime updatedAt
    }

    Airplane {
        int id PK
        string modelNumber
        int capacity
        datetime createdAt
        datetime updatedAt
    }

    Flight {
        int id PK
        string flightNumber UK
        int airplaneId
        int departureAirportId
        int arrivalAirportId
        datetime arrivalTime
        datetime departureTime
        int price
        string boardingGate
        int totalSeat
        datetime createdAt
        datetime updatedAt
    }
```

### Models (Prisma)

| Model     | Table       | Notes                                              |
| --------- | ----------- | -------------------------------------------------- |
| `City`    | `Cities`    | Unique `name`; deleting a city cascades to airports |
| `Airport` | `Airports`  | Belongs to `City` via `cityId`                     |
| `Airplane`| `airplanes` | Default capacity `200`; populated via seed         |
| `Flight`  | `Flights`   | Unique `flightNumber`; stores airport/airplane IDs |

> **Note:** `Flight` stores `airplaneId`, `departureAirportId`, and `arrivalAirportId` as integers. Prisma relations to `Airplane` and `Airport` are not defined on the `Flight` model; integrity is enforced at the application layer when creating flights.

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended)
- **MySQL** or **MariaDB** running locally or remotely
- **npm**

### 1. Clone and install

```bash
git clone <repository-url>
cd FlightsAndSearch-master
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials and port (see [Environment Variables](#environment-variables)).

### 3. Create the database

Create an empty database matching your `DATABASE_URL`, for example:

```sql
CREATE DATABASE flights_and_search;
```

### 4. Run migrations and generate Prisma client

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 5. Seed airplanes (optional)

```bash
npm run prisma:seed
```

This inserts sample airplanes (Boeing 777, Embraer E-Jet, Boeing 747, Airbus A330).

### 6. Start the server

```bash
npm run dev
# or
npm start
```

The server listens on `PORT` (default **3000**). You should see:

```
Server started at 3000
```

### Production build

```bash
npm run build
node dist/index.js
```

Ensure `DATABASE_URL` is set in the environment and Prisma client is generated before building.

---

## Environment Variables

| Variable       | Required | Description                                      | Example                                              |
| -------------- | -------- | ------------------------------------------------ | ---------------------------------------------------- |
| `PORT`         | No       | HTTP port (default `3000`)                       | `3000`                                               |
| `DATABASE_URL` | Yes      | MySQL/MariaDB connection string for Prisma       | `mysql://root:password@localhost:3306/flights_and_search` |

Copy `.env.example` to `.env` and adjust values. Never commit `.env` to version control.

---

## API Reference

**Base URL:** `http://localhost:3000/api/v1`

All bodies are JSON (`Content-Type: application/json`).

### Cities

| Method   | Endpoint           | Description                          |
| -------- | ------------------ | ------------------------------------ |
| `POST`   | `/city/`           | Create a city                        |
| `GET`    | `/city/`           | List cities (`?name=` prefix filter) |
| `GET`    | `/city/:id`        | Get city by ID                       |
| `PATCH`  | `/city/:id`        | Update city name                     |
| `DELETE` | `/city/:id`        | Delete city (cascades airports)      |
| `POST`   | `/city/bulk`       | Bulk create cities                   |

**Create city**

```http
POST /api/v1/city/
Content-Type: application/json

{ "name": "Mumbai" }
```

**Bulk create**

```http
POST /api/v1/city/bulk
Content-Type: application/json

[
  { "name": "Delhi" },
  { "name": "Bangalore" }
]
```

**Filter by name prefix**

```http
GET /api/v1/city/?name=Mum
```

---

### Airports

| Method   | Endpoint        | Description                            |
| -------- | --------------- | -------------------------------------- |
| `POST`   | `/airport/`     | Create airport                         |
| `GET`    | `/airport/`     | List airports (`?name=` prefix filter) |
| `GET`    | `/airport/:id`  | Get airport by ID                      |
| `PATCH`  | `/airport/:id`  | Update airport                         |
| `DELETE` | `/airport/:id`  | Delete airport                         |

**Create airport**

```http
POST /api/v1/airport/
Content-Type: application/json

{
  "name": "Chhatrapati Shivaji Maharaj International Airport",
  "address": "Mumbai, Maharashtra",
  "cityId": 1
}
```

---

### Flights

| Method  | Endpoint       | Description                                      |
| ------- | -------------- | ------------------------------------------------ |
| `POST`  | `/flights`     | Create flight (validated by middleware)          |
| `GET`   | `/flights`     | List flights with optional query filters         |
| `GET`   | `/flights/:id` | Get flight by ID                                 |
| `PATCH` | `/flights/:id` | Update flight fields                             |

**Create flight** — required body fields:

| Field                | Type     | Description                    |
| -------------------- | -------- | ------------------------------ |
| `flightNumber`       | string   | Unique flight identifier       |
| `airplaneId`         | number   | Must exist in `airplanes`      |
| `departureAirportId` | number   | Departure airport ID           |
| `arrivalAirportId`   | number   | Arrival airport ID             |
| `departureTime`      | ISO date | Departure datetime             |
| `arrivalTime`        | ISO date | Arrival datetime               |
| `price`              | number   | Ticket price                   |
| `boardingGate`       | string   | Gate assignment                |

```http
POST /api/v1/flights
Content-Type: application/json

{
  "flightNumber": "AI-101",
  "airplaneId": 1,
  "departureAirportId": 1,
  "arrivalAirportId": 2,
  "departureTime": "2026-06-01T08:00:00.000Z",
  "arrivalTime": "2026-06-01T11:30:00.000Z",
  "price": 5500,
  "boardingGate": "A12"
}
```

`totalSeat` is set automatically from the airplane's `capacity`.

**Search / filter flights**

| Query param            | Type   | Description              |
| ---------------------- | ------ | ------------------------ |
| `departureAirportId`   | number | Filter by departure      |
| `arrivalAirportId`     | number | Filter by arrival        |
| `minPrice`             | number | Minimum price (inclusive)|
| `maxPrice`             | number | Maximum price (inclusive)|

```http
GET /api/v1/flights?departureAirportId=1&arrivalAirportId=2&minPrice=3000&maxPrice=8000
```

---

### Airplanes

There are **no public HTTP routes** for airplanes. They are managed via `prisma/seed.ts` and read internally when creating flights. Use the seed script or insert rows directly in the database.

---

## Response Format

Successful and error responses share a common envelope:

```json
{
  "data": {},
  "success": true,
  "message": "Human-readable message",
  "err": {}
}
```

| Field     | Description                                |
| --------- | ------------------------------------------ |
| `data`    | Payload (entity or array)                  |
| `success` | Whether the operation succeeded            |
| `message` | Short description                          |
| `err`     | Error details (often `{}` on success)      |

Validation failures (e.g. missing flight fields) return **400**:

```json
{
  "data": {},
  "message": "Invalid Request",
  "success": false,
  "err": "Missing mandatory properties to create a flight"
}
```

---

## Business Rules

1. **Arrival after departure** — On create, `arrivalTime` must be strictly after `departureTime` (`compareTime` in `src/utils/helper.ts`).
2. **Airplane must exist** — `airplaneId` is resolved before insert; unknown IDs fail in the service layer.
3. **Seat capacity** — `totalSeat` on a new flight is copied from the airplane's `capacity`.
4. **City uniqueness** — City `name` is unique at the database level.
5. **Flight number uniqueness** — `flightNumber` is unique at the database level.
6. **Cascade delete** — Deleting a city removes its airports (`onDelete: Cascade`).
7. **Name filters** — City and airport list endpoints support `?name=` with **starts-with** matching (case-sensitive per DB collation).

---

## Scripts

| Command                 | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start dev server with nodemon + ts-node  |
| `npm start`             | Same as `dev`                            |
| `npm run build`         | Compile TypeScript to `dist/`            |
| `npm run prisma:generate` | Generate Prisma client                 |
| `npm run prisma:migrate`  | Apply migrations (`prisma migrate dev`) |
| `npm run prisma:seed`     | Seed airplane data                     |

---

## License

ISC
