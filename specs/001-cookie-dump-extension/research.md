# Research: Cookie Dump Chrome Extension

**Date**: 2026-03-29
**Feature**: 001-cookie-dump-extension

## 1. Chrome Cookies API (Manifest V3)

**Decision**: Use `chrome.cookies.getAll({ url })` with `cookies` +
`activeTab` permissions.

**Rationale**: `activeTab` grants temporary host permission for the
current tab when the user clicks the extension icon, scoping
`chrome.cookies.getAll` to that domain without requiring broad
`<all_urls>` host permissions. This is minimum-privilege.

**Key finding**: `chrome.cookies.getAll` can read HttpOnly cookies.
The HttpOnly flag only prevents `document.cookie` access from page
JavaScript; the extension cookies API operates at a higher privilege
level and returns HttpOnly cookies with `httpOnly: true`.

**Alternatives considered**: `<all_urls>` host permission — rejected
because it grants unnecessary broad access and triggers a more
alarming install permission prompt.

## 2. Extension Architecture

**Decision**: Popup-only architecture with no background service
worker. Structure: `popup/popup.html`, `popup/popup.js`,
`popup/popup.css`, plus `manifest.json` and icons.

**Rationale**: All work (reading cookies, formatting, copying)
happens synchronously when the popup opens. No persistent background
processing, alarms, or event listeners are needed. A service worker
would add complexity with zero benefit.

**Alternatives considered**: Background service worker for caching
cookie data — rejected because cookie reads are fast and the popup
is ephemeral by design.

## 3. Testing Strategy

**Decision**: Jest for unit testing pure JavaScript modules
(formatting, export logic, filtering). Manual testing for Chrome API
integration and popup UI.

**Rationale**: Business logic (cookie formatting, Netscape export,
JSON serialization, search filtering) can be extracted into pure
functions with no Chrome API dependency, making them easily
testable with Jest. Chrome extension popup UI and API interactions
lack reliable automated E2E frameworks; manual testing via
`chrome://extensions` Load Unpacked is the industry standard.

**Alternatives considered**: Puppeteer for E2E — rejected because
Puppeteer cannot interact with extension popups. `jest-chrome` mock
library — rejected due to outdated maintenance; manual mocks of the
2-3 Chrome APIs used are simpler and more reliable.

## 4. Clipboard API

**Decision**: Use `navigator.clipboard.writeText()`.

**Rationale**: Extension popups have their own document context and
are considered focused when open, satisfying the Clipboard API's
user-activation requirement. No extra permissions needed.

**Alternatives considered**: `document.execCommand('copy')` —
rejected because it is deprecated and requires creating a temporary
textarea element.

## 5. Netscape Cookie File Format

**Decision**: Generate the standard 7-field tab-separated format
with header comment.

**Format**:
```
# Netscape HTTP Cookie File
<domain>\t<include_subdomains>\t<path>\t<secure>\t<expiry>\t<name>\t<value>
```

**Key details**:
- Fields separated by literal TAB characters
- Boolean values: uppercase `TRUE`/`FALSE`
- `include_subdomains` is `TRUE` if domain starts with a dot
- Expiry is Unix timestamp (0 for session cookies)
- Compatible with `curl -b cookies.txt`

## 6. Popup UI

**Decision**: Vanilla CSS, ~380px fixed width, system font stack.
No CSS framework.

**Rationale**: Extensions ship all assets locally (no CDN caching),
so every byte of a CSS framework increases the extension size for
no benefit. A popup should be lightweight and fast. System fonts
(`system-ui, -apple-system, sans-serif`) give a native feel.

**Constraints**: Chrome popup max: 800×600px. Use `overflow-y: auto`
on the cookie list container for sites with many cookies.
