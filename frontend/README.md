# Frontend - Smart Leads Dashboard

React/Next.js frontend for the Smart Leads Dashboard backend API.

## Setup

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

Frontend runs at `http://localhost:3000`

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Features

- ✅ Login with JWT authentication
- ✅ View all leads with pagination
- ✅ Filter by status and source
- ✅ Search leads by name/email
- ✅ Edit and delete leads (ownership enforced)
- ✅ Role-based UI (admin vs sales)
- ✅ Automatic token refresh on 401
- ✅ Responsive design

## Build

```bash
npm run build
npm start
```
