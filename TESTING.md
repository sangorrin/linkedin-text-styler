# Testing & Validation Checklist

Complete this checklist after starting the application to verify all features work correctly.

## 🚀 Startup Verification

- [ ] Backend starts without errors: `cd backend && docker-compose up --build`
  - [ ] PostgreSQL container running
  - [ ] Django migrations applied automatically
  - [ ] Server accessible at http://localhost:8000

- [ ] Frontend starts without errors: `cd frontend && npm install && npm run dev`
  - [ ] Vite dev server running
  - [ ] No console errors
  - [ ] Accessible at http://localhost:5173

## 🔐 Authentication Tests

### Registration
- [ ] Can navigate to /register
- [ ] Can enter username, email, password
- [ ] Can confirm password
- [ ] Validation shows error when passwords don't match
- [ ] Can submit registration
- [ ] Auto-redirected to editor after successful registration
- [ ] Tokens stored in localStorage

### Login
- [ ] Can navigate to /login
- [ ] Can enter username and password
- [ ] Can submit login
- [ ] Receives JWT tokens
- [ ] Auto-redirected to editor
- [ ] Shows error message for invalid credentials
- [ ] Tokens stored in localStorage

### Session Management
- [ ] Logged-in user cannot access /login or /register
- [ ] Non-logged-in user redirected to /login from /
- [ ] Logout button clears tokens
- [ ] After logout, redirected to /login
- [ ] Page refresh maintains login state (token persistence)

## ✏️ Editor Tests

### Basic Editing
- [ ] Can type text in editor
- [ ] Text appears in preview pane
- [ ] Character count updates in real-time
- [ ] Can clear content with Clear button
- [ ] Clear button disabled when empty

### Font Transformations
Select "TestMe" and click each font button to verify transformation:

- [ ] Bold: **𝐓𝐞𝐬𝐭𝐌𝐞**
- [ ] Italic: *𝑇𝑒𝑠𝑡𝑀𝑒*
- [ ] Bold Italic: ***𝑻𝒆𝒔𝒕𝑴𝒆***
- [ ] Script: 𝒯ℯ𝓈𝓉ℳℯ
- [ ] Bold Script: 𝓣𝓮𝓼𝓽𝓜𝓮
- [ ] Fraktur: 𝔗𝔢𝔰𝔱𝔐𝔢
- [ ] Bold Fraktur: 𝖙𝖎𝖌𝖚𝖙𝖔𝖎𝖔𝖙𝖠𝖊
- [ ] Double-Struck: 𝕾𝖔𝖠𝖙𝕻𝖔
- [ ] Sans-Serif: 𝖳𝖾𝗌𝗍𝖬𝖾
- [ ] Sans-Serif Bold: 𝗧𝗲𝘀𝘁𝗠𝗲
- [ ] Sans-Serif Italic: 𝘛𝘦𝘴𝘵𝘔𝘦
- [ ] Sans-Serif Bold Italic: 𝙏𝙚𝙨𝙩𝙈𝙚
- [ ] Monospace: 𝚃𝚎𝚜𝚝𝙼𝚎
- [ ] Circled: Ⓣⓔⓢⓣⓜⓔ
- [ ] Circled Negative: 🅣🅔🅢🅣🅜🅔
- [ ] Squared: 🅣 🅔 🅢 🅣 🅜 🅔
- [ ] Squared Negative: 🅳 🅴 🅳 🅳 🅶 🅴
- [ ] Fullwidth: ＴｅｓｔＭｅ

### Font Button Behaviors
- [ ] Font buttons disabled when no text selected
- [ ] Alert shows "Please select some text first" when clicking font without selection
- [ ] Font buttons enable when text is selected
- [ ] Selected text remains selected after transformation
- [ ] Can chain transformations on same text
- [ ] Cursor position maintained after transformation

## 🎨 Emoji Icon Tests

- [ ] All 16 emoji buttons visible: 🚀 🎯 🔥 ✨ 💡 ⚡ 🎨 📌 👉 💎 ⭐ 🏆 ✅ ⚙️ 💻 📱
- [ ] Can click each emoji button
- [ ] Emoji inserts at cursor position
- [ ] Cursor moves after emoji insertion
- [ ] Can insert multiple emojis
- [ ] Emojis appear correctly in preview pane
- [ ] Emojis appear in character count
- [ ] Can insert emojis at different cursor positions
- [ ] Emojis combine well with styled text

## 📋 Copy to Clipboard

- [ ] Copy button visible when content exists
- [ ] Copy button disabled when editor empty
- [ ] Button shows "📋 Copy to Clipboard" initially
- [ ] Button shows "✅ Copied!" after click
- [ ] Button returns to "📋 Copy to Clipboard" after 2 seconds
- [ ] No errors in console on copy
- [ ] Clipboard contains exact editor content after copy
- [ ] Can paste content into external applications
- [ ] All Unicode fonts render correctly when pasted
- [ ] All emojis render correctly when pasted

