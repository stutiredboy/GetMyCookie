# GetMyCookie — Main Implementation Plan

**Revision**: 2026-03-29 — Bootstrapped from 001-cookie-dump-extension

## Technical Context

**Language/Version**: JavaScript (ES2022+), HTML5, CSS3
**Primary Dependencies**: Chrome Extensions API (Manifest V3), Jest 29.x (dev), ESLint 9.x (dev)
**Storage**: N/A — no persistent storage
**Testing**: Jest for unit tests; manual testing for Chrome API integration
**Target Platform**: Google Chrome / Chromium-based browsers
**Project Type**: Browser extension (Chrome MV3 popup)

## Project Structure

```text
manifest.json              # Chrome MV3 manifest
popup/
├── popup.html             # Extension popup markup
├── popup.js               # Popup entry point (Chrome API calls, DOM)
└── popup.css              # Popup styles (vanilla CSS)
src/
├── formatters.js          # Export format functions (header, JSON, Netscape)
└── filter.js              # Cookie search/filter logic
icons/
├── icon16.png             # Toolbar icon
├── icon48.png             # Extensions page icon
└── icon128.png            # Chrome Web Store icon
tests/
├── formatters.test.js     # Unit tests for all export formats
└── filter.test.js         # Unit tests for search/filter
package.json               # Node config (Jest, ESLint)
eslint.config.js           # ESLint flat config (ES2022+)
jest.config.js             # Jest config with ESM support
```

[Source: specs/001-cookie-dump-extension]

## Architecture Decisions

- **Popup-only**: No background service worker. All work happens
  on popup open. [Source: specs/001-cookie-dump-extension/research.md]
- **Module separation**: Chrome API calls isolated in `popup/popup.js`;
  pure logic in `src/` for testability.
- **Vanilla CSS**: No framework. 380px fixed width, system font stack.
- **Clipboard**: `navigator.clipboard.writeText()` — works in popup
  context without extra permissions.
- **File export**: `chrome.downloads.download({ saveAs: true })` —
  triggers native "Save As" dialog.

## Permissions

| Permission | Purpose |
|------------|---------|
| `cookies` | Read cookies via `chrome.cookies` API |
| `downloads` | Save exported files with "Save As" dialog |
| `host_permissions: <all_urls>` | Access cookies for any website |

## Testing Strategy

- **Unit tests (Jest)**: All business logic in `src/` — formatters
  and filter. 100% coverage achieved.
- **Manual testing**: Chrome API integration, popup UI via
  `chrome://extensions` Load Unpacked.
- **No E2E**: Puppeteer cannot interact with extension popups.

## Build & Package

```bash
zip -r GetMyCookie.zip manifest.json popup/ src/ icons/ -x "*.DS_Store"
```
