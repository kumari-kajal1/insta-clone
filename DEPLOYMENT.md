# Deployment Guide

This guide covers deploying the Instagram Clone to production environments.

## Deployment Checklist

- [ ] Environment variables configured for production
- [ ] Database backups configured
- [ ] SSL/TLS certificates obtained
- [ ] Docker images built and tested
- [ ] CI/CD pipeline passing
- [ ] Security audit completed
- [ ] Performance tested under load

## Local Development (Docker)

Already set up via `docker-compose.yml` with PostgreSQL running locally.

## Production Deployment

### Option 1: Docker (Recommended)

#### Build Docker Images

```bash
# Backend
docker build -f backend/Dockerfile -t instaclone-backend:latest ./backend

# Frontend
docker build -f frontend/Dockerfile -t instaclone-frontend:latest ./frontend
```

#### Create Dockerfile for Backend

```dockerfile
# backend/Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]
```

#### Create Dockerfile for Frontend

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/insta-clone /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Option 2: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:standard-0

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Option 3: AWS (EC2 + RDS)

#### EC2 Setup
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Install dependencies
sudo apt update
sudo apt install nodejs npm postgresql-client

# Clone repository
git clone https://github.com/YOUR_USERNAME/insta-clone.git
cd insta-clone

# Install packages
npm install
```

#### Environment Variables
Create `.env` file with:
```env
DATABASE_URL=postgresql://user:password@rds-endpoint:5432/instaclone
JWT_SECRET=production_secret
NODE_ENV=production
API_HOST=https://api.yourdomain.com
FRONTEND_URL=https://yourdomain.com
```

#### Start Services
```bash
# Backend (using PM2 for process management)
npm install -g pm2
pm2 start dist/main.js --name instaclone-backend
pm2 startup
pm2 save

# Frontend (using Nginx)
sudo apt install nginx
# Configure Nginx as reverse proxy
sudo systemctl start nginx
```

### Option 4: Vercel + AWS RDS (Recommended for Full-Stack)

**Vercel** for frontend, **AWS RDS** for database, **AWS EC2** for backend.

#### Vercel Frontend Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Connect to Git for auto-deploys
vercel git connect
```

#### Backend on AWS Lambda (Optional)
Use Serverless Framework to deploy Express app.

## Environment Variables for Production

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/instaclone_prod

# Authentication
JWT_SECRET=generate_random_secret_here
JWT_REFRESH_SECRET=generate_random_secret_here
NODE_ENV=production

# URLs
API_HOST=https://api.yourdomain.com
FRONTEND_URL=https://yourdomain.com

# AWS S3 (File uploads)
AWS_S3_BUCKET=instaclone-prod
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1

# Security
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_WINDOW_MS=900000

# Socket.io
SOCKET_IO_SECRET=generate_random_secret
```

## Security Best Practices

1. **Environment Variables**: Never commit secrets. Use `.env` files ignored by Git.
2. **SSL/TLS**: Always use HTTPS in production.
3. **Database**: Use strong passwords, enable encryption at rest.
4. **CORS**: Configure proper CORS origins.
5. **Rate Limiting**: Enable rate limiting on API endpoints.
6. **Helmet.js**: Add security headers via Helmet middleware.
7. **Dependency Updates**: Regularly update dependencies (`npm audit fix`).
8. **Database Backups**: Set up automated daily backups.

## Monitoring & Logging

### Application Logs
```bash
# Backend (PM2)
pm2 logs instaclone-backend

# Frontend (Nginx)
tail -f /var/log/nginx/access.log
```

### Monitoring Tools
- **PM2 Monitoring**: `pm2 monit`
- **AWS CloudWatch**: Monitor EC2 and RDS
- **Sentry**: Error tracking (optional)
- **New Relic**: Performance monitoring (optional)

## Database Migrations in Production

```bash
# Run migrations safely
npx prisma migrate deploy

# Check migration status
npx prisma migrate status

# Manual rollback (if needed)
npx prisma migrate resolve --rolled-back migration_name
```

## Scaling

### Horizontal Scaling
- Run multiple backend instances behind a load balancer (Nginx, HAProxy)
- Use Redis for session management
- Configure Socket.io with Redis adapter for multiple instances

### Vertical Scaling
- Upgrade database instance tier
- Increase server CPU/RAM allocation
- Optimize indexes for heavy queries

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql -h your-host -U user -d database -c "SELECT 1"
```

### Memory Issues
```bash
# Increase Node.js memory
NODE_OPTIONS=--max-old-space-size=2048 npm start
```

### SSL Certificate Renewal
```bash
# Using Let's Encrypt with Certbot
sudo certbot renew
```

## Support

For deployment issues, refer to:
- [Express.js Deployment Guide](https://expressjs.com/en/advanced/best-practice-security.html)
- [Angular Production Build Guide](https://angular.io/guide/build)
- [Prisma Deployment](https://www.prisma.io/docs/guides/deployment)