### Copy to LinkedIn Test
1. [ ] Create content with:
   - [ ] Normal text
   - [ ] Bold text (select, click Bold)
   - [ ] One emoji (click 🚀)
2. [ ] Click "Copy to Clipboard"
3. [ ] Open LinkedIn
4. [ ] Create new post
5. [ ] Paste (Cmd/Ctrl+V)
6. [ ] Verify:
   - [ ] All Unicode fonts render
   - [ ] All emojis display
   - [ ] Text breaks are preserved
   - [ ] Formatting not corrupted

## 💾 Draft Management

### Saving Drafts
- [ ] Save Draft button visible when content exists
- [ ] Save Draft button disabled when empty
- [ ] Clicking Save Draft opens modal
- [ ] Modal has input field for draft name
- [ ] Can enter draft name
- [ ] Save button in modal disabled when name empty
- [ ] Can press Enter to save
- [ ] Success message shows after save
- [ ] Modal closes after save
- [ ] Draft appears in right sidebar

### Draft List
- [ ] "My Drafts" header visible
- [ ] Logout button visible in header
- [ ] "No saved drafts yet" message when empty
- [ ] Drafts display in reverse chronological order (newest first)
- [ ] Each draft shows:
  - [ ] Name
  - [ ] Creation date and time
  - [ ] Content preview (first 100 characters)
  - [ ] "Load" button
  - [ ] "Delete" button

### Loading Drafts
- [ ] Clicking "Load" populates editor with draft content
- [ ] Success message shows "Loaded: {draft name}"
- [ ] Styled text preserved when loaded
- [ ] Emojis preserved when loaded
- [ ] Can edit loaded draft
- [ ] Can save edited draft with new name
- [ ] Original draft unchanged after editing

### Deleting Drafts
- [ ] Clicking "Delete" shows confirmation dialog
- [ ] Can cancel delete
- [ ] Confirms deletion when accepted
- [ ] Draft disappears from list after delete
- [ ] Draft no longer accessible after delete
- [ ] Other drafts remain after delete
- [ ] Success message shows after delete

### Draft Persistence
- [ ] Refresh page maintains session (token)
- [ ] Saved drafts still visible after refresh
- [ ] Can load draft after refresh
- [ ] Logout then login again
- [ ] All previous drafts visible after re-login
- [ ] Drafts in correct order

## 🎨 UI/UX Tests

### Responsive Design
- [ ] Desktop layout (1920x1080): All components visible
- [ ] Tablet layout (768x1024): Layout adapts
- [ ] Mobile layout (375x667): Stacked layout works
- [ ] All buttons clickable on mobile
- [ ] Text readable on all sizes
- [ ] No horizontal scrolling on mobile

### Visual Feedback
- [ ] Button hover states work (color change)
- [ ] Button disabled states appear grayed out
- [ ] Input focus shows blue ring
- [ ] Loading spinners appear when needed
- [ ] Error messages show in red
- [ ] Success messages show in green
- [ ] Modal appears on top of content

### Styling
- [ ] TailwindCSS loaded (colors correct)
- [ ] Fonts readable
- [ ] Contrast sufficient
- [ ] Spacing consistent
- [ ] Borders and shadows visible
- [ ] No broken images
- [ ] Icons render correctly

## 🔄 API Tests

### Backend API Endpoints
Using curl or Postman:

- [ ] POST `/api/auth/register/` returns 201
  - [ ] Returns username in response
  - [ ] Returns error if username exists
  - [ ] Returns error if email exists

- [ ] POST `/api/auth/token/` returns 200
  - [ ] Returns access and refresh tokens
  - [ ] Returns 401 for invalid credentials
  - [ ] Tokens are valid JWT format

- [ ] POST `/api/auth/token/refresh/` returns 200
  - [ ] Returns new access token
  - [ ] Returns 401 for invalid refresh token

- [ ] GET `/api/history/` returns 200 with auth
  - [ ] Returns array of user's drafts
  - [ ] Returns 401 without token
  - [ ] Only shows user's own drafts
  - [ ] Sorted by creation date (newest first)

- [ ] POST `/api/history/` creates draft
  - [ ] Returns 201
  - [ ] Returns created draft object
  - [ ] Auto-assigns current user
  - [ ] Returns 400 if name/content missing

- [ ] PUT `/api/history/{id}/` updates draft
  - [ ] Updates name or content
  - [ ] Returns 200 with updated object
  - [ ] Returns 404 for non-existent draft

- [ ] DELETE `/api/history/{id}/` deletes draft
  - [ ] Returns 204
  - [ ] Draft no longer accessible
  - [ ] Returns 404 for non-existent draft

## 🚨 Error Handling Tests

