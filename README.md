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
