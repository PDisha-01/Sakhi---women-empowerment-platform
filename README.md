# Sakhi — Women Empowerment Full-Stack Platform

> **Empower. Connect. Protect.**

**Sakhi** is a full-stack web application that unifies **personal safety & emergency SOS**, **trusted contact management**, **career & freelancing discovery**, **1-on-1 mentorship scheduling**, and **entrepreneurship resources** in one secure platform.

🌐 **Live Frontend:** https://sakhi-women-empowerment.vercel.app  
📚 **API Docs:** `/api/docs` · **OpenAPI 3.0 Spec:** `/api/openapi.json`

---

## Key Features

### 1. Personal Safety Center (End-to-End)
- **Live Emergency SOS**: Captures browser GPS coordinates (with graceful fallback), persists the event in PostgreSQL, and generates instant **Call, SMS, and WhatsApp alert links** for every saved emergency contact.
- **Safe Check-in**: One-tap check-in event logged to your safety timeline.
- **Alert Lifecycle**: Active SOS banner across the app with **Resolve ("I'm Safe")** and **Cancel** actions.
- **Emergency Services & GPS Sharing**: Quick-dial **112 / 100 / 108** plus Web Share API / Clipboard fallback for Google Maps links.
- **Trusted Contacts CRUD**: Atomic Prisma transactions ensure only one contact is marked `isPrimary` at a time.

### 2. Career & Freelancing Marketplace
- **Server-side Search & Multi-Facet Filtering**: Filter jobs and freelance gigs by keyword, category, location, and job/work type with live facet options.
- **Pagination**: Standardized `{ meta: { total, page, limit, totalPages, hasNext, hasPrev } }` responses.
- **Public Browsing + RBAC Writes**: Anyone can browse listings; `POST`/`DELETE` endpoints require `ADMIN` role.

### 3. Complete Mentorship System
- **Mentor Directory**: Search and filter mentors by industry, skills, and availability.
- **Mentorship Requests**: Send personalized requests (prevents duplicate active requests with `409 Conflict`).
- **Session Scheduling**: Schedule 1-on-1 sessions (date/time, duration, meeting URL) and track status (`SCHEDULED` → `COMPLETED` / `CANCELLED`).

### 4. Live Personalized Dashboard
- Powered by `GET /api/dashboard/summary`:
  - Time-aware greeting
  - Live database counts (contacts, active SOS alerts, jobs, freelance gigs, mentors, requests)
  - Real **Profile & Safety Readiness Checklist**
  - Upcoming mentorship sessions widget
  - Chronological activity feed aggregated from real database events

### 5. Security & Production Engineering
- **Single Prisma Client Singleton** (serverless-safe PostgreSQL connection reuse via `@prisma/adapter-pg`).
- **Zod Request Validation** middleware on every write endpoint (`400` with structured field errors).
- **JWT Authentication + Password Hashing** (`bcrypt` with 12 salt rounds) + **Change Password** flow.
- **Role-Based Access Control (`requireRole`)** guarding admin-only mutations.
- **Zero-Dependency Security Headers & Rate Limiting** (`X-Content-Type-Options`, `X-Frame-Options`, `HSTS`, `Referrer-Policy`, `Permissions-Policy`, sliding-window API & auth limiters).
- **Centralized Error Handling** (maps Prisma `P2002`, `P2025`, `P2003`, invalid JSON, CORS rejections, and operational `AppError` without leaking stack traces).
- **Request Tracing**: Unique `X-Request-Id` header and latency logging on every request.
- **Automated Integration & Unit Tests** using Node's built-in `node:test` runner.

---

## Architecture

```mermaid
flowchart LR
    U[Browser / Mobile] --> C[React 19 + Vite Client]
    C -->|Centralized API Client + JWT| A[Express 5 REST API]
    A --> M[Security Headers, Rate Limiter, Zod, Auth/RBAC]
    M --> S[Services Layer]
    S --> P[Prisma Singleton + Adapter-PG]
    P --> DB[(PostgreSQL)]
```

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, CSS3 (Responsive Pink/Plum Design System), Web Geolocation / Share / Clipboard APIs |
| **Backend** | Node.js, Express 5, Zod 4, JWT, bcrypt |
| **Database** | PostgreSQL, Prisma ORM 6 (`@prisma/adapter-pg`) |
| **Testing** | Node.js built-in `node:test` & `node:assert` |
| **Deployment** | Vercel (Client + Serverless Express API via `api/index.js`) |

---

## Project Structure

