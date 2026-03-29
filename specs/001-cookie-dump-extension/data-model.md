# Data Model: Cookie Dump Chrome Extension

**Date**: 2026-03-29
**Feature**: 001-cookie-dump-extension

## Entities

### Cookie

Represents a single browser cookie as returned by the Chrome
cookies API.

| Field       | Type    | Description                                      |
|-------------|---------|--------------------------------------------------|
| name        | string  | Cookie name                                      |
| value       | string  | Cookie value                                     |
| domain      | string  | Domain scope (leading dot = includes subdomains) |
| path        | string  | URL path scope                                   |
| expirationDate | number | Unix timestamp; absent for session cookies     |
| secure      | boolean | Requires HTTPS                                   |
| httpOnly    | boolean | Not accessible via document.cookie               |
| sameSite    | string  | "no_restriction", "lax", or "strict"             |
| session     | boolean | True if no expiration (session cookie)            |
| hostOnly    | boolean | True if exact domain match only (no subdomain)   |
| storeId     | string  | Cookie store identifier                          |

**Source**: `chrome.cookies.Cookie` type from Chrome Extensions API.

### ExportFormat

Represents a supported output format for cookie export.

| Value          | Output Type    | Description                          |
|----------------|----------------|--------------------------------------|
| header-string  | clipboard text | `Cookie: name=value; name2=value2`   |
| json           | clipboard text | JSON array of cookie objects         |
| netscape       | clipboard text | Netscape/curl 7-field tab-separated  |

### CookieCollection

A runtime grouping of cookies for a specific URL, not persisted.

| Field   | Type       | Description                            |
|---------|------------|----------------------------------------|
| url     | string     | The URL used to query cookies          |
| domain  | string     | Extracted domain from the active tab   |
| cookies | Cookie[]   | Array of Cookie entities               |
| count   | number     | Total number of cookies in collection  |

## Relationships

```
CookieCollection 1──* Cookie
ExportFormat is used to serialize CookieCollection
```

## State Transitions

No persistent state. The data lifecycle is:

1. User clicks extension icon → popup opens
2. Popup queries `chrome.cookies.getAll({ url })` → CookieCollection
3. User interacts (filter, copy, export) → read-only operations
4. User closes popup → all data discarded

No data is written to storage, synced, or persisted between sessions.

## Validation Rules

- Cookie names and values are opaque strings; no validation needed
  (they come directly from the browser's cookie store).
- ExportFormat must be one of the three defined values.
- URL for cookie query must be a valid HTTP/HTTPS URL (guaranteed by
  the active tab's URL from `chrome.tabs.query`).
