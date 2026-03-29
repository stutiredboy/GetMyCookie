# Chrome API Contracts: Cookie Dump Extension

**Date**: 2026-03-29

## Permissions Contract (manifest.json)

```json
{
  "permissions": ["cookies", "activeTab"]
}
```

- `cookies`: Grants access to `chrome.cookies` API
- `activeTab`: Grants temporary host permission for the active tab
  on user click (no broad host_permissions needed)

## API: chrome.tabs.query

**Purpose**: Get the active tab's URL to scope cookie queries.

**Input**:
```
chrome.tabs.query({ active: true, currentWindow: true })
```

**Output**: `Tab[]` — use `tabs[0].url` as the cookie query URL.

**Precondition**: `activeTab` permission granted via user click on
extension icon.

## API: chrome.cookies.getAll

**Purpose**: Retrieve all cookies for a given URL.

**Input**:
```
chrome.cookies.getAll({ url: "<active tab URL>" })
```

**Output**: `Cookie[]` — array of cookie objects with fields:
- `name` (string)
- `value` (string)
- `domain` (string)
- `path` (string)
- `expirationDate` (number, optional — absent for session cookies)
- `secure` (boolean)
- `httpOnly` (boolean)
- `sameSite` ("no_restriction" | "lax" | "strict")
- `session` (boolean)
- `hostOnly` (boolean)
- `storeId` (string)

**Notes**:
- Returns HttpOnly cookies (unlike `document.cookie`)
- Returns cookies for the exact domain and parent domain
- Session cookies have `session: true` and no `expirationDate`

## API: navigator.clipboard.writeText

**Purpose**: Copy formatted cookie data to clipboard.

**Input**: `navigator.clipboard.writeText(text: string)`

**Output**: `Promise<void>`

**Notes**:
- Works in extension popup context without extra permissions
- Popup is considered "focused", satisfying user-activation requirement

## Export Format Contracts

### Header String Format
```
Cookie: name1=value1; name2=value2; name3=value3
```

### JSON Format
```json
[
  {
    "name": "session_id",
    "value": "abc123",
    "domain": ".example.com",
    "path": "/",
    "expirationDate": 1743292800,
    "secure": true,
    "httpOnly": true,
    "sameSite": "lax"
  }
]
```

### Netscape/curl Format
```
# Netscape HTTP Cookie File
.example.com	TRUE	/	TRUE	1743292800	session_id	abc123
.example.com	FALSE	/api	FALSE	0	debug_mode	true
```

Fields (tab-separated):
1. domain
2. include_subdomains (TRUE/FALSE)
3. path
4. secure (TRUE/FALSE)
5. expiry (Unix timestamp, 0 for session)
6. name
7. value
