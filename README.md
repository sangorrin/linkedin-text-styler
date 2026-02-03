# LinkedIn Text Styler 🚀

A modern web application for styling text with Unicode fonts and emojis for LinkedIn posts. Users can create beautifully formatted content, save drafts, and copy-paste directly to LinkedIn.

## Features

✨ **18 Unicode Fonts**
- Bold, Italic, Bold Italic
- Script, Bold Script
- Fraktur, Bold Fraktur
- Double-Struck
- Sans-Serif (4 variants)
- Monospace
- Circled, Circled Negative
- Squared, Squared Negative
- Fullwidth

🎨 **16 Emoji Icons**
- 🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱

📝 **Draft Management**
- Save drafts with custom names
- Load and edit existing drafts
- Delete drafts
- View draft history with timestamps

🔐 **User Authentication**
- Register new account
- Secure JWT token-based authentication
- Auto-refresh tokens
- Persistent sessions

📋 **Copy to Clipboard**
- One-click copy to clipboard
- Ready for pasting into LinkedIn
- All Unicode and emoji preserved

## Tech Stack

**Backend:**
- Django 5.0
- Django REST Framework
- Django REST Framework SimpleJWT
- PostgreSQL 15
- Docker & Docker Compose

**Frontend:**
- Vue 3
- Vite
- TailwindCSS
- Axios
- Vue Router

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 16+ (for frontend development)

### Running the Application

#### 1. Start the Backend

```bash
cd backend
docker-compose up --build
```

This will:
- Start PostgreSQL database
- Build and run Django development server
- Create database schema automatically
- Available at http://localhost:8000

#### 2. Start the Frontend (in a new terminal)

```bash
cd frontend
npm install
npm run dev
```

This will:
- Install dependencies
- Start Vite development server
- Enable hot module replacement
- Available at http://localhost:5173

### First Time Setup

1. **Create Django admin user** (optional, for /admin):
```bash
cd backend
docker-compose exec web python manage.py createsuperuser
```

2. **Run migrations** (should run automatically):
```bash
docker-compose exec web python manage.py migrate
```

## Usage

1. **Register Account**
   - Go to http://localhost:5173/register
   - Create new account with username, email, and password
   - Auto-login after registration

2. **Create Styled Text**
   - Type in the editor
   - Select text and click font buttons to apply Unicode styling
   - Click emoji buttons to insert icons at cursor position
   - View formatted output in preview pane

3. **Save Drafts**
   - Click "Save Draft"
   - Enter a name for the draft
   - View all saved drafts in the right sidebar

4. **Copy to LinkedIn**
   - Click "Copy to Clipboard"
   - Go to LinkedIn
   - Create new post
   - Paste (Cmd/Ctrl+V)
   - All formatting and emojis render correctly

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/token/` - Get JWT tokens
- `POST /api/auth/token/refresh/` - Refresh access token

### History (Drafts)
- `GET /api/history/` - List all drafts
- `POST /api/history/` - Create new draft
- `GET /api/history/{id}/` - Retrieve specific draft
- `PUT /api/history/{id}/` - Update draft
- `DELETE /api/history/{id}/` - Delete draft

## Project Structure

```
.
├── backend/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── requirements.txt
│   ├── manage.py
│   ├── config/              # Django settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── history/             # Main app
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       ├── auth_views.py
│       └── migrations/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── main.js
│       ├── App.vue
│       ├── style.css
│       ├── api/
│       │   └── client.js    # Axios configuration
│       ├── components/
│       │   ├── Editor.vue
│       │   ├── FontToolbar.vue
│       │   ├── IconToolbar.vue
│       │   ├── HistoryList.vue
│       │   └── CopyButton.vue
│       ├── views/
│       │   ├── Login.vue
│       │   ├── Register.vue
│       │   └── EditorView.vue
│       ├── utils/
│       │   ├── unicode.js
│       │   └── clipboard.js
│       └── router/
│           └── index.js
├── PLAN.md                  # Implementation plan
└── README.md               # This file
```

## Development Notes

### Local Development URLs
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Django Admin: http://localhost:8000/admin
- API Browsable: http://localhost:8000/api/

### Database
- PostgreSQL running in Docker container
- Automatic schema creation via Django migrations
- Data persists in Docker volume `postgres_data`

### Authentication Flow
1. User registers or logs in
2. JWT access token stored in localStorage
3. Access token automatically added to all API requests
4. On token expiration (401), refresh token is used to get new access token
5. If refresh fails, user is logged out and redirected to login

### Token Expiration
- Access Token: 1 hour
- Refresh Token: 7 days

### Styling
- TailwindCSS for responsive design
- Forms plugin for input styling
- Custom CSS only where necessary

## Troubleshooting

### Backend Won't Start
```bash
# Check Docker is running
docker ps

# View logs
cd backend && docker-compose logs -f web

# Reset Docker (careful!)
docker-compose down -v
docker-compose up --build
```

### Frontend Build Errors
```bash
# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
- Ensure CORS_ALLOWED_ORIGINS in settings.py includes http://localhost:5173
- Restart Django: `docker-compose restart web`

### Token Issues
- Clear localStorage: Open DevTools > Application > LocalStorage > Clear
- Refresh page
- Login again

## Future Enhancements

- Dark mode toggle
- More Unicode font styles
- Custom icon uploads
- Draft auto-save
- Search/filter history
- Export to other platforms
- Rate limiting
- Usage analytics
- PWA capabilities
- Chrome extension

## License

Development project - no production deployment planned.
