# Arif

Scaffolded by LTS-OS on 2026-04-02.

## Stack
- **Frontend**: nextjs on port 10003 — http://localhost:10003
- **Backend**: express on port 10004 — http://localhost:10004
- **Database**: postgresql on port 10005

## Commands

```bash
docker compose up -d       # Start all services
docker compose down        # Stop all services
docker compose logs -f     # Follow all logs
docker compose restart     # Restart all services
docker compose ps          # Check container status
```

## Database

- **Connection**: `postgresql://app_user:dc978612910a52eafaaf2a544c5a502f@localhost:10005/arif`
- The `.mcp.json` in this directory configures Claude to access the database directly.

## Development

- **Frontend**: http://localhost:10003 (hot-reload enabled via volume mount)
- **Backend**: http://localhost:10004 (hot-reload via nodemon/tsx)
- All services share a Docker network for internal communication.

## Project Structure

```
arif/
  frontend/          — nextjs application
  backend/           — express API server
  docker-compose.yml — Container orchestration
  .env               — Environment variables
  CLAUDE.md          — This file
  .mcp.json          — Claude MCP config for database access
```

## Ports

These ports are managed by LTS-OS. Do not change them manually.
- Frontend: 10003
- Backend: 10004
- Database: 10005
