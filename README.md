# Mini Blog (Express API + Next.js + Tailwind)

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
# API on http://localhost:4000
```

### 2) Frontend
```bash
cd ../frontend
npm install
# In .env.local you can set: NEXT_PUBLIC_API_BASE=http://localhost:4000
npm run dev
# Web on http://localhost:3000
```

## Features
- Register, Login -> JWT
- Public: read posts (with pagination & search)
- Authenticated: create, update, delete own posts
- Middleware: logger, JWT auth, global error handler
- Validation with express-validator
- CORS enabled for local dev

This demo uses **in-memory** storage for users & posts.
