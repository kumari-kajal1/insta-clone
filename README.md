# Instagram Clone - Production-Grade Full-Stack Application

[![CI/CD](https://github.com/YOUR_USERNAME/insta-clone/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/insta-clone/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![Angular Version](https://img.shields.io/badge/angular-17%2B-red)](https://angular.io/)
[![Express.js Version](https://img.shields.io/badge/express-4.18%2B-black)](https://expressjs.com/)

A fully functional Instagram clone built with modern technologies following enterprise-level architecture patterns. 

**📚 Documentation**: [Full Docs](./ARCHITECTURE.md) | [Quick Start](./QUICK_START.md) | [Project Structure](./PROJECT_STRUCTURE.md) | [Deployment](./DEPLOYMENT.md) | [Contributing](./CONTRIBUTING.md)

---

## 🚀 Quick Start (GitHub Clone)

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Docker & Docker Compose** ([Download](https://www.docker.com/products/docker-desktop))
- **Git** ([Download](https://git-scm.com/))

### Clone & Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/insta-clone.git
cd insta-clone

# Create environment files
cp .env.example .env
cp .env.example backend/.env.local
cp .env.example frontend/.env.local

# Install dependencies
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Start PostgreSQL with Docker Compose
docker-compose up -d

# Setup database
cd backend
npm run db:generate
npm run db:migrate:dev
cd ..
```

### Run Development Servers

**Terminal 1 - Backend (Port 3000):**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (Port 4200):**
```bash
cd frontend
npm start
```

Open http://localhost:4200 in your browser.

---

## 🏗️ Architecture Overview

### Technology Stack

#### Frontend
- **Framework**: Angular 17+ with Standalone Components
- **Language**: TypeScript 5.2+
- **State Management**: Angular Signals (reactive state)
- **Async Handling**: RxJS 7.8+
- **Styling**: Tailwind CSS 3.3+
- **Real-Time**: Socket.io Client
- **HTTP**: HttpClient with Interceptors for JWT & error handling

#### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.18+
- **Language**: TypeScript 5.3+
- **Database**: PostgreSQL (with Prisma ORM)
- **Real-Time**: Socket.io Server
- **File Upload**: Multer (AWS S3 integration)
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs (salt rounds: 12)
- **Validation**: Zod for schema validation

#### Database
- **Type**: Relational SQL (PostgreSQL)
- **ORM**: Prisma 5.7+
- **Migrations**: Prisma Migrate
- **Indexes**: Optimized for read-heavy operations (feed queries)

---

## 📁 Project Structure

```
insta-clone/
├── backend/                    # Node.js + Express + Prisma
│   ├── src/
│   │   ├── main.ts            # Server entry point
│   │   ├── config/            # Configuration files
│   │   ├── middlewares/       # Express middlewares
│   │   ├── routes/            # API route definitions
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Utility functions
│   │   ├── types/             # TypeScript interfaces
│   │   └── sockets/           # WebSocket handlers
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── migrations/        # Migration files
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.local
│
├── frontend/                   # Angular 17+ Client
│   ├── src/
│   │   ├── main.ts            # Bootstrap file
│   │   ├── app/
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts  # Root routing
│   │   ├── core/              # Singleton services & guards
│   │   │   ├── interceptors/  # HTTP interceptors
│   │   │   ├── guards/        # Route guards
│   │   │   └── services/      # Auth, Socket, etc.
│   │   ├── shared/            # Shared components & utilities
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── pipes/         # Custom pipes
│   │   │   ├── directives/    # Custom directives
│   │   │   └── models/        # TypeScript interfaces
│   │   ├── features/          # Feature modules (lazy-loaded)
│   │   │   ├── auth/          # Auth feature
│   │   │   ├── feed/          # Feed feature
│   │   │   ├── profile/       # Profile feature
│   │   │   ├── messages/      # Messaging feature
│   │   │   ├── search/        # Search feature
│   │   │   ├── notifications/ # Notifications feature
│   │   │   └── layout/        # Layout components
│   │   ├── assets/            # Static files & images
│   │   └── environments/      # Environment configs
│   ├── angular.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.local
│
├── prisma/                     # Database schema
│   └── schema.prisma
│
├── ARCHITECTURE.md             # Detailed architecture guide
├── PROJECT_STRUCTURE.md        # Project structure documentation
├── docker-compose.yml          # Local development setup
├── .env.example                # Environment template
├── .gitignore
└── README.md                   # This file
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18+
- **npm**: v9+
- **PostgreSQL**: v12+ (or use Docker)
- **Docker & Docker Compose** (optional, for local PostgreSQL)

### 1. Clone & Setup

```bash
# Navigate to project root
cd insta-clone

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

#### Option A: Using Docker (Recommended for development)

```bash
# From project root
docker-compose up -d

# This starts a PostgreSQL instance on localhost:5432
# Database: instaclone_dev
# User: instaclone_user
# Password: instaclone_password
```

#### Option B: Using existing PostgreSQL

```bash
# Update DATABASE_URL in backend/.env.local
DATABASE_URL="postgresql://your_user:your_password@localhost:5432/instaclone_dev"
```

### 3. Initialize Database Schema

```bash
# From backend directory
npm run db:generate      # Generate Prisma Client
npm run db:migrate:dev   # Run migrations
npm run db:seed          # (Optional) Seed sample data
```

### 4. Environment Configuration

#### Backend (.env.local)
```bash
DATABASE_URL="postgresql://instaclone_user:instaclone_password@localhost:5432/instaclone_dev"
JWT_SECRET="your_super_secret_key_change_in_production"
JWT_REFRESH_SECRET="your_refresh_secret_key"
API_PORT=3000
FRONTEND_URL="http://localhost:4200"
NODE_ENV="development"
```

#### Frontend (environment.ts)
No additional setup needed - API_URL defaults to `http://localhost:3000/api`

### 5. Run Development Servers

#### Terminal 1: Backend
```bash
cd backend
npm run dev
# Server runs on http://localhost:3000
# API available at http://localhost:3000/api
```

#### Terminal 2: Frontend
```bash
cd frontend
npm start
# Dev server runs on http://localhost:4200
```

Visit `http://localhost:4200` in your browser!

---

## 📊 Database Schema

### Core Entities

#### Users
```typescript
- id (UUID, PK)
- email (unique)
- username (unique)
- password (bcrypt hash)
- firstName, lastName
- bio, profilePictureUrl
- isPrivate (boolean)
- createdAt, updatedAt
```

#### Posts
```typescript
- id (UUID, PK)
- authorId (FK to Users)
- caption, imageUrl, videoUrl
- location
- createdAt, updatedAt
- Indexes: (authorId, createdAt DESC) for feed queries
```

#### Comments
```typescript
- id (UUID, PK)
- postId (FK to Posts, cascade delete)
- authorId (FK to Users, cascade delete)
- content
- parentCommentId (self-join for nested replies)
- createdAt, updatedAt
```

#### Likes
```typescript
- userId, postId (composite PK)
- Unique constraint: prevents duplicate likes
- createdAt
```

#### Follows
```typescript
- followerId, followingId (composite PK)
- Self-referencing (User → User)
- Unique constraint: prevents duplicate follows
```

#### MessageRooms & Messages
```typescript
- Rooms: user1Id, user2Id (normalized for 1-to-1 chats)
- Messages: roomId, senderId, content, isRead, createdAt
```

#### Hashtags & PostHashtags
```typescript
- Hashtags: tag (unique)
- PostHashtags: postId, hashtagId (junction table)
```

**See [prisma/schema.prisma](prisma/schema.prisma) for complete schema definition**

---

## 🔐 Authentication Flow

### Registration
1. Client submits email, username, password
2. Backend validates input (Zod schema)
3. Check email/username uniqueness
4. Hash password with bcryptjs (12 rounds)
5. Create User record
6. Return JWT & Refresh Token
7. Client stores tokens (JWT in memory, Refresh in httpOnly cookie)

### Login
1. Client submits credentials
2. Verify email exists
3. Compare password hash
4. Issue JWT (15m expiry) + Refresh Token (7d expiry)
5. Client attached JWT to all subsequent requests via Interceptor

### Token Refresh
- When JWT expires, Interceptor catches 401
- Sends Refresh Token to `/api/auth/refresh`
- Backend validates refresh token
- Issues new JWT
- Request is automatically retried

### Logout
1. Clear stored tokens
2. Invalidate refresh token in database (optional)

---

## 🛣️ API Endpoints Overview

### Authentication
```
POST   /api/auth/signup              - Register new user
POST   /api/auth/login               - Login & get tokens
POST   /api/auth/refresh             - Refresh JWT
POST   /api/auth/logout              - Logout user
```

### Users
```
GET    /api/users/:id                - Get user profile
PATCH  /api/users/:id                - Update profile
POST   /api/users/:id/follow         - Follow user
DELETE /api/users/:id/follow         - Unfollow user
GET    /api/users/:id/followers      - Get followers list
GET    /api/users/:id/following      - Get following list
```

### Posts & Feed
```
GET    /api/posts/feed              - Get paginated feed (cursor-based)
POST   /api/posts                   - Create post
GET    /api/posts/:id               - Get post details
DELETE /api/posts/:id               - Delete post
POST   /api/posts/:id/like          - Like post
DELETE /api/posts/:id/like          - Unlike post
```

### Comments
```
POST   /api/posts/:id/comments      - Add comment
GET    /api/posts/:id/comments      - Get comments
DELETE /api/comments/:id            - Delete comment
POST   /api/comments/:id/reply      - Reply to comment
```

### Messages
```
GET    /api/messages/rooms          - List message rooms
POST   /api/messages/rooms          - Create/get room
GET    /api/messages/rooms/:id      - Get messages in room (paginated)
POST   /api/messages                - Send message (WebSocket preferred)
```

### Search
```
GET    /api/search/users?q=query    - Search users
GET    /api/search/posts?q=query    - Search posts by hashtags
GET    /api/search/hashtags?q=query - Search hashtags
```

---

## 🔄 Real-Time Features (WebSocket)

### Socket.io Events

#### Message Events
```javascript
// Client → Server
socket.emit('message:send', { roomId, content })
socket.emit('message:read', { roomId, messageId })
socket.emit('typing:start', { roomId })
socket.emit('typing:stop', { roomId })

// Server → Client
socket.on('message:new', (message) => { ... })
socket.on('message:read', (messageId) => { ... })
socket.on('user:typing', (userId) => { ... })
```

#### Notification Events
```javascript
socket.on('like:added', { postId, userId, timestamp })
socket.on('comment:added', { postId, commentId, userId })
socket.on('follow:added', { followerId, followingId })
```

#### Room Management
```javascript
// Join user notification room
socket.emit('user:join', userId)
// Join post comment stream
socket.emit('post:subscribe', postId)
```

---

## 🧪 Development Workflow

### Code Quality

```bash
# Backend
npm run lint        # Run ESLint
npm run format      # Format with Prettier
npm run test        # Run Jest tests

# Frontend
npm run lint        # Run Angular Lint
ng test            # Run Jasmine tests
```

### Git Workflow
1. Create feature branch: `git checkout -b feature/new-feature`
2. Make changes, commit: `git commit -m "feat: description"`
3. Push: `git push origin feature/new-feature`
4. Create Pull Request
5. Code review & merge to main

### Pre-commit Hooks
(Optional setup with husky)
```bash
npm install husky lint-staged --save-dev
husky install
```

---

## 📦 Building for Production

### Backend Build
```bash
cd backend
npm run build           # Compile TypeScript → dist/
npm run db:migrate:deploy  # Run migrations on prod database
npm start              # Run compiled JS
```

### Frontend Build
```bash
cd frontend
npm run build:prod     # Build optimized bundle
# Output: dist/instaclone-frontend/
```

### Docker Build
```bash
# Build backend image
docker build -f backend/Dockerfile -t instaclone-api:latest ./backend

# Build frontend image
docker build -f frontend/Dockerfile -t instaclone-web:latest ./frontend
```

---

## 🌐 Deployment Strategy

### Heroku / Railway / Render (Recommended for MVP)
```bash
# Backend deployment
git push heroku main  # Auto-deploys with PostgreSQL

# Frontend deployment
npm run build:prod
# Deploy dist/ to Netlify or Vercel
```

### AWS Deployment
- **Backend**: EC2 or ECS (with ALB)
- **Frontend**: CloudFront + S3
- **Database**: RDS PostgreSQL
- **File Storage**: S3 Bucket
- **Real-Time**: EC2 instances with Socket.io

### Docker Compose (Production)
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 📚 Key Features Implementation

### 1. Cursor-Based Pagination
- Frontend requests with `cursor` (post ID) and `limit` (20)
- Backend returns next batch of posts
- Enables infinite scroll without memory issues

### 2. Real-Time Messaging
- WebSocket connection persists
- Messages sent immediately via Socket.io
- Read status updated in real-time
- Typing indicator with debounce

### 3. Dynamic Feed Generation
- Pull posts from accounts user follows
- Sort by createdAt DESC
- Cache with short TTL (5 min) for performance

### 4. Like Uniqueness
- Database unique constraint on (userId, postId)
- Prevents duplicate entries at DB level
- Count computed efficiently with index

### 5. Nested Comments
- Comments have optional `parentCommentId` field
- Supports unlimited nesting depth
- Query optimizations for thread display

---

## 🔒 Security Best Practices

1. **JWT Security**
   - Short expiry (15 minutes)
   - Refresh tokens stored in httpOnly cookies
   - Tokens validated on every request

2. **Password Security**
   - bcryptjs with 12 salt rounds
   - Never log or expose password hashes
   - Enforce strong password requirements

3. **File Upload Security**
   - Whitelist MIME types (image/jpeg, image/png, video/mp4)
   - Sanitize filenames
   - Store in S3 with private ACL
   - Serve via CDN (CloudFront)

4. **CORS Security**
   - Strict origin validation
   - Credentials: true only for trusted domains
   - Preflight requests validated

5. **SQL Injection Prevention**
   - Prisma parameterized queries by default
   - No string concatenation in queries
   - Input validation with Zod

6. **XSS Protection**
   - Angular's built-in sanitization
   - DomSanitizer for trusted URLs
   - Content Security Policy headers

7. **Rate Limiting**
   - Auth endpoints: 5 attempts per 15 minutes
   - API endpoints: 100 requests per 15 minutes
   - Implement with express-rate-limit

---

## � Docker Deployment

### Run Everything with Docker Compose

```bash
# Development (with hot-reload)
docker-compose up -d

# Production
docker-compose -f docker-compose.prod.yml up -d
```

### Access Services
- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

### Docker Hub Push
```bash
# Login to Docker Hub
docker login

# Tag images
docker tag instaclone-backend:latest YOUR_DOCKER_USERNAME/insta-clone-backend:latest
docker tag instaclone-frontend:latest YOUR_DOCKER_USERNAME/insta-clone-frontend:latest

# Push
docker push YOUR_DOCKER_USERNAME/insta-clone-backend:latest
docker push YOUR_DOCKER_USERNAME/insta-clone-frontend:latest
```

### Container Registry (GitHub Packages)
```bash
# Login to GitHub Container Registry
docker login ghcr.io -u USERNAME -p YOUR_GITHUB_TOKEN

# Tag
docker tag instaclone-backend:latest ghcr.io/YOUR_USERNAME/insta-clone-backend:latest
docker tag instaclone-frontend:latest ghcr.io/YOUR_USERNAME/insta-clone-frontend:latest

# Push
docker push ghcr.io/YOUR_USERNAME/insta-clone-backend:latest
docker push ghcr.io/YOUR_USERNAME/insta-clone-frontend:latest
```

---

## �📖 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Guide](https://expressjs.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Socket.io Documentation](https://socket.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## ✅ Next Steps

1. **Install Dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Setup Database**
   ```bash
   docker-compose up -d
   cd backend && npm run db:migrate:dev
   ```

3. **Start Development Servers**
   ```bash
   # Terminal 1: Backend
   cd backend && npm run dev
   
   # Terminal 2: Frontend
   cd frontend && npm start
   ```

4. **Begin Development**
   - Start with authentication implementation
   - Then implement feed, posts, and engagement features
   - Finally, integrate real-time messaging

---

**Built with ❤️ following enterprise architecture patterns**
