# Railway Deployment Guide for Zentrix-CRM

## Prerequisites
- Railway account (sign up at https://railway.app)
- GitHub repository with your code

## Deployment Steps

### 1. Push Your Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit - Railway deployment ready"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Create a New Project on Railway
1. Go to https://railway.app/new
2. Click "Deploy from GitHub repo"
3. Select your Zentrix-CRM repository
4. Railway will automatically detect it as a .NET project

### 3. Add PostgreSQL Database
1. In your Railway project, click "+ New"
2. Select "Database" → "Add PostgreSQL"
3. Railway will automatically create a PostgreSQL database

### 4. Configure Environment Variables
In your Railway project settings, add the following environment variables:

**Required:**
- `ASPNETCORE_ENVIRONMENT` = `Production`
- `ConnectionStrings__DefaultConnection` = `${{Postgres.DATABASE_URL}}`
  (Railway will automatically replace this with your PostgreSQL connection string)

**Optional but Recommended:**
- `ASPNETCORE_URLS` = `http://0.0.0.0:$PORT`
  (Railway automatically provides the PORT variable)

### 5. Deploy
Railway will automatically deploy your application. The deployment process:
1. Builds the .NET application
2. Runs database migrations automatically
3. Starts the application

### 6. Access Your Application
Once deployed, Railway will provide you with a public URL (e.g., `https://your-app.up.railway.app`)

## Important Notes

### Database Migrations
- Migrations run automatically on startup in production
- The application uses PostgreSQL in production and SQL Server in development

### HTTPS Configuration
- Railway provides HTTPS automatically
- The app is configured to handle HTTPS redirection

### Email Configuration (Identity)
Currently, the app requires confirmed accounts. You have two options:

**Option 1: Disable Email Confirmation (for testing)**
Update `Program.cs`:
```csharp
builder.Services.AddDefaultIdentity<IdentityUser>(options => 
    options.SignIn.RequireConfirmedAccount = false)
```

**Option 2: Configure Email Service**
Add email service configuration in Railway environment variables:
- `EmailSettings__SmtpServer`
- `EmailSettings__SmtpPort`
- `EmailSettings__SmtpUsername`
- `EmailSettings__SmtpPassword`

### Monitoring
- View logs in Railway dashboard
- Monitor database usage
- Set up health checks if needed

## Troubleshooting

### Application Won't Start
- Check Railway logs for errors
- Verify DATABASE_URL is set correctly
- Ensure all environment variables are configured

### Database Connection Issues
- Verify PostgreSQL service is running
- Check connection string format
- Review migration logs

### Port Binding Issues
- Railway automatically assigns a PORT
- Ensure your app listens on `0.0.0.0:$PORT`

## Local Development vs Production

**Local (Development):**
- Uses SQL Server
- `UsePostgreSQL` = false
- Connection string in appsettings.json

**Railway (Production):**
- Uses PostgreSQL
- `UsePostgreSQL` = true
- Connection string from environment variable

## Updating Your Application
```bash
git add .
git commit -m "Your update message"
git push
```
Railway will automatically redeploy on push to main branch.

## Cost Considerations
- Railway offers a free tier with limitations
- PostgreSQL database usage counts toward your plan
- Monitor your usage in the Railway dashboard

## Support
- Railway Documentation: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
