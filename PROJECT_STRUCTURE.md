# COMPLETE PROJECT STRUCTURE - INSTA CLONE

## Directory Overview

```
insta-clone/
├── backend/                          # Express.js + Node.js Server
├── frontend/                         # Angular 17+ Client
├── shared/                           # Shared utilities & types (optional)
├── docker-compose.yml                # Local development environment
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore rules
└── README.md                         # Project documentation
```

---

# BACKEND STRUCTURE
```
backend/
├── src/
│   ├── main.ts                       # Application entry point
│   ├── app.ts                        # Express app configuration
│   │
│   ├── config/                       # Configuration files
│   │   ├── database.ts               # Prisma/ORM config
│   │   ├── env.ts                    # Environment variables validation
│   │   ├── cors.ts                   # CORS configuration
│   │   └── socket.ts                 # Socket.io configuration
│   │
│   ├── middlewares/                  # Express middlewares
│   │   ├── auth.middleware.ts        # JWT verification
│   │   ├── errorHandler.middleware.ts # Global error handling
│   │   ├── validation.middleware.ts  # Request validation
│   │   ├── logger.middleware.ts      # Request/response logging
│   │   ├── rateLimiter.middleware.ts # Rate limiting
│   │   └── corsConfig.middleware.ts  # CORS application
│   │
│   ├── routes/                       # API route definitions
│   │   ├── index.ts                  # Route aggregator
│   │   ├── auth.routes.ts            # Auth routes: signup, login, logout
│   │   ├── users.routes.ts           # User profile routes
│   │   ├── posts.routes.ts           # Post CRUD & interactions
│   │   ├── comments.routes.ts        # Comment routes
│   │   ├── likes.routes.ts           # Like/unlike routes
│   │   ├── follows.routes.ts         # Follow/unfollow routes
│   │   ├── messages.routes.ts        # DM routes
│   │   ├── feed.routes.ts            # Timeline feed route
│   │   └── search.routes.ts          # Search routes (posts, users, hashtags)
│   │
│   ├── controllers/                  # Business logic handlers
│   │   ├── auth.controller.ts        # signup, login, logout, refresh
│   │   ├── users.controller.ts       # getProfile, updateProfile, searchUsers
│   │   ├── posts.controller.ts       # createPost, getPost, deletePost, listPosts
│   │   ├── comments.controller.ts    # addComment, deleteComment, getComments
│   │   ├── likes.controller.ts       # toggleLike, getLikesCount
│   │   ├── follows.controller.ts     # toggleFollow, getFollowers, getFollowing
│   │   ├── messages.controller.ts    # getRooms, getMessages, createMessage
│   │   └── feed.controller.ts        # generateFeed (cursor-based pagination)
│   │
│   ├── services/                     # Business logic & external calls
│   │   ├── auth.service.ts           # Authentication logic
│   │   ├── users.service.ts          # User operations
│   │   ├── posts.service.ts          # Post operations
│   │   ├── comments.service.ts       # Comment operations
│   │   ├── likes.service.ts          # Like operations
│   │   ├── follows.service.ts        # Follow operations
│   │   ├── messages.service.ts       # Message operations
│   │   ├── feed.service.ts           # Feed generation with cursor pagination
│   │   ├── hashtag.service.ts        # Hashtag extraction & management
│   │   ├── file-upload.service.ts    # Multer + S3/CDN upload handling
│   │   ├── email.service.ts          # Email notifications (optional)
│   │   └── socket.service.ts         # Socket.io event handling
│   │
│   ├── utils/                        # Utility functions
│   │   ├── errors.ts                 # Custom error classes
│   │   ├── responses.ts              # Standard response formatter
│   │   ├── validators.ts             # Input validation rules
│   │   ├── constants.ts              # App constants
│   │   ├── jwt.utils.ts              # JWT sign/verify helpers
│   │   ├── password.utils.ts         # Bcrypt hash/compare
│   │   ├── pagination.utils.ts       # Cursor-based pagination helpers
│   │   └── logger.ts                 # Winston logger setup
│   │
│   ├── types/                        # TypeScript interfaces & types
│   │   ├── index.ts                  # Type exports
│   │   ├── auth.types.ts             # Auth request/response types
│   │   ├── user.types.ts             # User types
│   │   ├── post.types.ts             # Post types
│   │   ├── comment.types.ts          # Comment types
│   │   ├── api.types.ts              # API request/response types
│   │   └── socket.types.ts           # Socket.io event types
│   │
│   ├── sockets/                      # WebSocket handlers
│   │   ├── index.ts                  # Socket initialization
│   │   ├── messageSocket.handler.ts  # Message socket events
│   │   ├── notificationSocket.handler.ts # Notification events
│   │   └── socketAuth.ts             # Socket authentication
│   │
│   └── prisma/                       # Database (symlink or copy)
│       └── schema.prisma             # ORM schema definition
│
├── prisma/                           # Prisma migrations & schema
│   ├── schema.prisma                 # Database schema
│   └── migrations/                   # Database migration files
│       └── [timestamp]_init/
│           └── migration.sql
│
├── .env.local                        # Local environment variables
├── .env.production                   # Production environment
├── .eslintrc.json                    # ESLint configuration
├── tsconfig.json                     # TypeScript configuration
├── tsconfig.build.json               # Build TypeScript config
├── package.json                      # Dependencies & scripts
├── package-lock.json                 # Locked dependencies
├── Dockerfile                        # Docker image definition
├── docker-compose.yml                # Development compose (if local)
└── README.md                         # Backend documentation
```

