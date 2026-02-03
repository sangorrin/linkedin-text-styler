# LinkedIn Text Styler - Implementation Plan
*Local Docker development - Vue 3 + Django DRF + PostgreSQL*

## 🎯 Project Overview
Visual editor for LinkedIn posts. Users type text, highlight sections, apply 18 Unicode fonts from toolbar, insert 16 icons via cursor placement, save named drafts to personal history, copy-paste ready for LinkedIn. Retention through named personal library.

## ✨ Core Features
- Live preview editor with contenteditable textarea
- 18 Unicode fonts accessible via toolbar buttons (bold, gothic, script, monospace, circled, etc.)
- 16 selectable emoji icons via toolbar: 🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱
- Named saves to user history ("Job Post 1", "CV Summary", "Twitter Bio")
- Load/reuse personal drafts from history
- One-click copy button for LinkedIn paste

## 🛠 Tech Stack

**Frontend:** Vue 3 + TailwindCSS + Axios for API calls (localhost:5173)
**Backend:** Django 5 + Django REST Framework + PostgreSQL 15 (localhost:8000)
**Local Development:** Docker Compose orchestrating Django + Postgres (official image)
**Authentication:** JWT (djangorestframework-simplejwt) - Access/Refresh tokens with timestamps
**Deployment:** Development only - no production deployment planned

## 📐 System Architecture

### Backend Structure
```
backend/
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── manage.py
├── config/                    # Django project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── history/                   # Main app
    ├── models.py             # History model
    ├── serializers.py        # DRF serializers
    ├── views.py              # DRF ViewSets
    ├── urls.py               # API routes
    └── migrations/
```

### Frontend Structure
```
frontend/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── index.html
└── src/
    ├── main.js
    ├── App.vue
    ├── api/
    │   └── client.js         # Axios configuration
    ├── components/
    │   ├── Editor.vue        # Main editor component
    │   ├── FontToolbar.vue   # 18 font buttons
    │   ├── IconToolbar.vue   # 16 icon buttons
    │   ├── HistoryList.vue   # Saved drafts list
    │   └── CopyButton.vue    # Copy to clipboard
    ├── views/
    │   ├── Login.vue
    │   ├── Register.vue
    │   └── EditorView.vue    # Main app view
    └── utils/
        ├── unicode.js        # Unicode font mappings
        └── clipboard.js      # Copy functionality
```

### Data Model
```python
# User Model
- Using Django's built-in User model (django.contrib.auth.models.User)
- No custom extensions needed

# History Model
- id (AutoField, PK)
- user (ForeignKey to User, on_delete=CASCADE)
- name (CharField, max_length=100) # e.g. "Job Post 1"
- content (TextField)              # Styled text with Unicode
- created_at (DateTimeField, auto_now_add)
- updated_at (DateTimeField, auto_now)
```

### API Endpoints
```
POST   /api/auth/register/         # Create new user
POST   /api/auth/token/            # Get JWT access + refresh tokens
POST   /api/auth/token/refresh/    # Refresh access token
POST   /api/auth/logout/           # Blacklist refresh token (optional)
GET    /api/history/               # List user's drafts
POST   /api/history/               # Create new draft
GET    /api/history/{id}/          # Retrieve specific draft
PUT    /api/history/{id}/          # Update draft
DELETE /api/history/{id}/          # Delete draft
```

## 📋 Build Steps (Independent Verification)

### Step 1: Django Backend Foundation
**Objective:** Set up Django project with Docker and database connectivity

**Tasks:**
- Create project directory structure
- Initialize Django project with `django-admin startproject config .`
- Create `history` app with `python manage.py startapp history`
- Write `docker-compose.yml` with Django and PostgreSQL services
- Write `Dockerfile` for Django container (Python 3.11-slim base)
- Create `requirements.txt`:
  ```
  Django==5.0
  djangorestframework==3.14
  djangorestframework-simplejwt==5.3
  psycopg2-binary==2.9
  django-cors-headers==4.3
  python-decouple==3.8
  ```
- Configure `settings.py`:
  - Add PostgreSQL database configuration
  - Add `rest_framework`, `rest_framework_simplejwt`, `corsheaders`, `history` to INSTALLED_APPS
  - Configure CORS for Vue frontend (localhost:5173)
  - Set up DRF authentication:
    ```python
    REST_FRAMEWORK = {
        'DEFAULT_AUTHENTICATION_CLASSES': (
            'rest_framework_simplejwt.authentication.JWTAuthentication',
        ),
        'DEFAULT_PERMISSION_CLASSES': (
            'rest_framework.permissions.IsAuthenticated',
        ),
    }
    # JWT Settings
    from datetime import timedelta
    SIMPLE_JWT = {
        'ACCESS_TOKEN_LIFETIME': timedelta(hours=1),
        'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
        'ROTATE_REFRESH_TOKENS': True,
        'BLACKLIST_AFTER_ROTATION': False,
    }
    ```

