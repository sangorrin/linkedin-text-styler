# LinkedIn Text Styler 🚀

A modern full-stack application for creating beautifully styled LinkedIn posts using Unicode fonts and emojis. Users can transform text into various Unicode styles, save drafts, and copy-paste directly to LinkedIn with perfect formatting preservation.

## ✨ Features

### Text Styling - 18 Unicode Fonts
Transform your text with:
- **Bold, Italic, Bold Italic**
- **Script, Bold Script**
- **Fraktur, Bold Fraktur**
- **Double-Struck**
- **Sans-Serif** (regular, bold, italic, bold italic)
- **Monospace**
- **Circled, Circled Negative**
- **Squared, Squared Negative**
- **Fullwidth**

### Quick Emoji Icons - 16 Options
🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱

### Draft Management
- Save styled content with custom names
- Load and edit saved drafts
- Delete unwanted drafts
- View creation timestamps
- Content preview in history list

### User Authentication
- Secure registration system
- JWT token-based authentication
- Auto-refresh tokens (no manual re-login)
- Persistent sessions across browser refreshes

### Copy to Clipboard
- One-click copy with visual feedback
- Perfect LinkedIn formatting preservation
- Works with all Unicode fonts and emojis
- Button states (disabled when empty, shows "✅ Copied!")

## 🏗️ Architecture

```
┌─────────────────────────────────┐
│   Vue 3 + TailwindCSS          │
│   Frontend (localhost:5173)     │
└────────────┬────────────────────┘
             │ REST API + JWT
             ▼
┌─────────────────────────────────┐
│   Django 5 + DRF               │
│   Backend (localhost:8000)      │
└────────────┬────────────────────┘
             │ SQL
             ▼
┌─────────────────────────────────┐
│   PostgreSQL 15 (Docker)        │
└─────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- **Docker & Docker Compose** - For backend and database
- **Node.js 16+** - For frontend development

### Launch in 2 Minutes

**Terminal 1 - Start Backend:**
```bash
cd backend
docker-compose up --build
```
Wait for: `Starting development server at http://0.0.0.0:8000/`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm install  # Only needed first time
npm run dev
```
Wait for: `Local: http://localhost:5173/`

**Browser:**
```
http://localhost:5173
```

### First Use
1. Register a new account at `/register`
2. Auto-login after registration
3. Start creating styled content!

## 📋 Usage

### Creating Styled Content
1. **Type** your text in the editor
2. **Select** the text you want to style
3. **Click** a font button to apply Unicode transformation
4. **Click** emoji buttons to insert at cursor position
5. **View** live preview of formatted output
6. **Character count** shown in preview pane

### Managing Drafts
1. **Save**: Click "Save Draft" and enter a name
2. **Load**: Click "Load" on any saved draft
3. **Delete**: Click "Delete" to remove a draft
4. **View**: See all drafts in right sidebar with timestamps

### Copying to LinkedIn
1. Create and style your content
2. Click "Copy to Clipboard"
3. See "✅ Copied!" confirmation
4. Open LinkedIn and create new post
5. Paste (Cmd/Ctrl+V)
6. All Unicode fonts and emojis render perfectly!

## 🛠️ Tech Stack

### Backend
- **Django 5.0** - Web framework
- **Django REST Framework 3.14** - API framework
- **djangorestframework-simplejwt 5.3** - JWT authentication
- **PostgreSQL 15** - Database
- **psycopg2-binary 2.9** - PostgreSQL adapter
- **django-cors-headers 4.3** - CORS handling
- **Docker** - Containerization

### Frontend
- **Vue 3.5** - JavaScript framework
- **Vite 7.2** - Build tool and dev server
- **TailwindCSS 3.4** - Utility-first CSS
- **Axios 1.13** - HTTP client
- **Vue Router 5.0** - Routing

## 📁 Project Structure

