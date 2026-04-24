# Zentrix-CRM

ASP.NET Core CRM application with Identity authentication, ready for Railway deployment.

## Features
- ASP.NET Core 10.0
- Identity authentication with user management
- PostgreSQL support for production (Railway)
- SQL Server support for local development
- Automatic database migrations on Railway

## Quick Start - Local Development

### Option 1: Using .NET CLI
**Prerequisites:**
- .NET 10.0 SDK
- SQL Server or SQL Server LocalDB

```bash
cd Zentrix-CRM
dotnet restore
dotnet ef database update
dotnet run
```

The application will be available at `https://localhost:5001`

### Option 2: Using Docker Compose (Recommended)
**Prerequisites:**
- Docker Desktop

```bash
docker-compose up --build
```

The application will be available at `http://localhost:8080`
This includes PostgreSQL database automatically!

## Deploy to Railway

### Quick Deploy
1. Push your code to GitHub
2. Go to [Railway](https://railway.app/new)
3. Click "Deploy from GitHub repo"
4. Select this repository
5. Add PostgreSQL database from Railway dashboard
6. Set environment variables:
   - `ASPNETCORE_ENVIRONMENT` = `Production`
   - `ConnectionStrings__DefaultConnection` = `${{Postgres.DATABASE_URL}}`

### Detailed Instructions
- **Railway Deployment**: See [RAILWAY_DEPLOYMENT.md](RAILWAY_DEPLOYMENT.md)
- **Docker Deployment**: See [DOCKER_DEPLOYMENT.md](DOCKER_DEPLOYMENT.md)

## Configuration

### Database
- **Development**: Uses SQL Server (configured in `appsettings.json`)
- **Production**: Uses PostgreSQL (configured via environment variables)

### Environment Variables (Railway)
```
ASPNETCORE_ENVIRONMENT=Production
ConnectionStrings__DefaultConnection=${{Postgres.DATABASE_URL}}
```

## Project Structure
```
Zentrix-CRM/
├── Areas/Identity/     # Identity UI pages
├── Controllers/        # MVC Controllers
├── Data/              # DbContext and Migrations
├── Models/            # Data models
├── Views/             # Razor views
└── wwwroot/           # Static files
```

## Technologies
- ASP.NET Core 10.0
- Entity Framework Core 10.0
- ASP.NET Core Identity
- PostgreSQL (Production)
- SQL Server (Development)
- Docker & Docker Compose support

## Deployment Options
1. **Railway** (Recommended for beginners)
   - Nixpacks (automatic, no Docker needed)
   - Docker (custom builds)
   
2. **Docker** (Local development & any cloud)
   - Docker Compose for local development
   - Dockerfile for production deployment
   
3. **Other Cloud Providers**
   - Azure Container Instances
   - AWS ECS/Fargate
   - Google Cloud Run
   - Any Docker-compatible platform

## License
[Your License Here]
