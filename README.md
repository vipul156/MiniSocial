# Mini Social App (Full-Stack)

A production-ready Mini Social App built with Nuxt 3 (Vue 3) and Express.js/MongoDB.

## Features
- **Auth**: Signup, Login, and JWT-based authentication.
- **Feed**: Discover posts from the community with pagination.
- **Creation**: Create new posts with real-time validation.
- **State**: Pinia-managed state for Auth and Posts.
- **Validation**: Zod schemas used on both frontend and backend.
- **UI/UX**: Premium "Awwwards-style" design using Nuxt UI and Tailwind CSS.

## Tech Stack
- **Frontend**: Nuxt 3, Pinia, Tailwind CSS, Nuxt UI, Zod, VeeValidate.
- **Backend**: Express.js, MongoDB, Mongoose, JWT, Zod.

---

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file based on .env.example (or use the provided .env)
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
pnpm install
pnpm run dev
```

## Structure
- `/backend`: Express server, models, controllers, and routes.
- `/frontend/app`: Nuxt application using the new App directory structure.
  - `/pages`: App routes.
  - `/stores`: Pinia state management.
  - `/composables`: Custom hooks (e.g., `useApi`).
  - `/layouts`: Global layouts.
  - `/middleware`: Route protection.

## Environment Variables (Backend)
- `PORT`: Server port (default: 5000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `JWT_EXPIRES_IN`: Token expiration (e.g., 30d)