```
DJANGO_LINKEDIN/
├── backend/
│   ├── Dockerfile             # Django container config
│   ├── docker-compose.yml     # Orchestration config
│   ├── requirements.txt       # Python dependencies
│   ├── manage.py             # Django CLI
│   ├── config/               # Project settings
│   │   ├── settings.py       # Django configuration
│   │   ├── urls.py          # URL routing
│   │   ├── wsgi.py          # WSGI entry point
│   │   └── asgi.py          # ASGI entry point
│   └── history/              # Main Django app
│       ├── models.py         # History data model
│       ├── serializers.py    # DRF serializers
│       ├── views.py          # API views/viewsets
│       ├── urls.py           # App URL patterns
│       ├── auth_views.py     # Registration endpoint
│       ├── admin.py          # Admin interface
│       └── migrations/       # Database migrations
│
├── frontend/
│   ├── index.html           # Entry HTML
│   ├── package.json         # Node dependencies
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # TailwindCSS config
│   ├── postcss.config.js    # PostCSS config
│   └── src/
│       ├── main.js          # Vue app entry
│       ├── App.vue          # Root component
│       ├── style.css        # Global styles
│       ├── api/
│       │   └── client.js    # Axios client with JWT
│       ├── components/
│       │   ├── Editor.vue           # Main editor
│       │   ├── EditorToolbar.vue    # Editor controls
│       │   ├── FontToolbar.vue      # 18 font buttons
│       │   ├── IconToolbar.vue      # 16 emoji buttons
│       │   ├── StyleButtons.vue     # Style controls
│       │   ├── HistoryList.vue      # Draft list
│       │   ├── CopyButton.vue       # Copy functionality
│       │   └── AIAssistantModal.vue # AI modal
│       ├── views/
│       │   ├── EditorView.vue   # Main app view
│       │   ├── Login.vue        # Login page
│       │   └── Register.vue     # Registration page
│       ├── router/
│       │   └── index.js         # Vue Router config
│       └── utils/
│           ├── unicode.js       # Unicode transformations
│           └── clipboard.js     # Clipboard utilities
│
└── README.md                # This file
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register/         # Register new user
POST   /api/auth/token/            # Get JWT tokens (login)
POST   /api/auth/token/refresh/    # Refresh access token
```

### Draft Management (Protected)
```
GET    /api/history/               # List user's drafts
POST   /api/history/               # Create new draft
GET    /api/history/{id}/          # Get specific draft
PUT    /api/history/{id}/          # Update draft
DELETE /api/history/{id}/          # Delete draft
```

All history endpoints require JWT authentication via `Authorization: Bearer <token>` header.

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **Auto Token Refresh** - Seamless token renewal on expiration
- **User Data Isolation** - Backend filters to user-specific data
- **Password Hashing** - Django's built-in secure hashing
- **CORS Protection** - Configured for localhost:5173
- **CSRF Protection** - Django middleware enabled
- **LocalStorage JWT** - Acceptable for development-only project

### Token Lifetimes
- **Access Token**: 1 hour
- **Refresh Token**: 7 days (with rotation enabled)

## 🧪 Testing

### Quick Verification Test
1. Register new account
2. Type "Hello World" in editor
3. Select "Hello" and click **Bold** button
4. Verify text transforms to **𝐇𝐞𝐥𝐥𝐨**
5. Click 🚀 emoji button
6. Verify rocket appears at cursor
7. Click "Save Draft" and name it "Test"
8. Verify draft appears in sidebar
9. Click "Copy to Clipboard"
10. Verify "✅ Copied!" shows
11. Paste into text editor
12. Confirm Unicode formatting preserved

### Full Feature Test
- **Authentication**: Register, login, logout, token refresh
- **Editor**: Text selection, font application, emoji insertion
- **Drafts**: Save, load, delete operations
- **Copy**: Clipboard API, fallback, visual feedback
- **Responsive**: Desktop, tablet, mobile layouts
- **Error Handling**: Network errors, validation errors, empty states

## 🖥️ Development

### Local URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Django Admin**: http://localhost:8000/admin
- **DRF Browsable API**: http://localhost:8000/api/

