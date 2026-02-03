# Plan: Polish LinkedIn Editor UI/UX

A comprehensive overhaul of the editor interface to fix styling inconsistencies, implement professional dropdown-based toolbars (Google Sheets style), restructure navigation with a header-based layout, and improve history management with proper pagination and licensing.

## Implementation Steps

### Step 1: Fix background styling

Update EditorView.vue and Login.vue to use full-viewport gray backgrounds (`min-h-screen bg-gray-100`), and set editor default text alignment to left instead of center.

**Files to modify:**
- `frontend/src/views/EditorView.vue`
- `frontend/src/views/Login.vue`
- `frontend/src/views/Register.vue`

**Changes:**
- Add `min-h-screen bg-gray-100` to root elements
- Ensure content containers maintain gray background
- Set editor text alignment to `text-left` by default
- Remove any `text-center` classes from editor content

### Step 2: Build professional toolbar component

Create a new unified toolbar with dropdown menus for font selection, font size, and icon picker (emoji/symbol search), plus icon buttons for bold/italic/underline, text alignment (left/center/right), text color, background color, lists (numbered/bulleted/checkboxes), and a clear formatting button.

**New components:**
- `frontend/src/components/EditorToolbar.vue` (unified toolbar)

**Features:**
- Dropdown for font selection (Google Sheets style)
- Dropdown for font size (8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48)
- Icon buttons for: Bold, Italic, Underline
- Dropdown/picker for icons/emojis (searchable)
- Color picker for text color
- Color picker for background/marker color
- Alignment buttons: left, center, right, justify
- List buttons: numbered, bulleted, checkbox
- Clear formatting button

**Remove:**
- `frontend/src/components/FontToolbar.vue`
- `frontend/src/components/IconToolbar.vue`

### Step 3: Restructure layout with header navigation

Create a header component with logo/title, navigation links (Overview, History, License), username display, and logout button; remove sidebar, make editor full-width with max-width constraint; update router to add new routes.

**New components:**
- `frontend/src/components/AppHeader.vue`

**Files to modify:**
- `frontend/src/views/EditorView.vue` (remove sidebar, add header)
- `frontend/src/router/index.js` (add new routes)
- `frontend/src/App.vue` (conditionally show header)

**Changes:**
- Header with navigation menu (Overview, History, License)
- User info display (username) in header
- Logout button in header
- Editor takes full width with max-width constraint (e.g., max-w-4xl mx-auto)
- Remove history sidebar from EditorView
- Remove duplicate text areas (keep only one editor)

### Step 4: Implement dedicated views

Create Overview page (explains the app purpose), History page with paginated list showing only title/date/author (not content) with 4 items per page, and License page displaying GPL-3.0 text; update EditorView.vue to remove duplicate text areas and history sidebar.

**New views:**
- `frontend/src/views/OverviewView.vue` - Explains what this application is for
- `frontend/src/views/HistoryView.vue` - Paginated history list (4 per page)
- `frontend/src/views/LicenseView.vue` - GPL-3.0 license display

**History display changes:**
- Show only: title, creation date/time, author username
- Do NOT show content/preview
- Add pagination controls
- 4 items per page
- Actions: View (navigate to editor), Delete

### Step 5: Add GPL-3.0 license

Create LICENSE file in project root with GPL-3.0 text, add license headers to source files, and ensure License page references it properly.

**New files:**
- `LICENSE` (GPL-3.0 full text)
- License headers in key source files

**Changes:**
- Add GPL-3.0 license text to LICENSE file
- Reference license in LicenseView.vue
- Consider adding SPDX identifiers to source files

## Technical Decisions

### Icon Picker Implementation
- **Use emoji-mart library** for comprehensive emoji/icon selection
- Install: `npm install emoji-mart-vue-next`
- Provides search, categorization, and skin tone support

### Dropdown Libraries
- **Use Headless UI (@headlessui/vue)** for accessible, unstyled dropdown components
- Install: `npm install @headlessui/vue`
- Style dropdowns with Tailwind for consistency

### Font Rendering in Dropdown
- **Display font names in their actual font style** in the dropdown menu
- Load fonts upfront (e.g., Google Fonts or system fonts)
- Add font-family style to dropdown items showing each font name in its own style

### Text Editor State Management
- Need to track: content, formatting, cursor position
- Consider using a more robust editor base (Tiptap, Quill) vs raw contenteditable
- Current implementation uses contenteditable - may need refactor for advanced formatting

## Notes

- Remove HistoryList component after moving to dedicated page
- Ensure all routes are protected with auth guards
- Maintain responsive design for mobile/tablet
- Consider adding keyboard shortcuts for common formatting actions
- Add visual feedback for active formatting (bold/italic buttons highlighted when active)
