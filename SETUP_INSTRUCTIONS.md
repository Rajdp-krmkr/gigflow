# Setup Instructions

This guide helps you run the backend and frontend locally from the repository root.

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB local instance or MongoDB Atlas connection

## 1. Install Dependencies

### Backend Environment

```bash
cd backend
npm install
```

### Frontend Environment

```bash
cd ../frontend
npm install
```

## 2. Configure Environment Variables

Use root `.env.example` as reference.

### Backend Build

Create `backend/.env` with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

### Frontend Build

Create `frontend/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 3. Run the Backend

```bash
cd backend
npm run dev
```

Expected output includes server startup on port `5000`.

Health check:

```bash
curl http://localhost:5000/api/health
```

## 4. Run the Frontend

Open a second terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000` in browser.

## 5. Seed Demo Data (Optional)

```bash
cd backend
npm run seed
```

## 6. Run Tests (Backend)

```bash
cd backend
npm test
```

## 7. Production Build

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run start
```

## Docker (Backend)

```bash
docker build -t gigflow-backend ./backend
docker run --env-file ./backend/.env -p 5000:5000 gigflow-backend
```

## Common Issues

### 401 Unauthorized: token missing

- Login first and ensure frontend stores JWT in local storage.
- Confirm API requests send `Authorization: Bearer <token>`.

### 403 Forbidden while editing lead

- Sales users can edit only leads they own.
- Admin users can manage all leads.

### MongoDB connection errors

- Verify `MONGO_URI` is valid.
- If using Atlas, allow your IP/network in Atlas access settings.

### Frontend cannot reach backend

- Verify `NEXT_PUBLIC_API_URL` points to running backend.
- Confirm backend is running on the expected port.