### Database
- PostgreSQL 15 running in Docker
- Automatic migrations on startup
- Data persists in `postgres_data` volume
- Reset: `docker-compose down -v`

### Common Commands

**Backend:**
```bash
# View logs
docker-compose logs -f web

# Run migrations
docker-compose exec web python manage.py migrate

# Create superuser (for /admin)
docker-compose exec web python manage.py createsuperuser

# Django shell
docker-compose exec web python manage.py shell

# Stop services
docker-compose down

# Full reset
docker-compose down -v
docker-compose up --build
```

**Frontend:**
```bash
# Install dependencies
npm install

# Dev server with HMR
npm run dev

# Production build
npm run build

# Preview production
npm run preview

# Reinstall from scratch
rm -rf node_modules package-lock.json && npm install
```

## 🐛 Troubleshooting

### Backend Issues

**Won't Start:**
```bash
# Check Docker
docker ps

# View logs
docker-compose logs -f web

# Full reset
docker-compose down -v
docker-compose up --build
```

**Port 8000 in Use:**
```bash
# Kill process
lsof -i :8000 | tail -1 | awk '{print $2}' | xargs kill -9

# Or change port in docker-compose.yml
```

**Database Errors:**
```bash
# Reset database
docker-compose down -v
docker-compose up --build
```

### Frontend Issues

**Build Errors:**
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Port 5173 in Use:**
```bash
# Use different port
npm run dev -- --port 3000
```

**Fonts Not Styling:**
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Clear cache in DevTools
- Check browser console for errors

### API Issues

