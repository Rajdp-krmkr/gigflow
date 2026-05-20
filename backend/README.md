# Smart Leads Dashboard Backend

Production-style backend API built with Node.js, Express.js, TypeScript, MongoDB, and Mongoose.

## Features

- JWT authentication (register/login)
- Password hashing with bcryptjs
- Role-based access (`admin`, `sales`)
- Leads CRUD APIs
- Filtering, search, sorting, and pagination
- Request validation with express-validator
- Centralized error handling
- Docker support

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- JWT
- bcryptjs
- dotenv
- cors
- morgan
- nodemon

## Folder Structure

```text
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── types/
├── utils/
└── server.ts
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Update `.env` values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart-leads-dashboard
JWT_SECRET=your_super_secret_jwt_key
```

If you are using MongoDB Atlas, make sure your current IP address is added to the cluster's network access list. If Atlas is unavailable, you can point `MONGO_URI` to a local MongoDB instance instead.

4. Run in development mode:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

6. Run production build:

```bash
npm start
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Leads (Protected)

- `GET /api/leads`
- `GET /api/leads/:id`
- `POST /api/leads`
- `PATCH /api/leads/:id`
- `DELETE /api/leads/:id` (admin only)

## Leads Query Features

Example:

```http
GET /api/leads?status=qualified&source=instagram&search=rahul&sort=latest&page=1
```

Supported query params:

- `status`: `new`, `contacted`, `qualified`, `lost`
- `source`: `website`, `instagram`, `referral`
- `search`: by lead name or email
- `sort`: `latest` or `oldest`
- `page`: page number (10 records per page)

Pagination response format:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

## Authentication Header

Use Bearer token for protected routes:

```http
Authorization: Bearer <token>
```

JWT payload contains:

- `userId`
- `role`

## Docker

Build image:

```bash
docker build -t smart-leads-backend .
```

Run container:

```bash
docker run --env-file .env -p 5000:5000 smart-leads-backend
```