---

# FRONTEND STRUCTURE
```
frontend/
├── src/
│   ├── main.ts                       # Bootstrap file
│   ├── index.html                    # Main HTML template
│   ├── styles.css                    # Global Tailwind CSS
│   │
│   ├── app/
│   │   ├── app.config.ts             # Angular app configuration
│   │   ├── app.routes.ts             # Root routing configuration
│   │   └── app.component.ts          # Root component (standalone)
│   │
│   ├── core/                         # Singleton services & guards
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts   # JWT token injection & refresh
│   │   │   ├── error.interceptor.ts  # Global error handling
│   │   │   └── loading.interceptor.ts # Loading state management
│   │   │
│   │   ├── guards/
│   │   │   ├── auth.guard.ts         # Protect authenticated routes
│   │   │   ├── public.guard.ts       # Prevent logged-in users from auth pages
│   │   │   └── unsaved-changes.guard.ts # Warn on unsaved changes
│   │   │
│   │   ├── services/
│   │   │   ├── auth.service.ts       # Authentication logic
│   │   │   ├── user.service.ts       # User profile management
│   │   │   ├── notification.service.ts # Toast/notification system
│   │   │   ├── socket.service.ts     # WebSocket management (Signals wrapper)
│   │   │   └── storage.service.ts    # LocalStorage abstraction
│   │   │
│   │   └── providers.ts              # Global provider configuration
│   │
│   ├── shared/                       # Shared components, pipes, directives
│   │   ├── components/
│   │   │   ├── button/               # Reusable button component
│   │   │   │   ├── button.component.ts
│   │   │   │   ├── button.component.html
│   │   │   │   ├── button.component.css
│   │   │   │   └── button.component.spec.ts
│   │   │   ├── modal/                # Modal/dialog component
│   │   │   ├── card/                 # Card wrapper component
│   │   │   ├── avatar/               # Avatar component
│   │   │   ├── loading-spinner/      # Spinner component
│   │   │   ├── infinite-scroll/      # Infinite scroll directive
│   │   │   ├── image-upload/         # File upload component
│   │   │   ├── input/                # Form input component
│   │   │   └── toast/                # Toast notification component
│   │   │
│   │   ├── pipes/
│   │   │   ├── time-ago.pipe.ts      # "2 minutes ago" format
│   │   │   ├── truncate.pipe.ts      # Truncate long text
│   │   │   ├── safe-url.pipe.ts      # Sanitize URLs
│   │   │   └── number-format.pipe.ts # Format large numbers (1.2K likes)
│   │   │
│   │   ├── directives/
│   │   │   ├── click-outside.directive.ts # Close dropdowns on outside click
│   │   │   ├── autofocus.directive.ts     # Auto focus input
│   │   │   ├── lazyload.directive.ts      # Lazy load images
│   │   │   └── detect-scroll.directive.ts # Detect scroll for infinite load
│   │   │
│   │   ├── models/                   # Shared TypeScript interfaces
│   │   │   ├── user.model.ts
│   │   │   ├── post.model.ts
│   │   │   ├── comment.model.ts
│   │   │   ├── message.model.ts
│   │   │   └── api.model.ts
│   │   │
│   │   └── shared.module.ts          # Optional: export shared declarations
│   │
│   ├── features/                     # Feature modules (lazy-loaded)
│   │   ├── auth/                     # Authentication feature
│   │   │   ├── auth.routes.ts        # Child routes
│   │   │   ├── login/                # Login page component
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.css
│   │   │   ├── signup/               # Signup page component
│   │   │   │   ├── signup.component.ts
│   │   │   │   ├── signup.component.html
│   │   │   │   └── signup.component.css
│   │   │   └── password-reset/       # Password reset component
│   │   │
│   │   ├── feed/                     # Main feed feature
│   │   │   ├── feed.routes.ts        # Child routes
│   │   │   ├── feed-layout/          # Layout component
│   │   │   │   ├── feed-layout.component.ts
│   │   │   │   ├── feed-layout.component.html
│   │   │   │   └── feed-layout.component.css
│   │   │   ├── post-item/            # Individual post component
│   │   │   │   ├── post-item.component.ts
│   │   │   │   ├── post-item.component.html
│   │   │   │   └── post-item.component.css
│   │   │   ├── post-detail/          # Single post + comments view
│   │   │   │   ├── post-detail.component.ts
│   │   │   │   ├── post-detail.component.html
│   │   │   │   └── post-detail.component.css
│   │   │   ├── create-post/          # Post creation component
│   │   │   │   ├── create-post.component.ts
│   │   │   │   ├── create-post.component.html
│   │   │   │   └── create-post.component.css
│   │   │   └── services/
│   │   │       ├── feed.service.ts   # Feed data + signals
│   │   │       └── post.service.ts   # Post CRUD operations
│   │   │
│   │   ├── profile/                  # User profile feature
│   │   │   ├── profile.routes.ts     # Child routes
│   │   │   ├── profile-view/         # User profile display
│   │   │   │   ├── profile-view.component.ts
│   │   │   │   ├── profile-view.component.html
│   │   │   │   └── profile-view.component.css
│   │   │   ├── edit-profile/         # Profile edit page
│   │   │   │   ├── edit-profile.component.ts
│   │   │   │   ├── edit-profile.component.html
│   │   │   │   └── edit-profile.component.css
│   │   │   ├── followers/            # Followers list
│   │   │   │   ├── followers.component.ts
│   │   │   │   ├── followers.component.html
│   │   │   │   └── followers.component.css
│   │   │   ├── following/            # Following list
│   │   │   │   ├── following.component.ts
│   │   │   │   ├── following.component.html
│   │   │   │   └── following.component.css
│   │   │   └── services/
│   │   │       └── profile.service.ts # Profile data + signals
│   │   │
│   │   ├── messages/                 # Direct messaging feature
│   │   │   ├── messages.routes.ts    # Child routes
│   │   │   ├── inbox/                # Messages inbox/list
│   │   │   │   ├── inbox.component.ts
│   │   │   │   ├── inbox.component.html
│   │   │   │   └── inbox.component.css
│   │   │   ├── chat-room/            # Single chat room view
│   │   │   │   ├── chat-room.component.ts
│   │   │   │   ├── chat-room.component.html
│   │   │   │   └── chat-room.component.css
│   │   │   ├── chat-message/         # Individual message bubble
│   │   │   │   ├── chat-message.component.ts
│   │   │   │   ├── chat-message.component.html
│   │   │   │   └── chat-message.component.css
│   │   │   └── services/
│   │   │       └── messages.service.ts # Message operations + Socket.io
│   │   │
│   │   ├── search/                   # Search feature
│   │   │   ├── search.routes.ts      # Child routes
│   │   │   ├── search-page/          # Search results page
│   │   │   │   ├── search-page.component.ts
│   │   │   │   ├── search-page.component.html
│   │   │   │   └── search-page.component.css
│   │   │   └── services/
│   │   │       └── search.service.ts
│   │   │
│   │   ├── notifications/            # Notifications feature (optional)
│   │   │   ├── notifications.routes.ts
│   │   │   ├── notifications-page/
│   │   │   │   ├── notifications-page.component.ts
│   │   │   │   ├── notifications-page.component.html
│   │   │   │   └── notifications-page.component.css
│   │   │   └── services/
│   │   │       └── notifications.service.ts
│   │   │
│   │   └── layout/                   # Main layout wrapper
│   │       ├── header/               # Header/navbar component
│   │       ├── sidebar/              # Sidebar navigation component
│   │       ├── main-layout/          # Master layout container
│   │       └── footer/               # Footer component
│   │
│   ├── assets/                       # Static files
│   │   ├── images/
│   │   │   ├── logo.svg
│   │   │   ├── placeholder.png
│   │   │   └── icons/
│   │   ├── fonts/
│   │   └── animations/               # CSS animation files
│   │
│   └── environments/                 # Environment-specific configs
│       ├── environment.ts            # Development
│       └── environment.production.ts # Production
│
├── .env.local                        # Local environment (API URL, etc.)
├── .env.production                   # Production environment
├── .eslintrc.json                    # ESLint rules
├── angular.json                      # Angular CLI configuration
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── package.json                      # Dependencies & scripts
├── package-lock.json                 # Locked dependencies
└── README.md                         # Frontend documentation
```