**CORS Errors:**
- Verify `CORS_ALLOWED_ORIGINS` in [config/settings.py](backend/config/settings.py#L88) includes `http://localhost:5173`
- Restart backend: `docker-compose restart web`

**401 Unauthorized:**
- Check token in localStorage (DevTools > Application > LocalStorage)
- Clear localStorage and login again
- Verify token not expired

**Token Issues:**
- Clear localStorage
- Refresh page
- Login again

## 📊 Project Metrics

| Metric | Count |
|--------|-------|
| Backend Components | 2 (Models, Views) |
| Frontend Components | 11 Vue components |
| API Endpoints | 8 endpoints |
| Unicode Fonts | 18 styles |
| Emoji Icons | 16 options |
| Total Files | 35+ files |
| Lines of Code | ~2000+ lines |

## 🎯 Implementation Summary

This project was built following a 7-step implementation plan:

1. **Django Backend Foundation** - Docker, PostgreSQL, Django REST Framework setup
2. **Models + Database** - History model with user relationship
3. **DRF API** - Complete REST API with JWT authentication
4. **Vue Frontend Foundation** - Vue 3, Vite, TailwindCSS, Axios client
5. **Editor Core** - Unicode font transformations, emoji insertion, live preview
6. **Authentication + History** - Login, register, draft CRUD operations
7. **Polish + Copy** - Clipboard integration, responsive UI, error handling

All features are fully implemented and tested.

## 🌟 Key Technical Implementations

### Unicode Font Transformation
- 18 mapping functions in [utils/unicode.js](frontend/src/utils/unicode.js)
- Character-by-character transformation
- Preserves non-alphabetic characters
- Real-time selection tracking

### JWT Authentication Flow
1. User logs in → receives access + refresh tokens
2. Tokens stored in localStorage
3. Axios interceptor adds access token to requests
4. On 401 error → auto-refresh using refresh token
5. Retry original request with new access token
6. On refresh failure → logout and redirect to login

### Clipboard Integration
- Modern Clipboard API with fallback
- Temporary textarea for older browsers
- Success animation and feedback
- Error handling with user messages

### Responsive Design
- Mobile-first TailwindCSS approach
- Responsive grid layouts
- Touch-friendly button sizes
- Adaptive navigation

## � Production Deployment (Fly.io)

This section covers deploying the LinkedIn Text Styler to production on [Fly.io](https://fly.io) with PostgreSQL.

### Prerequisites

1. **Fly.io Account**: Sign up at https://fly.io/app/sign-up
2. **Fly CLI**: Install flyctl
   ```bash
   # macOS
   brew install flyctl

   # Linux
   curl -L https://fly.io/install.sh | sh

   # Windows
   iwr https://fly.io/install.ps1 -useb | iex
   ```
3. **Login to Fly.io**:
   ```bash
   flyctl auth login
   ```

### Initial Setup (One-Time)

#### 1. Create PostgreSQL Database

```bash
# Create a PostgreSQL cluster (free tier)
flyctl postgres create --name linkedin-styler-db --region sjc

# Follow the prompts:
# - Configuration: Development - Single node, 1x shared CPU, 256MB RAM, 1GB disk (FREE)
# - Scale single node pg to zero after one hour? No
```

#### 2. Create Fly.io App

```bash
# Create the app
flyctl apps create linkedin-text-styler
```

#### 3. Attach PostgreSQL Database

```bash
# Attach the database to your app
flyctl postgres attach linkedin-styler-db --app linkedin-text-styler

# This automatically sets the DATABASE_URL secret
```

#### 4. Set Environment Secrets

```bash
# Generate a secure random secret key
openssl rand -base64 32

# Set secrets on Fly.io (replace SECRET_KEY with the output above)
flyctl secrets set \
  SECRET_KEY="secretkey" \
  DEBUG="True" \
  ALLOWED_HOSTS="linkedin-text-styler.fly.dev" \
  CORS_ALLOWED_ORIGINS="https://linkedin-text-styler.fly.dev" \
  CSRF_TRUSTED_ORIGINS="https://linkedin-text-styler.fly.dev" \
  --app linkedin-text-styler
```

**Note**: The frontend is served from the same domain, so CORS matches ALLOWED_HOSTS.

#### 5. Deploy

```bash
# Deploy your app (builds frontend + backend in one container)
cd ..
flyctl deploy

# Wait for deployment to complete (may take 2-3 minutes for first deploy)
# Visit: https://linkedin-text-styler.fly.dev/
```

The deployment will:
1. Build the Vue frontend (`npm run build`)
2. Install Python dependencies
3. Collect static files
4. Run database migrations
5. Start gunicorn server

#### 6. Verify Deployment

```bash
# Check app status
flyctl status

# View logs
flyctl logs

# Test the app
open https://linkedin-text-styler.fly.dev/
```

### Updating Your Deployment

#### Manual Deployment

```bash
# Deploy latest changes
flyctl deploy

# Force rebuild
flyctl deploy --force-rebuild
```

#### Automatic Deployment (GitHub Actions)

The repository includes [.github/workflows/fly-deploy.yaml](.github/workflows/fly-deploy.yaml) for automatic deployments.

**Setup:**

1. **Get your Fly.io API Token**:
   ```bash
   flyctl auth token
   ```

2. **Add to GitHub Secrets**:
   - Go to your GitHub repo → Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `FLY_API_TOKEN`
   - Value: (paste your token)

3. **Push to main branch**:
   ```bash
   git add .
   git commit -m "Deploy to Fly.io"
   git push origin main
   ```

The workflow automatically deploys on every push to `main` branch.

### Database Management

#### Run Migrations

```bash
# Migrations run automatically on deploy via release_command
# To run manually:
flyctl ssh console
python manage.py migrate
```

#### Create Superuser

```bash
flyctl ssh console
python manage.py createsuperuser
```

#### Access Django Admin

Visit: `https://linkedin-text-styler.fly.dev/admin/`

#### Database Console

```bash
# Connect to PostgreSQL
flyctl postgres connect -a linkedin-styler-db

# Run SQL commands
\dt  # List tables
\q   # Quit
```

### Monitoring & Debugging

#### View Logs

```bash
# Real-time logs
flyctl logs

# Historical logs
flyctl logs --limit 200
```

#### Check Status

```bash
flyctl status
flyctl info
```

#### SSH Access

```bash
flyctl ssh console
```

### Environment Variables Reference

Set these using `flyctl secrets set KEY="value"`:

**Required:**
- `SECRET_KEY` - Django secret key (generate with Python command above)
- `DEBUG` - Set to `False` in production
- `ALLOWED_HOSTS` - Your Fly.io domain (e.g., `linkedin-text-styler.fly.dev`)
- `DATABASE_URL` - Automatically set by Fly.io when database is attached

**Recommended:**
- `CORS_ALLOWED_ORIGINS` - Your app domain (same as ALLOWED_HOSTS since frontend is served from same VM)
- `CSRF_TRUSTED_ORIGINS` - Your Fly.io domain

**Optional (with defaults in settings.py):**
- Security settings (SSL, HSTS, cookies)
- JWT token lifetimes

### Cost Estimation

Fly.io pricing (as of 2026):
- **App VM**: Free tier (shared-cpu-1x, 256MB) available
- **Database**: FREE (unmanaged Postgres - Development configuration)
- **Bandwidth**: 100GB/month free

**Total: FREE** for development with unmanaged Postgres

### Troubleshooting

#### Database Connection Issues

```bash
# List postgres clusters
flyctl postgres list

# Verify DATABASE_URL is set
flyctl secrets list

# If needed, re-attach the database
flyctl postgres attach linkedin-styler-db
```

#### Static Files Not Loading

```bash
# Rebuild with static files
flyctl deploy --force-rebuild

# Verify whitenoise is installed
flyctl ssh console
pip list | grep whitenoise
```

#### App Won't Start

```bash
# Check logs
flyctl logs

# Common issues:
# - Missing environment variables
# - Database migration failures
# - Incorrect ALLOWED_HOSTS
```

#### 502 Bad Gateway

- Check if app is running: `flyctl status`
- View logs: `flyctl logs`
- Restart: `flyctl apps restart`

### Security Checklist

Before deploying to production:

- [ ] Generate new `SECRET_KEY` (don't use default)
- [ ] Set `DEBUG=False`
- [ ] Configure `ALLOWED_HOSTS` to your fly.dev domain only
- [ ] Set `CORS_ALLOWED_ORIGINS` to match your app URL
- [ ] Configure `CSRF_TRUSTED_ORIGINS` to match your app URL
- [ ] Verify health check endpoint works
- [ ] Test authentication flows on production
- [ ] Confirm frontend routes work (Vue Router)

### Maintenance

#### Update Dependencies

```baView Logs

```bash
# Real-time logs
flyctl logs

# Check last 200 lines
flyctl logs --limit 200
```

#### Update Dependencies

```bash
# Update requirements.txt or package.json
# Then redeploy
flyctl deploy
```

#### Restart App

```bash
flyctl apps restart
#### Backup Database

```bash
# List and manage backups
flyctl postgres backup list -a linkedin-styler-db
flyctl postgres backup create -a linkedin-styler-db
```

#### Delete App

```bash
# Delete app (careful!)
flyctl apps destroy linkedin-text-styler

# Delete database (careful!)
flyctl apps destroy linkedin-styler-db
```


---
## 🔮 Future Enhancement Ideas

- **Dark mode** toggle
- **More Unicode fonts** (outlined, italic serif, etc.)
- **Custom emoji picker** with search
- **Auto-save** drafts as you type
- **Search/filter** drafts by name or content
- **Export** to multiple formats (plain text, RTF, HTML)
- **Share** drafts with other users
- **Analytics** dashboard (usage stats)
- **PWA** support for offline use
- **Chrome extension** wrapper
- **Unit tests** (Jest for frontend, pytest for backend)
- **E2E tests** (Playwright/Cypress)
- **Rate limiting** for API endpoints
- **Email notifications** for saved drafts

## 📄 License

Development project - not intended for production deployment.

## 🙏 Acknowledgments

Built with:
- Vue 3 (Evan You and team)
- Django (Django Software Foundation)
- TailwindCSS (Tailwind Labs)
- PostgreSQL (PostgreSQL Global Development Group)

---

**Status**: ✅ Complete and ready to use

**Created**: 2026-02-03

**Last Updated**: 2026-02-08