**Verification:**
- Run `docker-compose up --build`
- Navigate to http://localhost:8000
- Confirm Django welcome page loads
- Check Docker logs show no database connection errors
- Confirm PostgreSQL container is running and accessible

---

### Step 2: Models + Database Setup
**Objective:** Define data model and initialize database

**Tasks:**
- Define History model in `history/models.py`:
  - user (ForeignKey to User)
  - name (CharField)
  - content (TextField)
  - created_at, updated_at (DateTimeField)
- Register History model in `history/admin.py`
- Run migrations: `docker-compose exec web python manage.py makemigrations`
- Apply migrations: `docker-compose exec web python manage.py migrate`
- Create superuser: `docker-compose exec web python manage.py createsuperuser`

**Verification:**
- Navigate to http://localhost:8000/admin
- Login with superuser credentials
- Confirm History model appears in admin interface
- Create a test History entry manually through admin
- Verify fields display correctly

---

### Step 3: DRF API Implementation
**Objective:** Build complete REST API for history management

**Tasks:**
- Create `history/serializers.py`:
  - HistorySerializer with all fields
  - User auto-assignment on create
  - Read-only user field
- Create `history/views.py`:
  - HistoryViewSet extending ModelViewSet
  - Override get_queryset to filter by request.user
  - Override perform_create to assign current user
- Create `history/urls.py` with DRF router
- Update `config/urls.py` to include:
  - History URLs at `/api/history/`
  - JWT endpoints from simplejwt:
    ```python
    from rest_framework_simplejwt.views import (
        TokenObtainPairView,
        TokenRefreshView,
    )

    urlpatterns = [
        path('admin/', admin.site.urls),
        path('api/auth/token/', TokenObtainPairView.as_view()),
        path('api/auth/token/refresh/', TokenRefreshView.as_view()),
        path('api/', include('history.urls')),
    ]
    ```
- Settings already configured in Step 1 (JWT authentication)

**Verification:**
- Navigate to http://localhost:8000/api/
- Confirm DRF browsable API interface loads
- Verify `/api/history/` endpoint is listed
- Test authentication required (401 without token)
- Use curl or Postman to get JWT:
  ```bash
  curl -X POST http://localhost:8000/api/auth/token/ \
    -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"yourpassword"}'
  ```
- Create test history entry with JWT in Authorization header
- Confirm only user's own entries are visible

---

### Step 4: Vue Frontend Foundation
**Objective:** Initialize Vue 3 project with styling and HTTP client

**Tasks:**
- Create `frontend/` directory
- Initialize Vue project: `npm create vite@latest . -- --template vue`
- Install dependencies:
  ```bash
  npm install
  npm install axios
  npm install -D tailwindcss postcss autoprefixer
  npm install @tailwindcss/forms
  ```
