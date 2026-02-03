# Development Log

## Step 1: Django Backend Foundation

### Files Created
1. `backend/requirements.txt`
2. `backend/Dockerfile`
3. `backend/docker-compose.yml`

### Commands Executed
```bash
cd backend

# Build and create Django project
docker-compose run --rm web django-admin startproject config .

# Create history app
docker-compose run --rm web python manage.py startapp history

# Start services
docker-compose up -d
```

### Configuration Changes
**settings.py:**
- Added to `INSTALLED_APPS`: `rest_framework`, `rest_framework_simplejwt`, `corsheaders`, `history`
- Added `corsheaders.middleware.CorsMiddleware` to `MIDDLEWARE`
- Changed `DATABASES` from SQLite to PostgreSQL (host: `db`, port: `5432`)
- Added `REST_FRAMEWORK` config with JWT authentication
- Added `SIMPLE_JWT` config (1h access, 7d refresh, rotation enabled)
- Added `CORS_ALLOWED_ORIGINS` for `localhost:5173`

### Verification
- Django responding on http://localhost:8000
- PostgreSQL running on port 5432
- No database connection errors
