# Smart Leads Dashboard - Full Stack Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (cloud)
- Or Docker + local MongoDB

---

## Backend Setup

### 1. Configure MongoDB Atlas Connection

In `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/smart-leads-dashboard
JWT_SECRET=your_super_secret_jwt_key_here
```

Replace with your MongoDB Atlas connection string.

### 2. Install & Run Backend

```bash
cd backend
npm install
npm start  # Runs on http://localhost:5000
```

### 3. Seed Test Data

```bash
npm run seed  # Creates admin + sales test users and leads
```

**Test Credentials:**
- Admin: `admin@gigflow.com` / `admin123`
- Sales 1: `john@gigflow.com` / `sales123`
- Sales 2: `jane@gigflow.com` / `sales123`

---

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Run Frontend

```bash
npm run dev  # Runs on http://localhost:3000
```

---

## API Testing with Postman

### Import Collection

1. Open Postman
2. Click **Import** → choose `backend/Postman_Collection.json`
3. Set environment variables:
   - `BASE_URL`: `http://localhost:5000`
   - `JWT_TOKEN`: (auto-populated after login)
   - `LEAD_ID`: (copy from any lead response)

### Quick Test Flow

1. **Login** → Get JWT token (auto-saved)
2. **Create Lead** → POST /api/leads
3. **Get All Leads** → GET /api/leads
4. **Update Lead** → PATCH /api/leads/{id}
5. **Delete Lead** → DELETE /api/leads/{id}

---

## 🔐 Security Features

✅ **Ownership Enforcement**: Sales users can only edit/delete their own leads
✅ **Role-Based Access**: Admin can manage all leads, sales only their own
✅ **JWT Authentication**: Secure token-based auth
✅ **Password Hashing**: bcryptjs with 10 salt rounds
✅ **Error Handling**: Centralized, user-friendly error responses

---

## 📊 Architecture Overview

```
gigflow/
├── backend/
│   ├── src/
│   │   ├── models/        (User, Lead schemas)
│   │   ├── controllers/   (authController, leadController)
│   │   ├── middleware/    (auth, role, error handling)
│   │   ├── routes/        (auth, leads endpoints)
│   │   ├── types/         (TypeScript interfaces)
│   │   └── utils/         (JWT, async handler, errors)
│   ├── scripts/
│   │   └── seed.ts        (Test data population)
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── app/
│   │   ├── layout.tsx     (Root layout with AuthProvider)
│   │   ├── login/         (Login page)
│   │   ├── dashboard/     (Main dashboard with leads table)
│   │   └── globals.css    (Styling)
│   ├── lib/
│   │   ├── apiClient.ts   (Axios instance + interceptors)
│   │   ├── api.ts         (API service methods)
│   │   └── useAuth.tsx    (Auth context & hook)
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── README.md
```

---

## 🧪 Testing Scenarios

### Scenario 1: Sales User Creates & Manages Own Leads
1. Login as `john@gigflow.com`
2. Create a lead via POST /api/leads
3. Edit/delete that lead ✅ (allowed)
4. Try to edit another user's lead ❌ (403 Forbidden)

### Scenario 2: Admin Full Access
1. Login as `admin@gigflow.com`
2. Can view, edit, delete **any** lead ✅

### Scenario 3: Pagination & Filtering
1. GET /api/leads?page=1 → 10 leads per page
2. GET /api/leads?status=new → Only new leads
3. GET /api/leads?source=website → Only website source
4. GET /api/leads?search=acme → Search by name/email
5. GET /api/leads?sort=oldest → Sort ascending

---

## 🐳 Docker Deployment

### Build Backend Image
```bash
cd backend
docker build -t gigflow-backend .
docker run -p 5000:5000 -e MONGO_URI="<atlas-uri>" gigflow-backend
```

### Run with Docker Compose (Optional)
Create `docker-compose.yml` at root:
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb+srv://user:pass@cluster.mongodb.net/gigflow
      JWT_SECRET: your_secret
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
```

Then: `docker-compose up`

---

## 🚦 Next Steps

- [ ] Add lead creation/edit modals in frontend
- [ ] Add advanced filtering UI (date range, custom fields)
- [ ] Implement real-time updates with WebSockets
- [ ] Add analytics dashboard
- [ ] Set up CI/CD pipeline
- [ ] Deploy to production (Vercel + Railway/Render)

---

## 📝 Notes

- **Seed script** clears existing data before creating test records
- **JWT tokens** expire per your implementation (set in backend if needed)
- **CORS** already enabled for `http://localhost:3000`
- **MongoDB Atlas** requires IP whitelisting or network access enabled
