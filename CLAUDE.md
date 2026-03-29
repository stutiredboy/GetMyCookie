# GetMyCookie Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-03-29

## Active Technologies

- JavaScript (ES2022+), HTML5, CSS3 + Chrome Extensions API (Manifest V3), Jest (dev) (001-cookie-dump-extension)

## Project Structure

```text
manifest.json              # Chrome MV3 manifest
popup/
├── popup.html             # Extension popup
├── popup.js               # Cookie retrieval, UI logic
└── popup.css              # Styles
src/
├── formatters.js          # Export formats (Header, JSON, Netscape)
└── filter.js              # Search/filter logic
icons/                     # Extension icons (16/48/128px)
tests/
├── formatters.test.js     # Formatter unit tests
└── filter.test.js         # Filter unit tests
```

## Commands

npm test && npm run lint

## Code Style

JavaScript (ES2022+), HTML5, CSS3: Follow standard conventions

## Recent Changes

- 001-cookie-dump-extension: Cookie viewer/exporter Chrome extension with popup UI, 3 export formats (Header/JSON/Netscape), search/filter, file save dialog

### Known Issues & Gotchas

### ⚠️ activeTab insufficient for chrome.cookies.getAll
**Issue:** Using `activeTab` permission alone causes `chrome.cookies.getAll` to return empty results.
**Root Cause:** `activeTab` grants temporary host permission but does not extend to the cookies API for reading cookies by URL.
**Prevention Rule:** Always use `host_permissions: ["<all_urls>"]` when reading cookies for arbitrary websites.

### ⚠️ ESM in Jest requires special config
**Issue:** Jest cannot parse `import`/`export` syntax by default.
**Root Cause:** Jest defaults to CommonJS. ESM requires `"type": "module"` in package.json and `NODE_OPTIONS='--experimental-vm-modules'` at runtime.
**Prevention Rule:** When using ES modules, set `"type": "module"` in package.json and prefix Jest commands with `NODE_OPTIONS='--experimental-vm-modules'`.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