- Initialize TailwindCSS: `npx tailwindcss init -p`
- Configure `tailwind.config.js` with content paths and forms plugin
- Add Tailwind directives to `src/style.css`
- Create Axios client in `src/api/client.js` with:
  - Base URL pointing to Django backend (http://localhost:8000)
  - JWT interceptor for authentication (access token in Authorization header)
  - Automatic token refresh on 401 responses
  - Error handling
- Start dev server: `npm run dev`

**Verification:**
- Navigate to http://localhost:5173
- Confirm Vue application loads
- Open browser console and verify no errors
- Verify TailwindCSS styles are applied
- Test hot module replacement works

---

### Step 5: Editor Core (Fonts + Icons)
**Objective:** Implement text transformation and icon insertion

**Tasks:**
- Create `src/utils/unicode.js` with:
  - 18 Unicode font mapping functions
  - Character transformation logic for each font style
- Create `src/components/FontToolbar.vue`:
  - 18 buttons for each font style
  - Click handlers to transform selected text
  - Visual indication of available fonts
- Create `src/components/IconToolbar.vue`:
  - 16 buttons for emojis: 🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱
  - Click handlers to insert emoji at cursor position
  - Large, clickable emoji buttons
- Create `src/components/Editor.vue`:
  - Contenteditable div for text input
  - Selection tracking and preservation
  - Apply font transformation on selection
  - Insert icon at cursor position
  - Live preview pane showing formatted output
  - Handle undo/redo (browser native)
- Create `src/views/EditorView.vue` composing all components

**Technical Details:**
- Use `window.getSelection()` for text selection
- Use `document.execCommand()` or Selection API for transformations
- Store cursor position before toolbar interactions
- Restore cursor position after transformations

**Verification:**
- Type "Hello World" in editor
- Highlight "Hello"
- Click gothic font button
- Confirm "Hello" transforms to gothic Unicode (𝕳𝖊𝖑𝖑𝖔)
- Place cursor between "Hello" and "World"
- Click rocket icon
- Confirm 🚀 appears at cursor position
- Verify preview pane shows formatted output

---

### Step 6: Authentication + History Integration
**Objective:** Connect frontend to backend with full CRUD operations

**Tasks:**
- Create `src/views/Login.vue`:
  - Username/password form
  - POST to `/api/auth/token/`
  - Store access + refresh tokens in localStorage:
    ```javascript
    localStorage.setItem('access_token', response.data.access)
    localStorage.setItem('refresh_token', response.data.refresh)
    ```
  - Redirect to editor on success
- Create `src/views/Register.vue`:
  - Username/email/password/confirm form
  - POST to `/api/auth/register/` (custom endpoint to create)
  - Auto-login after registration (call token endpoint)
- Add authentication guard to router
- Create `src/components/HistoryList.vue`:
  - Fetch user's history items (GET /api/history/)
  - Display as list with names and timestamps
  - Load button to populate editor
  - Delete button for each item
- Add save functionality to EditorView:
  - Prompt for name (modal or inline input)
  - POST to `/api/history/` with name and content
  - Refresh history list on success
- Add JWT access token to all API requests via Axios interceptor:
  ```javascript
  config.headers.Authorization = `Bearer ${localStorage.getItem('access_token')}`
  ```
- Handle 401 responses:
  - Try to refresh access token using refresh token
  - If refresh fails, logout and redirect to login
  - Clear tokens from localStorage

**Verification:**
- Complete full flow:
  1. Register new account
  2. Login automatically
  3. Type and style text in editor
  4. Click save and enter name "Test Post"
  5. Confirm "Test Post" appears in history list
  6. Refresh page (verify token persistence)
  7. Click load on "Test Post"
  8. Verify editor content populates correctly
  9. Verify all styling preserved

---

### Step 7: Copy Function + Polish
**Objective:** Finalize UX and prepare for LinkedIn use

**Tasks:**
- Create `src/components/CopyButton.vue`:
  - Use Clipboard API: `navigator.clipboard.writeText()`
  - Visual feedback on successful copy (toast/checkmark)
  - Handle copy failures gracefully
- Apply comprehensive TailwindCSS styling:
  - Clean, professional editor interface
  - Clear visual hierarchy
  - Hover states for all interactive elements
  - Focus states for accessibility
  - Responsive design (mobile-friendly)
- Add loading states for API calls
- Add error handling and user feedback
- Add empty states for history list
- Polish animations and transitions
- Test Unicode rendering in different browsers
- Create `public/manifest.json` for PWA potential

**Verification:**
- Fill editor with:
  - Multiple font styles
  - Multiple icons
  - Mix of regular and styled text
- Click copy button
- Open LinkedIn in new tab
- Create new post
- Paste copied content
- Confirm all Unicode fonts render correctly
- Confirm all emojis display correctly
- Verify formatting preserved

---

## ✅ Success Criteria Per Step

- [ ] **Step 1:** Django responds on http://localhost:8000 with no database errors
- [ ] **Step 2:** Django admin displays History model with all fields
- [ ] **Step 3:** DRF browsable API accessible with authentication working
- [ ] **Step 4:** Vue 3 application loads without console errors
- [ ] **Step 5:** Font transformation and icon insertion functional in editor
- [ ] **Step 6:** Full auth flow works, named history saves and loads correctly
- [ ] **Step 7:** Copy-paste to LinkedIn renders all Unicode perfectly

## ⏱️ Time Estimates

- **Steps 1-3:** Backend complete (Django+API): 1-1.5 hours
- **Step 4:** Frontend foundation: 30 minutes
- **Step 5:** Editor implementation: 1-1.5 hours
- **Step 6:** Auth + History integration: 1 hour
- **Step 7:** Polish + testing: 30-45 minutes
- **Total MVP:** 4-5 hours

## 🚨 Potential Issues & Solutions

### Unicode Rendering
- **Issue:** Not all Unicode fonts render on all devices
- **Solution:** Document supported platforms, provide font preview before styling

### Selection Handling
- **Issue:** Browser selection APIs vary across browsers
- **Solution:** Test on Chrome, Firefox, Safari; use feature detection

### CORS Issues
- **Issue:** Frontend can't reach backend API
- **Solution:** Ensure django-cors-headers configured correctly with localhost:5173

### JWT Token Management
- **Issue:** JWT stored in localStorage (XSS vulnerability)
- **Solution:** Acceptable for development-only project; tokens expire after 1 hour (access) / 7 days (refresh)

## 🚀 Potential Future Enhancements
(Note: Project is development-only, these are optional ideas)

1. **Feature Enhancements:**
   - Dark mode toggle
   - More Unicode font styles
   - Custom icon uploads
   - Draft auto-save
   - Search/filter history
   - Export to other platforms (Twitter, etc.)

2. **Technical Improvements:**
   - Add request rate limiting
   - Add usage analytics
   - Create PWA for offline use
   - Build Chrome extension wrapper

3. **Testing:**
   - Unit tests for Django models/serializers
   - API endpoint tests
   - Vue component tests
   - E2E tests with Playwright/Cypress

---

**Each step produces independently testable working software.** Backend Steps 1-3 are completely functional before touching frontend.