```text
sakhi/
├── client/
│   ├── src/
│   │   ├── api/client.js                  # Single env-driven API client + 401 handler
│   │   ├── components/
│   │   │   ├── CareerDashboard.jsx        # Jobs, freelancing, skills, mentorship & sessions
│   │   │   ├── Contacts.jsx               # Trusted contacts CRUD + confirm modal
│   │   │   ├── ConfirmModal.jsx           # Accessible confirmation dialog
│   │   │   ├── EntrepreneurshipDashboard.jsx
│   │   │   ├── FinalDashboard.jsx         # Live backend-powered dashboard
│   │   │   ├── Footer.jsx
│   │   │   ├── SafetyCenter.jsx           # Live SOS, check-in, dispatch links & timeline
│   │   │   └── Toast.jsx                  # Non-blocking toast notifications
│   │   └── App.jsx                        # Auth shell, hash routing, profile & password modal
│   └── .env.example
└── server/
    ├── api/index.js                       # Vercel serverless entry
    ├── prisma/
    │   ├── schema.prisma                  # PostgreSQL schema (8 models)
    │   └── seed.js                        # Idempotent unified seed script
    ├── src/
    │   ├── config/env.js                  # Env & CORS configuration
    │   ├── controllers/                   # Thin HTTP controllers using asyncHandler
    │   ├── docs/openapi.js                # OpenAPI 3.0 spec + HTML docs viewer
    │   ├── lib/                           # Prisma singleton, AppError, pagination helpers
    │   ├── middleware/                    # Auth/RBAC, security, rate limit, validation, errors
    │   ├── routes/                        # Express route modules
    │   ├── services/                      # Business logic & database queries
    │   └── validators/schemas.js          # Centralized Zod schemas
    ├── tests/api.test.js                  # API & validation tests
    ├── server.js                          # Express app + graceful shutdown
    └── .env.example
```

---

## API Overview

Full interactive reference is served at **`GET /api/docs`** (raw JSON at **`GET /api/openapi.json`**).

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API status + live PostgreSQL connectivity & latency |
| `POST` | `/api/auth/register` | Public | Register account (returns user + JWT) |
| `POST` | `/api/auth/login` | Public | Sign in and receive JWT |
| `GET` | `/api/auth/me` | JWT | Get authenticated user |
| `PATCH` | `/api/auth/password` | JWT | Change password |
| `GET/PATCH` | `/api/users/me` | JWT | Read / update user profile |
| `GET` | `/api/dashboard/summary` | JWT | Live metrics, readiness checklist, sessions & activity feed |
| `GET/POST` | `/api/contacts` | JWT | List / create emergency contacts |
| `PUT/DELETE` | `/api/contacts/:id` | JWT | Update / delete emergency contact |
| `POST` | `/api/safety/sos` | JWT | Trigger `SOS` or `CHECK_IN` + generate alert links |
| `GET` | `/api/safety/events` | JWT | Fetch safety history |
| `PATCH` | `/api/safety/events/:id` | JWT | Update status (`ACTIVE` / `RESOLVED` / `CANCELLED`) |
| `GET` | `/api/jobs` | Public | Search, filter & paginate jobs |
| `POST/DELETE` | `/api/jobs` / `/:id` | ADMIN | Create / delete job listing |
| `GET` | `/api/freelancing` | Public | Search, filter & paginate freelance gigs |
| `POST/DELETE` | `/api/freelancing` / `/:id` | ADMIN | Create / delete freelance gig |
| `GET` | `/api/mentors` | Public | Search & filter mentors |
| `POST` | `/api/mentors/:id/request` | JWT | Send mentorship request |
| `GET` | `/api/mentors/requests/me` | JWT | List my requests & scheduled sessions |
| `PATCH` | `/api/mentors/requests/:requestId` | JWT | Update request status |
| `POST` | `/api/mentors/requests/:requestId/sessions` | JWT | Schedule mentorship session |
| `PATCH` | `/api/mentors/sessions/:sessionId` | JWT | Update session status |

---

## Local Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # Fill in DATABASE_URL and JWT_SECRET
npx prisma generate
npx prisma db push        # Sync schema with PostgreSQL
npm run seed              # Idempotent sample data (jobs, freelance, mentors)
npm run dev               # Runs on http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env      # Optional: defaults to http://localhost:5000 in dev
npm run dev               # Runs on http://localhost:5173
```

### 3. Run Tests & Production Build

```bash
# Backend unit & API integration tests
cd server
npm test

# Frontend lint & production build
cd ../client
npm run build
```

---

## Environment Variables

**Server (`server/.env`)**
- `DATABASE_URL` — PostgreSQL connection string
- `JWT_SECRET` — Secret key for signing JWT tokens (32+ chars recommended)
- `JWT_EXPIRES_IN` — Optional token expiry (default `7d`)
- `CORS_ORIGINS` — Comma-separated allowed frontend origins
- `PORT` — Server port (default `5000`)

**Client (`client/.env`)**
- `VITE_API_URL` — Base URL of the Sakhi backend API (no trailing slash)

---

## Future Roadmap
- Automated SMS/Email alert dispatch via Twilio or Resend webhooks
- Saved job bookmarks & application status pipeline (`SAVED` → `APPLIED` → `INTERVIEWING`)
- Mentor self-service dashboard to accept/decline requests directly
- PWA installability & offline emergency card caching
