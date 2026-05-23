# QUICK START SETUP GUIDE

Follow these steps to get the Instagram Clone running locally in 15 minutes.

---

## Prerequisites

- **Node.js**: v18+ ([Download](https://nodejs.org))
- **npm**: v9+ (comes with Node)
- **Git**: ([Download](https://git-scm.com))
- **Docker**: (Optional, for PostgreSQL) ([Download](https://www.docker.com))

---

## Step 1: Clone & Navigate to Project

```bash
# Navigate to project (assuming already cloned)
cd insta-clone

# Initialize git (if starting fresh)
git init
git add .
git commit -m "Initial project setup"
```

---

## Step 2: Setup PostgreSQL Database (Choose One)

### Option A: Docker (Recommended - No Installation Needed)

```bash
# Start PostgreSQL in Docker
docker-compose up -d

# Verify it's running
docker ps
# You should see: instaclone_db - postgres:15-alpine

# Connection string (already in .env.local):
# postgresql://instaclone_user:instaclone_password@localhost:5432/instaclone_dev
```

### Option B: Local PostgreSQL Installation

```bash
# Create database
createdb instaclone_dev

# Update DATABASE_URL in backend/.env.local:
# DATABASE_URL="postgresql://your_user:your_password@localhost:5432/instaclone_dev"
```

### Verify Connection

```bash
# From backend directory
cd backend

# This will test the connection
npm run db:migrate:dev
```

---

## Step 3: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Generate Prisma Client
npm run db:generate

# Run migrations (creates tables)
npm run db:migrate:dev

# Optional: Seed database with sample data
# npm run db:seed

# Verify .env.local is configured
cat .env.local
```

**Expected output**: All tables created successfully

---

## Step 4: Frontend Setup

```bash
# From project root
cd frontend

# Install dependencies
npm install

# Verify environment files
cat src/environments/environment.ts
# Should show: apiUrl: 'http://localhost:3000/api'
```

---

## Step 5: Start Development Servers

### Terminal 1: Start Backend

```bash
cd backend
npm run dev
```

**Expected output**:
```
✓ Database connected
✓ Server running on http://localhost:3000
✓ WebSocket server ready
Health check: GET http://localhost:3000/health
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm start
```

**Expected output**:
```
✔ Compiled successfully.
⠸ Building...
✓ Application bundle generated successfully
 Initial Chunk Files | Names         |      Size
 vendor.js           | vendor        |   3.50 MB |
 main.js             | main          | 243.17 KB |
 styles.css          | styles        |  26.83 KB |

Local:            http://localhost:4200
external:         http://YOUR_IP:4200
```

---

## Step 6: Verify Setup

### Backend Health Check

```bash
curl http://localhost:3000/health
# Expected response: {"status":"Server is running"}
```

### Frontend Access

Open browser and navigate to:
```
http://localhost:4200
```

You should see:
- Angular app loaded
- Router outlet displayed
- No console errors

---

## Step 7: Verify Database

### Option A: Prisma Studio (GUI)

```bash
cd backend
npm run db:studio
```

Opens http://localhost:5555 with visual database explorer

### Option B: PostgreSQL CLI

```bash
# Connect to database
psql postgresql://instaclone_user:instaclone_password@localhost:5432/instaclone_dev

# List tables
\dt

# Show User table structure
\d "User"

# Exit
\q
```

---

## Common Issues & Fixes

### Port 3000 Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port in .env.local
API_PORT=3001
```

### Port 4200 Already in Use

```bash
# Start frontend on different port
ng serve --port 4300
```

### Database Connection Error

```bash
# Check Docker is running
docker ps

# If not, start Docker:
docker-compose up -d

# Check database is accessible
psql postgresql://instaclone_user:instaclone_password@localhost:5432/instaclone_dev -c "SELECT NOW();"
```

### Missing Dependencies

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# For backend
cd backend
npm install
```

### TypeScript Compilation Errors

```bash
# Clear build cache
cd backend
rm -rf dist

# Rebuild
npm run build

# For frontend
cd frontend
ng build
```

---

## Useful Commands

### Backend Commands

```bash
npm run dev                    # Start dev server with auto-reload
npm run build                  # Compile TypeScript
npm start                      # Run compiled application
npm run db:migrate:dev         # Create/update database schema
npm run db:studio              # Open Prisma Studio
npm run lint                   # Run ESLint
npm run format                 # Format code with Prettier
npm test                       # Run Jest tests
```

### Frontend Commands

```bash
npm start                      # Start dev server
ng build                       # Build development bundle
ng build --configuration production  # Production build
ng test                        # Run Jasmine tests
ng lint                        # Run ESLint
npm run format                 # Format code with Prettier
```

### Database Commands

```bash
# Migrations
npm run db:generate            # Generate Prisma Client
npm run db:migrate:dev         # Run pending migrations (dev)
npm run db:migrate:deploy      # Apply migrations (production)
npm run db:seed                # Populate sample data

# Database UI
npm run db:studio              # Open Prisma Studio at localhost:5555
```

---

## Project Structure Overview

```
insta-clone/
├── backend/               # Node.js + Express API
│   ├── src/              # Source code
│   ├── prisma/           # Database schema & migrations
│   └── package.json      # Dependencies
│
├── frontend/             # Angular client
│   ├── src/             # Source code
│   ├── angular.json     # Angular configuration
│   └── package.json     # Dependencies
│
└── Documentation Files
    ├── README.md                      # Main documentation
    ├── ARCHITECTURE.md               # Architecture overview
    ├── PROJECT_STRUCTURE.md          # Detailed structure
    └── IMPLEMENTATION_ROADMAP.md     # Development roadmap
```

---

## What's Implemented So Far

✅ **Completed**
- Project structure (frontend & backend)
- Database schema (Prisma)
- Authentication framework
- User profile models
- Post, Comment, Like models
- Follow system models
- Message models
- Environment configuration
- Docker setup
- Route structure (lazy loading)
- Service skeletons (Auth, User, Socket)
- Shared models and types

⚠️ **Ready to Implement**
- Controller implementations
- Service business logic
- HTTP endpoints
- Socket.io event handlers
- Frontend components
- Frontend forms & validation
- Real-time updates
- Error handling middleware
- Request validation
- Unit & integration tests

---

## Next Development Steps

### 1. Implement Authentication (Recommended First)

```bash
# Backend
# 1. Implement auth.controller.ts (signup, login)
# 2. Implement auth.service.ts (business logic)
# 3. Create auth.routes.ts (Express routes)
# 4. Test with Postman

# Frontend
# 1. Implement LoginComponent
# 2. Implement SignupComponent
# 3. Test form submission
```

### 2. Implement Posts & Feed

```bash
# Backend
# 1. Create post.controller.ts
# 2. Create feed.service.ts (pagination)
# 3. Setup post routes

# Frontend
# 1. Create FeedComponent
# 2. Implement PostItemComponent
# 3. Add infinite scroll
```

### 3. Implement Real-Time Messaging

```bash
# Backend
# 1. Setup Socket.io in main.ts
# 2. Create socket event handlers
# 3. Persist messages to database

# Frontend
# 1. Connect to Socket.io in SocketService
# 2. Create ChatRoomComponent
# 3. Implement message sending
```

---

## Testing the API (Using Postman or curl)

### Test Authentication

```bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "Password123!"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!"
  }'
```

---

## Troubleshooting Resources

- **Backend Issues**: Check backend console output
- **Frontend Issues**: Check browser DevTools (F12)
- **Database Issues**: Use Prisma Studio (`npm run db:studio`)
- **Port Conflicts**: Change port in .env.local
- **TypeScript Errors**: Run `npm run build` to see detailed errors

---

## Video/Tutorial Recommendations

- Angular 17+ Signals: https://angular.io/guide/signals
- Prisma Documentation: https://www.prisma.io/docs
- Express.js Guide: https://expressjs.com/
- Socket.io Real-Time: https://socket.io/docs/

---

## Support & Documentation

- **Main README**: [README.md](README.md) - Complete overview
- **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md) - Technical decisions
- **Project Structure**: [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Folder organization
- **Implementation Roadmap**: [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) - Phase-by-phase guide

---

## You're All Set! 🎉

Your Instagram Clone development environment is ready. Start with the authentication implementation and follow the roadmap for systematic development.

**Happy coding!**