---

# KEY ARCHITECTURAL PATTERNS

## Backend Patterns

### 1. Service Layer Pattern
```
Route → Controller → Service → Repository/ORM
```
- **Route**: HTTP method + path definition
- **Controller**: Request validation + response formatting
- **Service**: Business logic, external calls, data transformation
- **Repository**: ORM/database queries (Prisma abstracts this)

### 2. Error Handling
```
Custom Error Classes → Middleware Handler → Standard Response
```
- `AppError` (base), `ValidationError`, `AuthError`, `NotFoundError`
- Global middleware catches and formats errors
- Client receives consistent error responses

### 3. Middleware Chain
```
Logger → CORS → Body Parser → Auth → Validation → Route Handler
```

### 4. File Upload Flow
```
Route (multipart) → Multer Middleware → Storage Service → S3/CDN → Response
```

---

## Frontend Patterns

### 1. Smart/Dumb Components (Signals-based)
```
Smart (Container) Component
  ├─ Signal: currentUser
  ├─ Signal: postList
  └─ Calls: Service methods
        ↓
      Dumb Components (Presentational)
        └─ Receives: @Input data
        └─ Emits: @Output events
```

### 2. State Management with Signals
```typescript
// Service (Singleton)
export class FeedService {
  posts = signal<Post[]>([]);
  isLoading = signal(false);
  
  loadFeed() { /* updates signals */ }
}

// Component
export class FeedComponent {
  posts = inject(FeedService).posts; // Reactive, minimal re-renders
}
```

