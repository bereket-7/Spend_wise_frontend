# Spend Wise Frontend

React + TypeScript frontend for the Spend Wise financial wellness platform.

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- TanStack Query (data fetching)
- Zustand (state management)
- React Router (routing)
- Tailwind CSS (styling)
- Axios (HTTP client)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Environment Variables

Create a `.env` file:
```
VITE_API_URL=http://localhost:8000
```

## Project Structure

```
src/
├── api/              # API client and service functions
├── components/       # Reusable UI components
├── features/         # Feature-based modules
│   ├── auth/        # Login, Register
│   └── dashboard/   # Dashboard
├── hooks/           # Custom React hooks
├── stores/          # Zustand stores
├── types/           # TypeScript types
└── utils/           # Helper functions
```

## Available Routes

- `/login` - User login
- `/register` - User registration
- `/dashboard` - Main dashboard (protected)
