# CareerTrack

A full-stack web application for managing and tracking
job applications, designed with the Japanese job market
in mind.

## Overview

CareerTrack helps job seekers organize applications,
monitor recruitment progress, compare salary ranges,
and track Japanese language requirements through
an interactive dashboard.

## Screenshots

![CareerTrack Dashboard](docs/screenshots/image.png)

## Features

- Create, read, update and delete job applications
- Interactive dashboard with real-time statistics
- Application status distribution charts
- JLPT requirement analytics
- Average minimum salary calculation
- Search and multi-criteria filtering
- CSV export of filtered applications
- Input validation and error handling
- Automated startup script for Windows
- Database migrations
- Automated API tests

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Psycopg

### Database

- PostgreSQL
- Alembic

### DevOps and Testing

- Docker
- Docker Compose
- GitHub Actions
- Pytest
- PowerShell

## Architecture

```mermaid
flowchart TD
    A[React + TypeScript] <-->|REST API / JSON| B[FastAPI]
    B --> C[Pydantic Validation]
    B --> D[SQLAlchemy ORM]
    D <--> E[(PostgreSQL)]
    F[Alembic] --> E
    G[Docker Compose] --> E
    H[GitHub Actions] --> I[Backend Tests]
    H --> J[Frontend Build]
```

## Project Structure

```text
CareerTrack/
├── .github/workflows/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── main.py
│   ├── migrations/
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── types/
│       └── utils/
├── docker-compose.yml
├── .env.example
├── start.ps1
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.14
- Node.js 26
- Docker Desktop
- Git

### 1. Environment configuration

From the project root:

```powershell
Copy-Item .env.example .env
```

Set a local development database password in `.env`.

### 2. Start the database

Start Docker Desktop and run:

```powershell
docker compose up -d
```

### 3. Set up the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m alembic upgrade head
```

### 4. Set up the frontend

```powershell
cd ../frontend
npm ci
```

### 5. Start the application

From the project root:

```powershell
cd ..
.\start.ps1
```

## Local Services

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |
| PostgreSQL | localhost:5433 |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| GET | /applications | List and filter applications |
| POST | /applications | Create application |
| GET | /applications/{id} | Retrieve application |
| PUT | /applications/{id} | Update application |
| DELETE | /applications/{id} | Delete application |

## Testing

From the backend directory, with the virtual environment active:

```powershell
python -m pytest -v
```

The API test suite covers CRUD operations, search,
input validation, and error responses using an
isolated SQLite database.

To verify the frontend:

```powershell
npm run build
```

Run this command from the frontend directory.

## Continuous Integration

GitHub Actions is configured to automate:

- Backend API tests
- PostgreSQL connectivity checks
- Database migration checks
- TypeScript compilation
- Frontend production builds

## Security

- Database credentials managed through environment variables
- Backend input validation using Pydantic
- Restricted CORS configuration
- CSV formula injection mitigation
- Isolated test database

The application is currently intended for local use.
Authentication is not yet implemented.

## Future Improvements

- User authentication
- Kanban board
- Interview reminders
- Multilingual interface
- Cloud deployment

## Author

Diego Taglialegami

Developed as a software engineering portfolio project.