### 3. WebSocket Integration
```typescript
// Socket Service (Wraps Socket.io with Signals)
export class SocketService {
  messages = signal<Message[]>([]);
  
  subscribe() {
    socket.on('message:new', (msg) => {
      this.messages.update(msgs => [...msgs, msg]);
    });
  }
}
```

### 4. Lazy Loading & Route Guards
```typescript
// app.routes.ts
{
  path: 'feed',
  canActivate: [authGuard],
  loadComponent: () => import('./features/feed/feed-layout/feed-layout.component')
    .then(m => m.FeedLayoutComponent)
}
```

### 5. RxJS for Complex Async
```typescript
// Combining multiple streams
export class PostService {
  getPostWithComments(postId: string) {
    return combineLatest([
      this.http.get(`/api/posts/${postId}`),
      this.http.get(`/api/posts/${postId}/comments`)
    ]).pipe(
      map(([post, comments]) => ({ post, comments }))
    );
  }
}
```

---

# FILE NAMING CONVENTIONS

## Backend
- **Files**: `camelCase.ts` (e.g., `authMiddleware.ts`)
- **Classes**: `PascalCase` (e.g., `AuthService`)
- **Functions**: `camelCase` (e.g., `validateEmail()`)
- **Exports**: Named exports for services, default for routes

