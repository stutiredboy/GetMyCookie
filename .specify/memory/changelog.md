# Changelog

## Merged Features Log

### Cookie Dump Chrome Extension — 2026-03-29
**Branch:** 001-cookie-dump-extension
**Spec:** specs/001-cookie-dump-extension

**What was added:**
- View all cookies for the active tab (name, value, domain, path,
  expiration, Secure/HttpOnly/SameSite flags)
- Copy all cookies as HTTP Cookie header string
- Copy individual cookie value by clicking
- Export to file (Save As dialog) in Netscape/curl, JSON, or
  Header String format
- Real-time search/filter by cookie name, value, or domain
- Empty state for sites with no cookies
- Refresh button to re-fetch cookies
- Keyboard accessibility (Tab, Enter, Escape)
- Cookie count display with filter awareness

**New Components:**
- `popup/popup.html`, `popup/popup.js`, `popup/popup.css` — Extension popup UI
- `src/formatters.js` — Export format functions (toHeaderString, toJSON, toNetscape)
- `src/filter.js` — Cookie search/filter logic (filterCookies)
- `tests/formatters.test.js` — 19 unit tests for formatters
- `tests/filter.test.js` — 9 unit tests for filter

**Tasks Completed:** 30/31 tasks (T031 manual validation pending)
