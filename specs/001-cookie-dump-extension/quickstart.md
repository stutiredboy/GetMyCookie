# Quickstart: Cookie Dump Chrome Extension

## Prerequisites

- Google Chrome (or Chromium-based browser)
- Node.js 18+ (for running tests)

## Load the Extension (Development)

1. Open Chrome and navigate to `chrome://extensions`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the project root directory (containing `manifest.json`)
5. The extension icon appears in the Chrome toolbar

## Use the Extension

1. Navigate to any website (e.g., `https://example.com`)
2. Click the GetMyCookie extension icon in the toolbar
3. All cookies for the current site are displayed in the popup
4. Click **Copy All** to copy cookies as a `Cookie:` header string
5. Click any individual cookie row to copy that cookie's value
6. Use the **Export** dropdown to select a format (JSON, Netscape,
   Header String) and export

## Run Tests

```bash
npm install
npm test
```

Tests cover:
- Cookie formatting (header string, JSON, Netscape)
- Search/filter logic
- Edge cases (no cookies, special characters, session cookies)

## Project Structure

```
manifest.json              # Chrome MV3 manifest
popup/
  popup.html               # Extension popup markup
  popup.js                 # Popup logic (cookie reading, UI)
  popup.css                # Popup styles
src/
  formatters.js            # Export format functions (testable)
  filter.js                # Search/filter logic (testable)
icons/
  icon16.png               # Toolbar icon (16×16)
  icon48.png               # Extensions page (48×48)
  icon128.png              # Chrome Web Store (128×128)
tests/
  formatters.test.js       # Unit tests for export formats
  filter.test.js           # Unit tests for search/filter
package.json               # Node dependencies (Jest)
```

## Verify It Works

After loading the extension:

1. Visit a site with cookies (e.g., `https://github.com`)
2. Click the extension icon
3. Verify cookies appear with name, value, domain, path, expiration
4. Click **Copy All** → paste into a text editor to confirm format
5. Export as JSON → paste and validate with a JSON parser
6. Export as Netscape → save to file, test with
   `curl -b cookies.txt https://example.com`
