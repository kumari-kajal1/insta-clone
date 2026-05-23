# Instagram Clone - Production-Grade Architecture

## Technical Stack

### Frontend
- **Framework**: Angular (v17+) with Standalone Components
- **Language**: TypeScript
- **State Management**: Signals (Angular 16+)
- **Async Operations**: RxJS
- **HTTP**: HttpClient with Interceptors
- **Styling**: Tailwind CSS
- **Routing**: Angular Router with lazy loading via `loadComponent`
- **Real-Time**: Socket.io Client

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL/MySQL
- **ORM**: Prisma
- **Real-Time**: Socket.io Server
- **File Upload**: Multer
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: Zod/joi

### Database
- PostgreSQL (recommended for production)
- Prisma ORM for type-safe database access

---

## Core Entity Relationships & Schema

### Users Table
```
- Primary key: id (UUID)
- Unique: email, username
- Fields: firstName, lastName, bio, profilePicture URL, isPrivate, createdAt, updatedAt
- Indexes: email (unique), username (unique), createdAt
```

### Posts Table
```
- Primary key: id (UUID)
- Foreign key: authorId (users.id) - cascade delete
- Fields: caption, imageUrl, videoUrl, location, createdAt, updatedAt
- Indexes: authorId, createdAt (for feed queries)
```

### Comments Table
```
- Primary key: id (UUID)
- Foreign keys: postId (posts.id) cascade delete, authorId (users.id) cascade delete
- Optional: parentCommentId (self-join for nested replies)
- Fields: content, createdAt, updatedAt
- Indexes: postId, authorId, parentCommentId (for nested queries)
```

### Likes Table
```
- Primary key: composite (userId, postId) - UNIQUE constraint
- Foreign keys: userId (users.id) cascade delete, postId (posts.id) cascade delete
- Fields: createdAt
- Indexes: postId (for quick count), userId
```

### Follows Table (Self-Referencing)
```
- Primary key: composite (followerId, followingId) - UNIQUE constraint
- Foreign keys: followerId (users.id), followingId (users.id) - both cascade delete
- Fields: createdAt
- Indexes: followerId, followingId (for friend suggestions)
```

### Hashtags Table
```
- Primary key: id (UUID)
- Unique: tag
- Fields: tag, createdAt
- Indexes: tag (unique)
```

### PostHashtags Table (Junction)
```
- Primary key: composite (postId, hashtagId)
- Foreign keys: postId (posts.id) cascade delete, hashtagId (hashtags.id) cascade delete
- Indexes: postId, hashtagId
```

### MessageRooms Table
```
- Primary key: id (UUID)
- Composite unique: (user1Id, user2Id) normalized (smaller ID first)
- Foreign keys: user1Id (users.id), user2Id (users.id)
- Fields: createdAt, updatedAt
- Indexes: user1Id, user2Id
```

### Messages Table
```
- Primary key: id (UUID)
- Foreign keys: roomId (messageRooms.id) cascade delete, senderId (users.id)
- Fields: content, isRead, createdAt
- Indexes: roomId, senderId, isRead (for unread counts), createdAt
```

---

## Performance Optimization Strategy

### Database Indexes
- **Timeline Feed**: (authorId, createdAt DESC) - for fast followed posts retrieval
- **User Profiles**: (id, username) - unique lookup
- **Like Prevention**: (userId, postId) - unique constraint prevents duplicates
- **Comment Queries**: (postId, createdAt DESC)
- **Messaging**: (roomId, createdAt DESC) for sorted messages
- **Unread Messages**: (senderId, isRead, createdAt)

### Query Optimization
- **Pagination**: Cursor-based using `id` or `createdAt` timestamp
- **N+1 Prevention**: GraphQL-like select strategy or include relations strategically
- **Denormalization**: Consider caching post/comment counts via triggers or background jobs

---

## Security Considerations

1. **JWT Tokens**: Refresh tokens stored in httpOnly cookies
2. **Password Security**: Bcryptjs with salt rounds = 12
3. **File Upload Security**: Whitelist MIME types, sanitize filenames, store in secure CDN
4. **Rate Limiting**: Implement on auth endpoints (5 attempts/15 min)
5. **CORS**: Strict origin validation
6. **SQL Injection**: Prisma provides parameterized queries by default
7. **XSS Protection**: Angular's built-in XSS protections
8. **WebSocket Security**: Validate user ownership before message delivery

---

## Real-Time Architecture (Socket.io)

### WebSocket Events
- **Direct Messages**:
  - `message:send` → broadcast to recipient in room
  - `message:read` → update isRead status
  - `typing:start` / `typing:stop` → UI feedback

- **Notifications**:
  - `like:added` → to post author
  - `comment:added` → to post author and comment thread followers
  - `follow:added` → to followed user

- **Live Updates**:
  - Join room upon auth: `user:{userId}` for personal notifications
  - Room-specific: `post:{postId}` for live comments/likes

---

## State Management Strategy

### Frontend (Signals + RxJS)
- **Global Signals**: Current user, authenticated state
- **Feature Signals**: Post feed items, message threads
- **RxJS Subjects**: For cross-component communication (likes, new comments)
- **OnPush Detection**: Default change detection strategy for performance

### Backend (Optional Caching)
- **Redis Cache** (optional):
  - Active user session tokens
  - Feed cache (short TTL: 5 min)
  - Top trending hashtags

---

## API Design Principles

### RESTful Conventions
- `POST /api/auth/signup` → Create account
- `POST /api/auth/login` → Login
- `GET /api/posts/feed` → Paginated feed (query: `cursor`, `limit`)
- `POST /api/posts` → Create post
- `GET /api/posts/:id` → Fetch post with comments/likes
- `POST /api/posts/:id/like` → Like post
- `DELETE /api/posts/:id/like` → Unlike post
- `POST /api/posts/:id/comments` → Add comment
- `GET /api/users/:id` → User profile
- `POST /api/users/:id/follow` → Follow user
- `GET /api/messages/rooms` → List conversations
- `GET /api/messages/rooms/:roomId` → Get messages in room

### Request/Response Format
```
Success Response:
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}

Error Response:
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [ ... ]
  }
}
```

---

## Deployment Strategy

### Backend
- **Docker**: Containerized Node.js app
- **Environment**: Docker Compose for local dev, Kubernetes for production
- **Database Migrations**: Prisma migrations (version controlled)
- **Environment Variables**: .env.local, .env.production

### Frontend
- **Build**: Angular standalone components enable smaller bundle sizes
- **CDN**: Serve static assets from CDN (CloudFront/Cloudflare)
- **PWA**: Optional service worker for offline support

---

## Development Workflow

1. **Git Flow**: Feature branches → Pull requests → Main
2. **Pre-commit Hooks**: Prettier, ESLint, type checks
3. **Testing**: Jest (backend), Jasmine (frontend)
4. **CI/CD**: GitHub Actions for automated builds/deploys
5. **Documentation**: OpenAPI/Swagger for API docs
