# Bia MUA Full-Stack Beauty Booking Platform

Premium portfolio, service presentation, booking, and admin management application for a make-up artist. The original React/Vite UI has been preserved and moved into a professional `frontend/` folder, with a new Express backend in `backend/`.

## Project Structure

```text
project-root/
  frontend/
    src/
      components/
      pages/
      data/
      hooks/
      api/
      firebase/
      utils/
      styles/
      App.jsx
      main.jsx
    public/
    index.html
    package.json
    vite.config.js
    tailwind.config.js
    postcss.config.js
    .env.example

  backend/
    src/
      config/
      routes/
      controllers/
      services/
      middleware/
      schemas/
      utils/
      index.js
      server.js
    package.json
    .env.example

  api/
    index.js

  README.md
  vercel.json
  package.json
```

## What The App Includes

- Premium responsive React UI with the existing luxury beauty design preserved
- Pages: Home, About, Portfolio, Services, Booking, Contact, Login, Admin
- Portfolio filters and lightbox
- Booking form with validation, date picker, available time slots, and duplicate booking prevention
- Firebase client SDK in `frontend/` only
- Backend API with Express, Zod validation, centralized errors, CORS, Helmet, Morgan, and optional Firebase Admin
- In-memory backend fallback when Firebase Admin credentials are missing
- API client layer in `frontend/src/api` for future backend integration
- Vercel SPA rewrite plus serverless API entrypoint at `api/index.js`

## Installation

Install root tooling and both apps:

```bash
npm install
npm run install:all
```

Or install each app separately:

```bash
npm install --prefix frontend
npm install --prefix backend
```

## Local Development

Run frontend and backend together:

```bash
npm run dev
```

Run only the frontend:

```bash
npm run dev:frontend
```

Run only the backend:

```bash
npm run dev:backend
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

If port `5000` is already in use during development, the backend automatically tries the next available ports and prints the final URL. If it starts on a different port, update `frontend/.env` so `VITE_API_BASE_URL` points to that port.

## Frontend Environment Variables

Copy `frontend/.env.example` to `frontend/.env`.

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_API_BASE_URL=http://localhost:5000/api
```

If Firebase client variables are missing, the frontend keeps working in local demo mode using `localStorage`.

## Backend Environment Variables

Copy `backend/.env.example` to `backend/.env`.

```bash
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
FIREBASE_DATABASE_URL=
FIREBASE_STORAGE_BUCKET=
FIREBASE_SERVICE_ACCOUNT_JSON=
```

If Firebase Admin credentials are missing, the backend uses in-memory development data and does not crash.

## Firebase Setup

Frontend Firebase client SDK is configured in:

```text
frontend/src/firebase/firebaseConfig.js
```

Backend Firebase Admin SDK is configured in:

```text
backend/src/config/firebaseAdmin.js
```

Enable these Firebase products as needed:

- Authentication with Email/Password
- Firestore Database
- Storage for portfolio image uploads

Recommended Firestore collections:

- `appointments`
- `services`
- `portfolio`
- `testimonials`
- `contactMessages`

Do not place Firebase Admin credentials in frontend environment variables.

## Backend API Routes

```text
GET    /api/health

GET    /api/appointments
POST   /api/appointments
PATCH  /api/appointments/:id/status
DELETE /api/appointments/:id

GET    /api/services
POST   /api/services
PATCH  /api/services/:id
DELETE /api/services/:id

GET    /api/portfolio
POST   /api/portfolio
PATCH  /api/portfolio/:id
DELETE /api/portfolio/:id

POST   /api/contact
```

## Frontend And Backend Separation

The frontend owns the user interface, React Router navigation, Firebase client authentication, Firebase client fallback logic, and premium visual design.

The backend owns API routes, request validation, centralized error handling, server-side Firebase Admin access, and development fallback data. The current booking UI still writes directly to Firebase/localStorage to preserve the existing working behavior, while `frontend/src/api` is prepared for switching calls to backend endpoints.

## Vercel Deployment

The project includes `vercel.json` with:

- Build command: `npm run vercel-build`
- Output directory: `frontend/dist`
- SPA fallback to `index.html`
- `/api/*` rewrite to `api/index.js`

For frontend-only deployment, Vercel builds the Vite app from `frontend/`.

For backend API deployment on Vercel, `api/index.js` exports the Express app from `backend/src/index.js`. Add backend environment variables in Vercel Project Settings if you want Firebase Admin in production.

## Build

```bash
npm run build
```

This builds the frontend app.
