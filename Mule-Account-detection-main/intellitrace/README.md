# IntelliTrace Frontend

## Cross-Channel Mule Account Detection Graph

IntelliTrace is the Next.js frontend for a local, microservice-style fraud intelligence platform that detects mule-account behavior across channels (ATM, UPI, WEB, APP).

The UI connects to a Node.js backend and an optional Python ML scoring service to visualize:

- live alerts and investigations,
- account and cluster risk signals,
- graph intelligence and suspicious entity relationships,
- analytics and channel-level fraud trends.

---

## System Context

This folder (`intellitrace/`) is one part of the full project:

- **Frontend**: Next.js 16 + React 19 (`intellitrace/`)
- **Backend**: Express-based in-memory services (repository root)
- **ML Scoring Service**: FastAPI (`model/main.py`)

> Data is stored in memory for local/demo use. Restarting services resets state.

---

## Features

- Executive dashboard for suspicious activity and operational health.
- Alerts and investigations workspace backed by backend alerts API.
- Graph intelligence view for account-device-IP relationships.
- Analytics pages for risk distribution and channel trends.
- WebSocket-ready architecture for real-time alert streaming.

---

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Language**: TypeScript + React 19.2.3
- **Charts**: Recharts
- **Styling**: Tailwind CSS v4 + custom styles

---

## Project Structure

```text
intellitrace/
├─ src/
│  ├─ app/
│  │  ├─ page.tsx              # Executive overview dashboard
│  │  ├─ alerts/page.tsx       # Alerts & investigations UI
│  │  ├─ graph/page.tsx        # Graph intelligence view
│  │  ├─ analytics/page.tsx    # Analytics & model performance
│  │  ├─ cases/page.tsx
│  │  └─ globals.css
│  └─ components/
│     ├─ Sidebar.tsx
│     └─ Topbar.tsx
├─ public/
├─ package.json
└─ README.md
```

---

## Prerequisites

- Node.js 18+
- npm 9+
- (Optional for ML mode) Python 3.10+

---

## Run Locally (Full Stack)

### 1) Start backend services (root folder)

```bash
cd "E:/Projects/Third Year/Mule Account detection"
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

### 2) Start ML scoring service (optional but recommended)

```bash
cd "E:/Projects/Third Year/Mule Account detection/model"
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

ML service runs on `http://localhost:8000`.
If unavailable, backend falls back to heuristic scoring.

### 3) Start IntelliTrace frontend

```bash
cd "E:/Projects/Third Year/Mule Account detection/intellitrace"
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

---

## API Dependencies Used by Frontend

Current frontend integrations:

- `GET http://localhost:4000/alerts` (used by Alerts page)

Available backend endpoints for further wiring:

- `GET /health`
- `POST /auth/login`
- `POST /transactions`
- `GET /accounts/:id`
- `GET /clusters`
- `GET /analytics`
- `GET /alerts`
- `WS /ws/alerts`

---

## Scripts

From `intellitrace/`:

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run start` – run production server
- `npm run lint` – run ESLint

---

## End-to-End Smoke Test

From repository root, with backend running:

```bash
node test-flow.js
```

The script validates health, transaction posting, alert generation, account/cluster analytics, and WebSocket alert streaming.

---

## Known Scope (Current Demo)

- Several UI views still contain curated/static demo widgets.
- Persistence is not enabled (no database in this demo mode).
- Authentication is simplified for local development.

---

## Next Improvements

- Wire all dashboards to live backend analytics endpoints.
- Add live WebSocket subscriptions inside the frontend for push alerts.
- Add role-based auth and investigation workflow actions.
- Add persistent graph + case storage (e.g., Neo4j/PostgreSQL).

---

## License & Usage

This project is intended for academic/local demonstration of cross-channel mule account detection workflows and architecture patterns.
