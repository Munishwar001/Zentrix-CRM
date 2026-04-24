# Docker Deployment Guide for Zentrix-CRM

## Overview
This guide covers deploying Zentrix-CRM using Docker, both locally and on Railway.

## Option 1: Local Docker Development

### Prerequisites
- Docker Desktop installed
- Docker Compose installed

### Quick Start with Docker Compose
```bash
# Build and start all services (app + PostgreSQL)
docker-compose up --build

# Run in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes (clean database)
docker-compose down -v
```

The application will be available at `http://localhost:8080`

### Build Docker Image Only
```bash
# Build the image
docker build -t zentrix-crm:latest .

# Run with external PostgreSQL
docker run -d \
  -p 8080:8080 \
  -e ASPNETCORE_ENVIRONMENT=Production \
  -e UsePostgreSQL=true \
  -e "ConnectionStrings__DefaultConnection=Host=your-db-host;Database=zentrix_crm;Username=postgres;Password=yourpassword" \
  --name zentrix-crm \
  zentrix-crm:latest
```

## Option 2: Railway with Docker

Railway can automatically detect and use your Dockerfile. You have two deployment options:

### Method A: Using Dockerfile (Recommended for Custom Builds)

1. **Update railway.toml** to use Docker:
```toml
[build]
builder = "DOCKERFILE"
dockerfilePath = "Dockerfile"

[deploy]
restartPolicyType = "ON_FAILURE"
restartPolicyMaxRetries = 10
```

2. **Deploy to Railway**:
   - Push code to GitHub
   - Railway will automatically use your Dockerfile
   - Add PostgreSQL database from Railway dashboard
   - Set environment variables (see below)

### Method B: Using Nixpacks (Current Setup)
- Railway uses Nixpacks by default (already configured)
- No Dockerfile needed
- Faster builds
- Recommended for standard .NET apps

### Railway Environment Variables (Both Methods)
```
ASPNETCORE_ENVIRONMENT=Production
UsePostgreSQL=true
ConnectionStrings__DefaultConnection=${{Postgres.DATABASE_URL}}
ASPNETCORE_URLS=http://0.0.0.0:$PORT
```

## Docker Commands Reference

### Build
```bash
# Build image
docker build -t zentrix-crm:latest .

# Build with specific tag
docker build -t zentrix-crm:v1.0.0 .

# Build without cache
docker build --no-cache -t zentrix-crm:latest .
```

### Run
```bash
# Run container
docker run -d -p 8080:8080 --name zentrix-crm zentrix-crm:latest

# Run with environment variables
docker run -d -p 8080:8080 \
  -e ASPNETCORE_ENVIRONMENT=Production \
  -e UsePostgreSQL=true \
  --name zentrix-crm \
  zentrix-crm:latest

# Run with volume mount (for development)
docker run -d -p 8080:8080 \
  -v $(pwd)/Zentrix-CRM:/app \
  --name zentrix-crm \
  zentrix-crm:latest
```

### Manage
```bash
# View logs
docker logs zentrix-crm
docker logs -f zentrix-crm  # Follow logs

# Stop container
docker stop zentrix-crm

# Start container
docker start zentrix-crm

# Remove container
docker rm zentrix-crm

# Remove image
docker rmi zentrix-crm:latest

# Execute command in running container
docker exec -it zentrix-crm bash

# View container stats
docker stats zentrix-crm
```

### Docker Compose Commands
```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# Rebuild and start
docker-compose up --build

# Stop services
docker-compose down

# View logs
docker-compose logs
docker-compose logs -f web  # Follow specific service

# Restart specific service
docker-compose restart web

# Scale service (if needed)
docker-compose up -d --scale web=3

# Execute command in service
docker-compose exec web bash
```

## Production Deployment Options

### 1. Railway (Easiest)
- **With Nixpacks** (Current): Automatic, no Docker knowledge needed
- **With Docker**: More control, custom configurations
- Automatic HTTPS, scaling, monitoring

### 2. Docker Hub + Any Cloud Provider
```bash
# Tag image
docker tag zentrix-crm:latest yourusername/zentrix-crm:latest

# Push to Docker Hub
docker push yourusername/zentrix-crm:latest

# Pull and run on server
docker pull yourusername/zentrix-crm:latest
docker run -d -p 8080:8080 yourusername/zentrix-crm:latest
```

### 3. Azure Container Instances
```bash
az container create \
  --resource-group myResourceGroup \
  --name zentrix-crm \
  --image yourusername/zentrix-crm:latest \
  --dns-name-label zentrix-crm \
  --ports 8080
```

### 4. AWS ECS/Fargate
- Push image to ECR
- Create ECS task definition
- Deploy to Fargate

### 5. Google Cloud Run
```bash
# Build and push
gcloud builds submit --tag gcr.io/PROJECT-ID/zentrix-crm

# Deploy
gcloud run deploy zentrix-crm \
  --image gcr.io/PROJECT-ID/zentrix-crm \
  --platform managed
```

## Troubleshooting

### Container Won't Start
```bash
# Check logs
docker logs zentrix-crm

# Check if port is already in use
netstat -ano | findstr :8080  # Windows
lsof -i :8080                 # Linux/Mac

# Inspect container
docker inspect zentrix-crm
```

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# Test database connection
docker-compose exec db psql -U postgres -d zentrix_crm

# View database logs
docker-compose logs db
```

### Build Failures
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check Dockerfile syntax
docker build --check .
```

### Performance Issues
```bash
# Check resource usage
docker stats

# Increase memory limit
docker run -m 512m zentrix-crm:latest

# Check disk space
docker system df
```

## Best Practices

### Security
- Don't hardcode secrets in Dockerfile
- Use environment variables for sensitive data
- Run as non-root user in production
- Keep base images updated
- Scan images for vulnerabilities: `docker scan zentrix-crm:latest`

### Optimization
- Use multi-stage builds (already implemented)
- Minimize layer count
- Use .dockerignore to exclude unnecessary files
- Cache dependencies properly

### Monitoring
- Use health checks
- Implement logging
- Monitor resource usage
- Set up alerts

## Which Deployment Method to Choose?

### Use Nixpacks (Current Setup) if:
- ✅ You want the simplest deployment
- ✅ Standard .NET application
- ✅ Don't need custom build steps
- ✅ Want faster builds

### Use Docker if:
- ✅ Need custom build configurations
- ✅ Want to deploy to multiple platforms
- ✅ Need specific runtime dependencies
- ✅ Want local development parity with production
- ✅ Need to run locally with Docker Compose

### Recommendation
**For Railway**: Stick with Nixpacks (current setup) - it's simpler and faster.

**For Local Development**: Use Docker Compose - gives you PostgreSQL locally.

**For Other Cloud Providers**: Use Docker - maximum portability.

## Support
- Docker Documentation: https://docs.docker.com
- Railway Docker Guide: https://docs.railway.app/deploy/dockerfiles
- ASP.NET Core Docker: https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/docker/