## Frontend
- **Files**: `kebab-case.component.ts` (e.g., `post-item.component.ts`)
- **Classes**: `PascalCase` (e.g., `PostItemComponent`)
- **Services**: `kebab-case.service.ts` (e.g., `feed.service.ts`)
- **Models**: `kebab-case.model.ts` (e.g., `post.model.ts`)

---

# DEPENDENCY NOTES

## Backend
```json
{
  "dependencies": {
    "express": "^4.18.0",
    "prisma": "^5.0.0",
    "@prisma/client": "^5.0.0",
    "socket.io": "^4.6.0",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.0",
    "multer": "^1.4.0",
    "zod": "^3.20.0",
    "dotenv": "^16.0.0",
    "cors": "^2.8.0",
    "express-rate-limit": "^6.7.0",
    "winston": "^3.8.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "ts-node": "^10.9.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "jest": "^29.0.0"
  }
}
```

## Frontend
```json
{
  "dependencies": {
    "@angular/core": "^17.0.0",
    "@angular/common": "^17.0.0",
    "@angular/router": "^17.0.0",
    "@angular/forms": "^17.0.0",
    "@angular/cdk": "^17.0.0",
    "socket.io-client": "^4.6.0",
    "rxjs": "^7.8.0",
    "tailwindcss": "^3.3.0"
  },
  "devDependencies": {
    "@angular-eslint/eslint-plugin": "^16.0.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "@angular/cli": "^17.0.0"
  }
}
```

---

# ENVIRONMENT VARIABLES TEMPLATE

## .env.local (Development)
```
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/instaclone_dev

# JWT
JWT_SECRET=your_super_secret_key_change_in_production
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_EXPIRY=15m

# File Upload
AWS_S3_BUCKET=instaclone-uploads
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1

# Socket.io
SOCKET_IO_SECRET=your_socket_secret

# API
API_PORT=3000
API_HOST=http://localhost:3000
FRONTEND_URL=http://localhost:4200

# Node
NODE_ENV=development
```

## .env.production
```
DATABASE_URL=postgresql://[prod_connection_string]
JWT_SECRET=[use_secrets_manager]
API_PORT=3000
FRONTEND_URL=https://yourdomain.com
NODE_ENV=production
```

---

# BUILD & RUN SCRIPTS

## Backend (package.json)
```json
{
  "scripts": {
    "dev": "ts-node src/main.ts",
    "build": "tsc",
    "start": "node dist/main.js",
    "db:migrate:dev": "prisma migrate dev",
    "db:migrate:deploy": "prisma migrate deploy",
    "db:seed": "ts-node prisma/seed.ts",
    "db:studio": "prisma studio",
    "lint": "eslint src --ext .ts",
    "format": "prettier --write src/",
    "test": "jest"
  }
}
```

## Frontend (package.json)
```json
{
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "build:prod": "ng build --configuration production",
    "lint": "ng lint",
    "test": "ng test",
    "e2e": "ng e2e"
  }
}
```

---

This is your complete production-grade architecture blueprint. All folders, files, and organizational patterns are defined for maximum scalability and maintainability.
