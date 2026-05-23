# Contributing to Instagram Clone

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and inclusive. We're committed to providing a welcoming environment for all contributors.

## How to Contribute

### 1. Fork & Clone
```bash
git clone https://github.com/YOUR_USERNAME/insta-clone.git
cd insta-clone
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
# OR for bug fixes:
git checkout -b bugfix/your-bug-fix-name
```

### 3. Development Setup
```bash
# Backend
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..

# Start Docker services
docker-compose up -d

# Setup database
cd backend
npm run db:generate
npm run db:migrate:dev
cd ..
```

### 4. Make Your Changes

- Keep commits atomic and with clear messages
- Follow the existing code style and architecture
- Add comments for complex logic
- Update documentation if needed

#### Backend Changes
- Implement in `backend/src/`
- Add type definitions in `backend/src/types/`
- Update Prisma schema if database changes needed
- Create migration: `npm run db:migrate:dev`

#### Frontend Changes
- Implement in `frontend/src/app/`
- Use standalone components (Angular 17+)
- Use Angular Signals for state management
- Maintain component organization (features, core, shared)

### 5. Testing
```bash
# Backend
cd backend
npm run lint
npm test

# Frontend
cd frontend
npm run lint
npm test
```

### 6. Commit & Push
```bash
git add .
git commit -m "feat: Add feature description"
git push origin feature/your-feature-name
```

### 7. Create Pull Request
- Clear title describing the change
- Reference any related issues (#123)
- Describe what was changed and why
- Include testing instructions if applicable

## Project Structure

**Backend**:
```
backend/
├── src/
│   ├── controllers/   # Request handlers
│   ├── services/      # Business logic
│   ├── routes/        # API endpoints
│   ├── middlewares/   # Express middleware
│   ├── sockets/       # WebSocket handlers
│   └── types/         # TypeScript interfaces
└── prisma/            # Database schema
```

**Frontend**:
```
frontend/src/app/
├── core/              # Singleton services & guards
├── shared/            # Reusable components & utilities
├── features/          # Feature modules (lazy-loaded)
└── layout/            # Layout components
```

## Naming Conventions

### Branches
- `feature/feature-name` - New features
- `bugfix/bug-description` - Bug fixes
- `docs/documentation-update` - Documentation
- `refactor/refactoring-description` - Code refactoring

### Commits
```
feat: Add new feature
fix: Fix bug description
docs: Update documentation
style: Code style changes
refactor: Refactor code section
test: Add or update tests
chore: Maintenance tasks
```

### Code
- **Classes/Interfaces**: PascalCase (UserService, IUser)
- **Functions/Variables**: camelCase (getUserData, isAuthenticated)
- **Constants**: UPPER_SNAKE_CASE (API_PORT, MAX_RETRIES)
- **Component Files**: kebab-case (user-profile.component.ts)

## Code Style

### TypeScript
- Use strict mode (`"strict": true`)
- Add proper type annotations
- Use interfaces for object shapes
- Avoid `any` type

### Angular Components
- Use standalone components
- Use Angular Signals for state
- Keep components focused and small
- Use proper change detection strategy

### Express/Node.js
- Use async/await over callbacks
- Validate input with Zod
- Handle errors properly
- Add proper logging

## Pull Request Review Process

1. **Automated Checks**:
   - GitHub Actions runs linting, building, and tests
   - All checks must pass

2. **Code Review**:
   - At least one maintainer review
   - Address feedback and update PR

3. **Merge**:
   - Squash commits into main branch
   - Delete feature branch

## Reporting Issues

### Bug Reports
Include:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/logs if applicable
- Environment (OS, Node version, etc.)

### Feature Requests
Include:
- Clear description of the feature
- Use case and motivation
- Potential implementation approach
- Any related issues

## Questions?

- Open an issue with the `question` label
- Join our discussions
- Check existing documentation

## License

By contributing, you agree that your contributions will be licensed under the same MIT License as the project.

Thank you for contributing! 🎉
