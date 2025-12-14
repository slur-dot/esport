# EsportGate Backend

This directory contains the Express backend that powers user authentication for the EsportGate platform.

## Getting Started

1. Install dependencies:

```bash
pnpm --filter ./backend... install # or cd backend && pnpm install
```

2. Copy `.env.example` to `.env` (create the file in project root) and set the following variables:

```
PORT=5000
MONGO_URI=<your_mongo_uri>
JWT_SECRET=<random_secret_string>
```

3. Run the server in development mode:

```bash
pnpm --filter esports-platform-backend dev
# or
cd backend && pnpm run dev
```

The server will start on `http://localhost:5000`.

## API Endpoints

| Method | Endpoint              | Description           |
| ------ | --------------------- | --------------------- |
| POST   | /api/auth/register    | Register new account  |
| POST   | /api/auth/login       | Log in existing user  |

All successful responses return a JSON object with the user info and JWT token:

```json
{
  "_id": "...",
  "username": "ExampleUser",
  "email": "user@example.com",
  "token": "<jwt_token>"
}
```

Include the token in the `Authorization: Bearer <token>` header to access protected routes. 