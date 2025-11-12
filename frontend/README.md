# Subscription Management Frontend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Features

- User authentication (register/login)
- JWT token management with automatic refresh
- View available subscription plans
- Subscribe to plans
- View current subscription details
- Admin dashboard to view all subscriptions
- Responsive design with Tailwind CSS

## Token Management

- Access tokens are stored in Redux state (in-memory)
- Refresh tokens are stored in HTTP-only cookies
- Automatic token refresh on 401 errors
- Auto-logout on refresh token expiration

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.
