# Subscription Management Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file. Update `.env` with your configuration:
   - Set MongoDB URI
   - Set JWT secrets (use strong random strings)
   - Configure other environment variables
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/subscription_db
   JWT_ACCESS_SECRET=your_strong_access_secret_here
   JWT_REFRESH_SECRET=your_strong_refresh_secret_here
   ACCESS_TOKEN_EXPIRY=15m
   REFRESH_TOKEN_EXPIRY=7d
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173

3. Seed the database with sample plans:
```bash
npm run seed
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user (requires auth)

### Plans
- `GET /api/plans` - Get all available plans

### Subscriptions
- `POST /api/subscribe/:planId` - Subscribe to a plan (requires auth)
- `GET /api/my-subscription` - Get user's active subscription (requires auth)

### Admin
- `GET /api/admin/subscriptions` - Get all subscriptions (requires admin role)

## Token Management

- Access tokens are short-lived (15 minutes) and sent in Authorization header
- Refresh tokens are long-lived (7 days) and stored in HTTP-only cookies
- Refresh tokens are automatically used to get new access tokens
