# 🔧 vOrbit Browser - Debugging Guide

## Current Status

The browser starts successfully but may have UI rendering issues.

---

## ✅ What's Working

Based on the logs:
- ✅ Electron starts
- ✅ Protocol handler registers
- ✅ IPC handlers initialize
- ✅ Download manager initializes
- ✅ Pages load (vorbit://home, vorbit://incognito)
- ✅ Browser shuts down cleanly

---

## ⚠️ Known Warnings (Harmless)

These warnings are normal and don't affect functionality:

```
MESA-INTEL: warning: Haswell Vulkan support is incomplete
libva error: /usr/lib/x86_64-linux-gnu/dri/iHD_drv_video.so init failed
GetVSyncParametersIfAvailable() failed
```

These are GPU/graphics driver warnings on Linux and can be ignored.

---

## 🐛 Potential Issues

### Issue 1: UI Not Showing
**Symptoms:** Browser window opens but appears blank or frozen

**Possible Causes:**
1. JavaScript not loading
2. CSS not applying
3. WebView not rendering
4. Tab manager not initializing

**Solutions:**
1. Open DevTools (F12) and check Console for errors
2. Check if scripts are loading in Network tab
3. Verify all CSS files are loaded

### Issue 2: Tabs Not Working
**Symptoms:** Can't create or switch tabs

**Check:**
1. Is `tabs.js` loading?
2. Are there errors in console?
3. Is the tab bar visible?

### Issue 3: Navigation Not Working
**Symptoms:** Can't navigate to websites

**Check:**
1. Is `navigation.js` loading?
2. Are webviews being created?
3. Check console for webview errors

---

## 🔍 Debugging Steps

### Step 1: Check Console
```bash
# Run with DevTools open
npm run dev
```

Then press F12 to open DevTools and check:
- Console tab for errors
- Network tab for failed resources
- Elements tab to inspect DOM

### Step 2: Verify Files Loaded
Check if these files exist and are loading:
```
✓ views/index.html
✓ src/renderer/css/main.css
✓ src/renderer/css/tabs.css
✓ src/renderer/css/navigation.css
✓ src/renderer/js/browser.js
✓ src/renderer/js/tabs.js
✓ src/renderer/js/navigation.js
✓ src/renderer/js/settings.js
✓ src/renderer/js/bookmarks.js
✓ src/renderer/js/history.js
✓ src/renderer/js/neurox-ai.js
✓ src/renderer/js/find-in-page.js
```

### Step 3: Check Browser Initialization
Open DevTools Console and type:
```javascript
window.browser
window.tabManager
window.navigationManager
window.settingsManager
```

All should return objects, not `undefined`.

### Step 4: Manual Test
In DevTools Console:
```javascript
// Test tab creation
window.tabManager.createTab('https://google.com')

// Test navigation
window.navigationManager.navigateTo('https://google.com')

// Test settings
window.settingsManager.getAll()
```

---

## 🛠️ Quick Fixes

### Fix 1: Clear Cache
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Fix 2: Check File Paths
All file paths in index.html should be relative:
```html
<link rel="stylesheet" href="../src/renderer/css/main.css">
<script src="../src/renderer/js/browser.js"></script>
```

### Fix 3: Verify Preload Script
The preload script should expose `window.vOrbit` and `window.electronAPI`.

Check in DevTools Console:
```javascript
window.vOrbit        // Should show version info
window.electronAPI   // Should show API methods
```

---

## 📊 Expected Console Output

When browser starts correctly, you should see:
```
Preload script loaded
Initializing vOrbit Browser...
Version: 0.1.0
Company: Viswakarma Industries
Powered by: Vishwakarma Express
AI: NeuroX AI
Initializing Settings Manager...
Settings Manager initialized
Initializing Bookmarks Manager...
Bookmarks Manager initialized
Initializing History Manager...
History Manager initialized
Tab Manager initialized
Navigation Manager initialized
vOrbit Browser initialized
```

---

## 🔧 Manual Testing Commands

### Test in DevTools Console:

```javascript
// 1. Check if everything loaded
console.log('Browser:', window.browser);
console.log('Tabs:', window.tabManager);
console.log('Navigation:', window.navigationManager);
console.log('Settings:', window.settingsManager);
console.log('Bookmarks:', window.bookmarksManager);
console.log('History:', window.historyManager);

// 2. Create a tab manually
window.tabManager.createTab('https://example.com');

// 3. Check active tab
console.log('Active tab:', window.tabManager.activeTab);

// 4. Navigate
window.navigationManager.navigateTo('https://google.com');

// 5. Test zoom
window.browser.zoomIn();
window.browser.zoomOut();
window.browser.zoomReset();

// 6. Test bookmarks
window.bookmarksManager.addBookmark('Test', 'https://test.com');
console.log(window.bookmarksManager.getAllBookmarks());

// 7. Test settings
console.log(window.settingsManager.getAll());
```

---

## 📝 Common Error Messages

### "Cannot read property 'webview' of undefined"
**Cause:** Tab not created or activeTab is null  
**Fix:** Ensure tab is created before navigating

### "Failed to load resource"
**Cause:** File path incorrect  
**Fix:** Check file paths in index.html

### "contextBridge is not defined"
**Cause:** Preload script not loading  
**Fix:** Check preload path in main.js

---

## ✅ Success Indicators

Browser is working correctly if:
1. ✅ Window opens with visible UI
2. ✅ Tab bar shows at top
3. ✅ Navigation bar shows below tabs
4. ✅ Can create new tabs
5. ✅ Can navigate to websites
6. ✅ Address bar works
7. ✅ Bookmarks/History/Settings accessible
8. ✅ NeuroX AI sidebar toggles
9. ✅ Zoom controls work
10. ✅ Find in page works (Ctrl+F)

---

## 🆘 Still Not Working?

1. **Check main.js** - Verify preload path is correct
2. **Check package.json** - Verify electron version
3. **Check file permissions** - All files should be readable
4. **Try safe mode** - Comment out all features except basic tab/navigation
5. **Check Electron version** - Should be ^28.0.0

---

## 📞 Quick Test Script

Run this in DevTools Console to test everything:

```javascript
// Quick diagnostic
const diagnostic = {
  browser: !!window.browser,
  tabs: !!window.tabManager,
  navigation: !!window.navigationManager,
  settings: !!window.settingsManager,
  bookmarks: !!window.bookmarksManager,
  history: !!window.historyManager,
  neurox: !!window.neuroxAI,
  findInPage: !!window.findInPage,
  vOrbitAPI: !!window.vOrbit,
  electronAPI: !!window.electronAPI
};

console.table(diagnostic);

// All should be true
```

---

**If all diagnostics pass but UI still doesn't work, there may be a CSS rendering issue. Check if elements exist in DOM but are hidden.**

```javascript
// Check if elements exist
console.log('Tab bar:', document.querySelector('.tab-bar'));
console.log('Nav bar:', document.querySelector('.navigation-bar'));
console.log('Content area:', document.querySelector('.content-area'));
```

---

**Last resort: Start fresh**
```bash
cd /home/vishwakarma/Downloads/vOrbit
rm -rf node_modules
npm install
npm start
```