### Missing Credentials
- [ ] Register shows error for missing username
- [ ] Register shows error for missing email
- [ ] Register shows error for missing password
- [ ] Login shows error for missing username
- [ ] Login shows error for missing password

### Invalid Data
- [ ] Register shows error for duplicate username
- [ ] Register shows error for duplicate email
- [ ] Register shows error when passwords don't match
- [ ] Login shows "Invalid credentials" for wrong password

### API Errors
- [ ] Shows error if backend unavailable
- [ ] Shows error if network disconnected
- [ ] Handles 500 errors gracefully
- [ ] Handles timeout errors
- [ ] Shows retry option where appropriate

### Session Errors
- [ ] Handles expired token (auto-refresh)
- [ ] Handles invalidated token (logout)
- [ ] Handles missing token
- [ ] Redirects to login on auth failure

## 🔒 Security Tests

- [ ] Passwords not logged to console
- [ ] Tokens not logged to console
- [ ] Tokens stored in localStorage (not visible in HTML)
- [ ] JWT format correct (header.payload.signature)
- [ ] Tokens expire (check token lifetime in settings)
- [ ] Refresh token works when access expires
- [ ] CORS headers correct (localhost:5173 allowed)
- [ ] CSRF protection enabled on POST requests
- [ ] User can only see their own drafts

## 🐛 Edge Case Tests

### Empty States
- [ ] Application loads with no drafts
- [ ] Shows helpful message when no drafts
- [ ] Can create first draft
- [ ] Drafts list updates after first save

### Rapid Actions
- [ ] Can click Save quickly twice (no duplicates)
- [ ] Can click Copy multiple times
- [ ] Can toggle fonts rapidly
- [ ] Editor remains responsive

### Large Content
- [ ] Can handle long text (1000+ characters)
- [ ] Preview updates smoothly with large content
- [ ] Can save large draft
- [ ] Can load large draft
- [ ] Copy works with large content

### Special Characters
- [ ] Unicode fonts work with numbers
- [ ] Unicode fonts work with spaces
- [ ] Unicode fonts work with punctuation
- [ ] Emojis display correctly
- [ ] Copy preserves all characters

### Long Names
- [ ] Draft names with 50+ characters work
- [ ] Draft names with special characters work
- [ ] Very long draft names truncate nicely in list

## 📊 Browser Compatibility

Test on:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

For each browser verify:
- [ ] All features work
- [ ] No console errors
- [ ] Styling looks consistent
- [ ] Clipboard API works

## ✅ Performance Tests

- [ ] Page loads in < 3 seconds
- [ ] Editor responds to input immediately
- [ ] Font transformation instant (< 100ms)
- [ ] Icon insertion instant (< 100ms)
- [ ] Save draft completes in < 1 second
- [ ] Load draft instant
- [ ] List updates smoothly
- [ ] No memory leaks (check DevTools memory)

## 🎯 Full Workflow Test

Complete this end-to-end test:

1. [ ] Register new account (testuser + password)
2. [ ] Login with new account
3. [ ] Create content:
   - [ ] Type: "Hello World 🚀 Check this out!"
   - [ ] Select "Hello"
   - [ ] Apply "Bold" font
   - [ ] Click 🎯 emoji (insert at cursor)
   - [ ] Result: "**𝐇𝐞𝐥𝐥𝐨** World 🎯 Check this out! 🚀"
4. [ ] Save as "My First Post"
5. [ ] Copy to clipboard
6. [ ] Open text editor and paste
7. [ ] Verify formatting preserved
8. [ ] Return to app
9. [ ] Create different content
10. [ ] Save as "Post Number 2"
11. [ ] Verify both drafts in sidebar
12. [ ] Load "My First Post"
13. [ ] Verify content restored
14. [ ] Edit content
15. [ ] Save as "My First Post - Updated"
16. [ ] Verify three drafts now
17. [ ] Delete "Post Number 2"
18. [ ] Verify only two drafts remain
19. [ ] Logout
20. [ ] Login again
21. [ ] Verify drafts still there
22. [ ] All tests PASS ✅

## 📝 Notes

- Document any failures or unexpected behaviors
- Screenshot errors for debugging
- Check browser console for JavaScript errors
- Check Django logs for backend errors
- Test with different user accounts
- Test with different browser sessions
- Test on different networks if possible

## ✨ Final Verification

After all tests pass:

```
✅ All core features working
✅ All edge cases handled
✅ No console errors
✅ No backend errors
✅ Responsive design working
✅ Performance acceptable
✅ Security measures in place
✅ Documentation complete

🎉 APPLICATION READY FOR USE! 🎉
```

---

**Remember:** If any test fails, check the browser console (F12) and Django logs for error messages. Most issues are due to:
1. Backend not running
2. Frontend not running
3. Network connectivity
4. Token expiration
5. Browser cache (try hard refresh: Cmd+Shift+R or Ctrl+Shift+R)
