# Quick Start Guide - LinkedIn Text Styler

## 🚀 Get Running in 2 Minutes

### Terminal 1: Start Backend
```bash
cd backend
docker-compose up --build
```

Wait for output: `Starting development server at http://0.0.0.0:8000/`

### Terminal 2: Start Frontend
```bash
cd frontend
npm install  # Only needed first time
npm run dev
```

Wait for output: `Local: http://localhost:5173/`

### Open Browser
```
http://localhost:5173
```

---

## 📝 Quick Test

1. **Register**: Create account with any username/password
2. **Type**: Enter "Hello World" in editor
3. **Style**:
   - Select "Hello"
   - Click "Bold" button → text becomes 𝐇𝐞𝐥𝐥𝐨
4. **Insert Icon**:
   - Click 🚀 button → rocket appears
5. **Save**: Click "Save Draft" → enter name "Test Post"
6. **Copy**: Click "Copy to Clipboard" → paste anywhere
7. **Load**: Click "Load" on saved draft to restore

---

## 🔑 Access Points

| URL | Purpose |
|-----|---------|
| http://localhost:5173 | Main app (redirect to /login if not authenticated) |
| http://localhost:5173/login | Login page |
| http://localhost:5173/register | Registration page |
| http://localhost:5173/ | Editor (when authenticated) |
| http://localhost:8000 | Django API |
| http://localhost:8000/admin | Django admin (optional) |
| http://localhost:8000/api/ | API browsable interface |

---

## 🛠️ Common Commands

### Backend (Docker)
```bash
# View logs
docker-compose logs -f web

# Run migrations
docker-compose exec web python manage.py migrate

# Create superuser (for admin)
docker-compose exec web python manage.py createsuperuser

# Django shell
docker-compose exec web python manage.py shell

# Stop services
docker-compose down

# Reset everything
docker-compose down -v
docker-compose up --build
```

### Frontend (Node)
```bash
# Install dependencies
npm install

# Development server with HMR
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

---

## 📋 Feature Checklist

After starting the app, verify these work:

- [ ] **Authentication**
  - [ ] Can register new account
  - [ ] Can login with credentials
  - [ ] Redirects to editor after login
  - [ ] Logout button clears session

- [ ] **Text Editor**
  - [ ] Can type text
  - [ ] Text selection works
  - [ ] Font buttons transform selected text
  - [ ] Preview pane shows formatted text
  - [ ] Character count updates

- [ ] **Font Transformations** (select "Test" and click each)
  - [ ] Bold: **𝐓𝐞𝐬𝐭**
  - [ ] Italic: *𝑇𝑒𝑠𝑡*
  - [ ] Script: 𝒯𝑒𝑠𝑡
  - [ ] Monospace: 𝚃𝚎𝚜𝚝
  - [ ] Circled: Ⓣⓔⓢⓣ

- [ ] **Icon Insertion** (click each emoji)
  - [ ] 🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉
  - [ ] 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱

- [ ] **Draft Management**
  - [ ] Can save draft with name
  - [ ] Saved draft appears in right sidebar
  - [ ] Can load draft
  - [ ] Can delete draft
  - [ ] Drafts show creation date/time
  - [ ] Content preview shows first 100 chars

- [ ] **Copy Function**
  - [ ] Copy button works
  - [ ] Shows "✅ Copied!" feedback
  - [ ] Button disabled when empty
  - [ ] Paste into LinkedIn works

---

## ⚡ Performance Tips

- **First load slow?** Docker is building - wait 1-2 minutes
- **Fonts not styled?** Hard refresh browser (Cmd+Shift+R or Ctrl+Shift+R)
- **API errors?** Check backend logs: `docker-compose logs web`
- **Frontend slow?** Check Vite HMR connection in browser console

---

## 🆘 Troubleshooting

### "Cannot connect to backend"
```bash
# Ensure backend is running
docker-compose ps
# Should show 'web' and 'db' running
```

### "Port 5173 already in use"
```bash
npm run dev -- --port 3000  # Use different port
```

### "Port 8000 already in use"
```bash
# Kill process on port 8000
lsof -i :8000 | tail -1 | awk '{print $2}' | xargs kill -9
# Or use different port in docker-compose.yml
```

### "PostgreSQL connection error"
```bash
# Reset database
docker-compose down -v
docker-compose up --build
```

### "npm: command not found"
- Install Node.js from https://nodejs.org/ (LTS)
- Verify: `node --version` and `npm --version`

### "docker: command not found"
- Install Docker Desktop from https://www.docker.com/products/docker-desktop

---

## 📚 Key Files

- **Frontend App**: `frontend/src/App.vue`
- **Editor Component**: `frontend/src/components/Editor.vue`
- **Unicode Fonts**: `frontend/src/utils/unicode.js`
- **Django Settings**: `backend/config/settings.py`
- **History Model**: `backend/history/models.py`
- **API Endpoints**: `backend/history/urls.py`

---

## 🎓 Architecture

```
┌─────────────────────────────────┐
│     Browser (http:5173)         │
│  Vue 3 + TailwindCSS + Axios    │
└────────────┬────────────────────┘
             │ JWT Tokens
             ▼
┌─────────────────────────────────┐
│   Django API (http:8000)        │
│   REST Framework + Simplejwt    │
└────────────┬────────────────────┘
             │ SQL
             ▼
┌─────────────────────────────────┐
│    PostgreSQL Database          │
│   (Running in Docker)           │
└─────────────────────────────────┘
```

---

## ✅ All Set!

Your LinkedIn Text Styler is ready to use. Start creating beautifully styled posts! 🎨✨
