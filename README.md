# CloudOps Platform

A starter Task Management application for DevOps / DevSecOps practice.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Local orchestration: Docker Compose

## Run locally
1. Install Docker Desktop and make sure it is running.
2. From the project root:
   ```powershell
   docker compose up --build -d
   ```
3. Open:
   - Frontend: http://localhost:5173
   - Backend health: http://localhost:5000/health

## Stop
```powershell
docker compose down
```

## Reset database (deletes local database data)
```powershell
docker compose down -v
docker compose up --build -d
```

This is a learning starter, not a production-hardened application. Authentication and production security hardening can be added later if needed.
