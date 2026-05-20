# ClaudePlans.md — projectFrontend

## Purpose

This is the client frontend — a real consumer of the backend API. Its primary role in this project
is to demonstrate and verify live CORS behavior. When the backend's CORS rules permit this origin,
API requests succeed. When the rules block it or the record is toggled off in the dashboard, the
browser enforces the block and requests fail.

This frontend runs on port **5174** and communicates with the backend at `http://localhost:5000/api`.

---

## Current State

- React 19 + Vite + TypeScript + Tailwind CSS scaffolding exists
- Single placeholder `src/App.tsx` showing "This is the dashboard"
- No API calls, no meaningful UI
- `node_modules` already installed

---

## Dependencies to Install

```bash
npm install axios
```

- `axios` — HTTP client for backend API calls

---

## Files to Create

### API Layer

**`src/api/client.ts`**

Create a single axios instance with `baseURL: 'http://localhost:5000/api'`. Import this instance
wherever API calls are needed — do not use raw fetch directly in components.

---

## Files to Edit

### `src/App.tsx`

Replace the placeholder content entirely. This component is the entire application for now.

**Page layout and behavior:**

**Section 1 — Connection Status Banner**

On mount, send a `GET /api/health` request using the axios client.

- While the request is in-flight: show a neutral grey banner "Checking connection to backend..."
- If the request resolves successfully: show a **green** banner —
  "Connected — this origin (http://localhost:5174) is allowed by the backend CORS rules"
- If the request fails (network error or CORS block): show a **red** banner —
  "Blocked — this origin is not permitted. Go to the dashboard to enable access."

Add a "Re-check" button next to the banner that re-runs the health check on demand.

**Section 2 — Manual Data Fetch**

- A heading: "Fetch CORS Origins from Backend"
- A "Fetch Data" button that triggers a `GET /api/cors-origins` request
- Below the button, a results panel that shows one of:
  - A loading state while the request is in-flight
  - The returned JSON rendered as a readable list of origin records (show each record's `origin`,
    `is_allowed`, `environment`, and `allowed_methods`)
  - An error message in red if the request was blocked or failed, including the error type so the
    user can distinguish a CORS error from a network/server error

**Section 3 — Explanation Panel**

A static informational box at the bottom explaining what the user is seeing:

> "This page makes real HTTP requests from http://localhost:5174 to the backend at
> http://localhost:5000. Whether those requests succeed is controlled entirely by the CORS rules
> stored in the database. To change access, open the Dashboard and toggle the rule for this origin."

---

### `vite.config.ts`

Add a `server.port` setting to lock this app to port `5174`:

```ts
server: { port: 5174 }
```

This must be a different port from the Dashboard (5173) so both can run simultaneously and each has
its own distinct CORS rule in the database.

---

## Final File Structure

```
src/
├── App.tsx          ← edit: replace placeholder with CORS demo UI
├── main.tsx         ← no change needed
├── index.css        ← no change
└── api/
    └── client.ts    ← create
vite.config.ts       ← edit: set port 5174
```

---

## Backend API Endpoints

**Base URL (Production):**
```
https://cors-dashboard-backend.onrender.com/api
```

**Base URL (Local Development):**
```
http://localhost:5000/api
```

---

### Health Check

| Use Case | Method | Endpoint | Response |
|---|---|---|---|
| Check if server is reachable and origin is allowed | `GET` | `/health` | `{ status: 'ok', timestamp: '...' }` |

---

### Student Data Endpoints

These are the main endpoints this frontend uses to read and manage student records.

| Use Case | Method | Endpoint | Body |
|---|---|---|---|
| Read all students | `GET` | `/students` | — |
| Read one student by ID | `GET` | `/students/:id` | — |
| Add a new student | `POST` | `/students` | See body below |
| Update a student's name, matric, or scores | `PUT` | `/students/:id` | See body below |
| Delete a student | `DELETE` | `/students/:id` | — |

**POST / PUT Body:**
```json
{
  "name": "John Doe",
  "matric_number": "CSC/2021/001",
  "courses": [
    { "course_name": "Mathematics", "score": 85 },
    { "course_name": "Physics", "score": 72 }
  ]
}
```

**Response shape (single student):**
```json
{
  "_id": "64abc...",
  "name": "John Doe",
  "matric_number": "CSC/2021/001",
  "courses": [
    { "course_name": "Mathematics", "score": 85 },
    { "course_name": "Physics", "score": 72 }
  ],
  "createdAt": "2026-05-11T...",
  "updatedAt": "2026-05-11T..."
}
```

---

### Origin Check (CORS Demo)

| Use Case | Method | Endpoint |
|---|---|---|
| Verify this frontend is allowed by the backend | `GET` | `/health` |

If this request succeeds → origin is allowed. If it fails with a network/CORS error → origin is blocked.

---

## How This Connects to the System

- Runs at `http://localhost:5174`
- The backend seed script (`server/src/seed.js`) inserts `http://localhost:5174` as an allowed
  development origin automatically
- To test the CORS block/allow cycle:
  1. Open this app — confirm the green "Connected" banner
  2. Open the Dashboard at `http://localhost:5173`
  3. Find the `http://localhost:5174` row and toggle it to Blocked
  4. Return here and click "Re-check" — the banner should turn red
  5. Toggle it back to Active in the Dashboard — click "Re-check" again — banner turns green

## What This App Is NOT

- It is not a full product UI (no forms, no navigation, no auth)
- It is not a replica of the Dashboard
- Its only job is to prove the CORS system works from a real browser origin that is separate from
  the dashboard origin
