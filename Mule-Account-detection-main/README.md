# Cross-Channel Mule Account Detection Graph (Local Demo)

This repository contains a local, database-free demo of a cross-channel **mule account detection** platform:

- `intellitrace/` – Next.js 16 frontend (IntelliTrace UI).
- Root Node backend – microservice-style Express app with in-memory storage.
- `model/` – Python FastAPI "ML" service for risk scoring.

Everything runs locally and stores data **in memory only** (no PostgreSQL / Neo4j), but the APIs and architecture mirror a real microservice graph setup.

---

## Architecture Overview

- **auth-service/**
  - `POST /auth/login` – simple in-memory auth returning a fake token for the UI.

- **transaction-service/**
  - `POST /transactions`
  - Validates payload, adds transaction to in-memory store, computes velocity/patterns, calls risk engine, updates graph, and may create an alert.

- **graph-service/**
  - Maintains an in-memory graph of:
    - Nodes: Account, Device, IP, Channel (ATM/UPI/WEB/APP).
    - Relationships: `SENDS_TO`, `SAME_DEVICE`, `ROUTED_THROUGH`, `WITHDREW_AT`.
  - APIs:
    - `GET /accounts/:id`
    - `GET /clusters`
    - `GET /analytics`

- **risk-engine/**
  - `scoreTransaction(txWithContext)`:
    - Tries to call Python ML service: `POST http://localhost:8000/ml/score`.
    - Falls back to a heuristic scoring function if ML is unavailable.

- **alerts-service/**
  - In-memory alerts list.
  - `GET /alerts`
  - Broadcasts high-risk alerts via WebSocket:
    - `ws://localhost:4000/ws/alerts`

- **model/**
  - `main.py` – FastAPI app exposing:
    - `GET /health`
    - `POST /ml/score` – heuristic risk scorer returning:
      - `riskScore`, `muleProbability`, `clusterId`, `confidence`.

---

## Running the System Locally

### 1. Backend (Node microservices)

From the repository root:

```bash
cd "E:/Projects/Third Year/Mule Account detection"
npm install
npm run dev
```

This starts the backend on `http://localhost:4000` with:

- `POST /transactions`
- `GET /accounts/:id`
- `GET /alerts`
- `GET /clusters`
- `GET /analytics`
- `POST /auth/login`
- WebSocket: `ws://localhost:4000/ws/alerts`

### 2. ML Risk Service (Python FastAPI)

In a separate terminal:

```bash
cd "E:/Projects/Third Year/Mule Account detection/model"
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The Node backend will automatically use this service when available; otherwise it falls back to heuristic scoring.

### 3. Frontend (IntelliTrace UI)

```bash
cd "E:/Projects/Third Year/Mule Account detection/intellitrace"
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

- The **Alerts** page (`/alerts`) calls `GET http://localhost:4000/alerts` and renders real high-risk alerts.
- Other pages currently use static demo data but can be wired to:
  - `GET /analytics`
  - `GET /accounts/:id`
  - `GET /clusters`
  - WebSocket alerts.

---

## Quick End-to-End Test

With the backend running on port `4000`, from the repo root:

```bash
node test-flow.js
```

What it verifies:

- `GET /health` – backend is reachable.
- WebSocket connection to `ws://localhost:4000/ws/alerts`.
- `POST /transactions`:
  - One low-risk transaction (no alert).
  - One high-risk transaction (should trigger an alert).
- `GET /alerts` – returns the created high-risk alert.
- `GET /accounts/:id`, `GET /analytics`, `GET /clusters` – graph and analytics are updated.

---

## Notes

- All storage is **in-memory**; restarting the backend or ML service clears data.
- The ML service currently runs a heuristic model; you can replace the scoring logic in `model/main.py` with a real trained model without changing the Node APIs.
- The structure is designed so you can later swap in real databases (PostgreSQL, Neo4j) behind the same HTTP contracts if needed.

