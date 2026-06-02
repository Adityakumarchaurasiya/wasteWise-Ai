# wasteWise

Basic full-stack setup (React + Vite frontend, Express backend).

## Prerequisites
- Node.js (includes npm)

## Run backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`.

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Test connection
Open the frontend in your browser and click **Check backend**.
It calls `GET /api/health` from the backend.

