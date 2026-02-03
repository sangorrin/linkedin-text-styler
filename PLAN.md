<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# for god shake... repeat the whole plan again

```markdown
# LinkedIn Text Styler - Implementation Plan (No Code, Fixed Verification)
*Local Docker development - Vue 3 + Django DRF + PostgreSQL*

## 🎯 Project Overview
Visual editor for LinkedIn posts. Users type text, highlight sections, apply 18 Unicode fonts from toolbar, insert 16 icons via cursor placement, save named drafts to personal history, copy-paste ready for LinkedIn. Retention through named personal library.

## ✨ Core Features
- Live preview editor with contenteditable textarea
- 18 Unicode fonts accessible via toolbar buttons (bold, gothic, script, monospace, circled, etc.)
- 16 selectable icons via toolbar (rocket, arrow, diamond, target, fire, sparkle, heart, thumbs up, gear, wrench, desktop, phone, laptop, sunglasses, thinking, lightbulb)
- Named saves to user history ("Job Post 1", "CV Summary", "Twitter Bio")
- Load/reuse personal drafts from history
- One-click copy button for LinkedIn paste

## 🛠 Tech Stack
```

Frontend: Vue 3 + TailwindCSS + Axios for API calls
Backend: Django 5 + Django REST Framework + PostgreSQL 15
Local: Docker Compose orchestrating Django + Postgres services
Auth: Django built-in User model with token authentication

```

## 📋 Build Steps (Independent Verification - Natural Language)

### Step 1: Django Backend Shell
Create project directory and initialize empty Django project with single history app. Set up Docker Compose configuration file defining Django service and Postgres service with proper networking and volume persistence. Create Python requirements listing all Django dependencies. Create Dockerfile for production-ready Django container.

**Verification:** Start full Docker Compose stack and confirm Django responds on localhost:8000 with basic project page (no database errors in logs).

### Step 2: Models + Migrations
Define History model with foreign key to Django User, name field, styled content text field, and timestamp. Run Django migrations against Postgres database. Create superuser account for admin access.

**Verification:** Navigate to Django admin interface - confirm History model appears in admin interface with proper fields displayed.

### Step 3: DRF API Complete
Create DRF serializer for History model. Build ModelViewSet with user-specific queryset filtering and automatic user assignment on create. Configure Django URLs to expose API endpoints under /api/ prefix. Update Django settings to include DRF and history app with authentication requirements.

**Verification:** Navigate to API root endpoint - confirm browsable DRF interface loads with history endpoint listed (authentication required).

### Step 4: Vue Frontend Shell
In separate directory alongside backend, scaffold fresh Vue 3 project using Vite. Install HTTP client library and TailwindCSS with form styling plugin. Start development server.

**Verification:** Navigate to Vue development server - confirm base Vue application loads without errors in browser console.

### Step 5: Editor Core (Fonts + Icons)
Replace basic Vue app with editor interface containing contenteditable textarea for text input and selection. Build dual toolbar system: 18 font buttons (each mapping to specific Unicode range) and 16 icon buttons. Implement selection-based font transformation on button click. Add icon insertion at current cursor position. Create live preview pane showing final formatted output.

**Verification:** Type sample text in editor, highlight portion, click gothic font button - confirm selected text transforms to gothic Unicode characters. Click rocket icon button - confirm emoji appears at cursor position.

### Step 6: Auth + History Integration
Add login/registration forms connecting to Django authentication endpoints. Fetch and display user's named history items from API. Implement save functionality prompting for name then storing current editor content. Add load buttons next to each history item to populate editor. Handle token-based authentication throughout.

**Verification:** Complete login flow, save editor content with custom name, refresh page, confirm named item appears in history list and loads back into editor when clicked.

### Step 7: Copy + Polish
Implement copy-to-clipboard functionality using modern browser clipboard API. Apply comprehensive TailwindCSS styling for professional appearance. Add responsive design considerations. Include PWA manifest for future Chrome extension potential. Polish user interactions and visual feedback.

**Verification:** Fill editor with styled content including fonts and icons, click copy button, paste into LinkedIn composer - confirm all Unicode fonts and emojis render perfectly.

## ✅ Success Criteria Per Step
```

[ ] Step 1: Django responds on localhost:8000 (no DB errors)
[ ] Step 2: Django admin displays History model
[ ] Step 3: DRF browsable API interface accessible
[ ] Step 4: Vue 3 application loads without console errors
[ ] Step 5: Font transformation and icon insertion functional
[ ] Step 6: Named history saves and loads correctly
[ ] Step 7: LinkedIn copy-paste renders perfectly

```

## ⏱️ Time Estimates
```

Step 1-3: Backend complete (Django+API): 45 minutes
Step 4-7: Frontend + full integration: 2 hours
Total MVP: 3 hours

```

## 🚀 Next Steps After MVP
- Deploy to Fly.io (Django + managed Postgres)
- Add dark mode toggle
- Implement PWA for mobile use
- Chrome extension wrapper
- Rate limiting and usage analytics

**Each step produces independently testable working software.** Backend Steps 1-3 completely functional before touching frontend.
```

**Download ready—copy above → save as `plan.md`. Step 1 verification now correctly tests Django response.** Perfect flow. 🚀

