# API Documentation

Base URL: `http://localhost:5000`

## Health

### GET /api/health

Returns API health status.

Success response:

```json
{
  "success": true,
  "message": "Server is running"
}
```

## Auth

### POST /api/auth/register

Create a new user.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "sales"
}
```

Notes:

- `role` is optional and must be `admin` or `sales` when provided.

Success response:

```json
{
  "success": true,
  "data": {
    "token": "<jwt>",
    "user": {
      "_id": "<id>",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales"
    }
  }
}
```

### POST /api/auth/login

Authenticate an existing user.

Request body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Success response:

```json
{
  "success": true,
  "data": {
    "token": "<jwt>",
    "user": {
      "_id": "<id>",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales"
    }
  }
}
```

## Leads (Protected)

All leads endpoints require header:

`Authorization: Bearer <token>`

### GET /api/leads

Fetch paginated leads with optional filters.

Query params:

- `status`: `new | contacted | qualified | lost`
- `source`: `website | instagram | referral`
- `search`: string (searches name/email)
- `sort`: `latest | oldest`
- `page`: positive integer

Example:

`GET /api/leads?status=qualified&source=instagram&search=rahul&sort=latest&page=1`

Success response:

```json
{
  "success": true,
  "data": [
    {
      "_id": "<id>",
      "name": "Lead Name",
      "email": "lead@example.com",
      "status": "new",
      "source": "website",
      "createdBy": "<userId>",
      "createdAt": "2026-01-01T10:00:00.000Z",
      "updatedAt": "2026-01-01T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

### GET /api/leads/export

Export filtered leads as CSV using same filter params as `GET /api/leads` (except pagination).

Response headers:

- `Content-Type: text/csv`
- `Content-Disposition: attachment; filename="leads.csv"`

### GET /api/leads/:id

Get a lead by id.

### POST /api/leads

Create a lead.

Request body:

```json
{
  "name": "New Lead",
  "email": "new@example.com",
  "status": "new",
  "source": "website"
}
```

### PATCH /api/leads/:id

Update fields of a lead.

Request body (partial):

```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "status": "contacted",
  "source": "referral"
}
```

### DELETE /api/leads/:id

Delete a lead.

Note:

- Admin route in policy (`authorizeRoles("admin")`).

## Error Format

On validation or API errors, the server returns structured error messages with proper HTTP status codes.

Typical auth errors:

- `401 Unauthorized: token missing`
- `401 Unauthorized: invalid token`
- `403 Forbidden`

## Role Access Summary

- `admin`: full access to leads
- `sales`: owner-scoped read/update/delete behavior enforced in controller logic
