# GigFlow - Smart Leads Dashboard

A full-stack lead management application with authentication, role-based access, filtering, pagination, and CSV export.

## Project Structure

- `backend/` - Express + TypeScript + MongoDB API
- `frontend/` - Next.js frontend
- `API_DOCUMENTATION.md` - endpoint reference
- `SETUP_INSTRUCTIONS.md` - detailed local setup
- `.env.example` - environment variables template

## Tech Stack

- Backend: Node.js, Express, TypeScript, Mongoose, JWT, bcryptjs
- Frontend: Next.js 14, React 18, Axios
- Testing: Jest, Supertest, mongodb-memory-server
- Containerization: Docker (backend Dockerfile included)

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url>
cd gigflow

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure environment files

Use `.env.example` from the repository root as reference:

- Create `backend/.env`
- Create `frontend/.env.local`

### 3. Run backend

```bash
cd backend
npm run dev
```

Backend API runs on `http://localhost:5000`.

### 4. Run frontend

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:3000`.

## Available Scripts

### Backend

- `npm run dev` - run API with hot reload
- `npm run build` - compile TypeScript
- `npm run start` - run production build
- `npm run test` - run unit/integration tests
- `npm run seed` - seed demo users and leads

### Frontend

- `npm run dev` - run Next.js in dev mode
- `npm run build` - build production assets
- `npm run start` - start production server

## Authentication and Roles

- Roles: `admin`, `sales`
- JWT Bearer token required on protected routes
- `admin` has full lead access
- `sales` can access and edit only their own leads

## API Overview

Base URL: `http://localhost:5000`

- Health: `GET /api/health`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`
- Leads: CRUD, filtering, pagination, CSV export

See `API_DOCUMENTATION.md` for complete request/response examples.

## Setup Guide

For complete setup, troubleshooting, and run commands, read `SETUP_INSTRUCTIONS.md`.
