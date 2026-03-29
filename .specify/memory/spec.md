# GetMyCookie — Main Specification

**Revision**: 2026-03-29 — Bootstrapped from 001-cookie-dump-extension

## User Stories

### US-001 — View and Copy Cookies for Current Site (P1)
[Source: specs/001-cookie-dump-extension]

As a user browsing a website, I want to quickly view all cookies
associated with the current tab and copy them for debugging, testing,
or transferring my session to another tool.

**Acceptance Criteria**:
1. Clicking the extension icon displays all cookies for the domain
   with name, value, domain, path, expiration, and flags.
2. "Copy All" copies cookies as `Cookie: name=value; ...` header.
3. Clicking a single cookie row copies its `name=value`.
4. Sites with no cookies show an informative empty state.

### US-002 — Export Cookies in Multiple Formats (P2)
[Source: specs/001-cookie-dump-extension]

As a developer, I want to export cookies in JSON, Netscape/curl, or
HTTP header format for use in curl, Postman, or scripts.

**Acceptance Criteria**:
1. Export as JSON produces a valid JSON array of cookie objects.
2. Export as Netscape produces curl-compatible cookie file format.
3. Export as Header String produces `Cookie: ...` format.
4. Export triggers a "Save As" file dialog (default: `cookie.txt`).

### US-003 — Filter and Search Cookies (P3)
[Source: specs/001-cookie-dump-extension]

As a user with many cookies, I want to search and filter by name,
value, or domain to quickly find a specific cookie.

**Acceptance Criteria**:
1. Typing in the search field filters cookies in real-time.
2. Clearing the search shows all cookies again.
3. Copy/Export operates on filtered (visible) cookies only.

## Functional Requirements

- **FR-001**: Extension MUST read and display all cookies for the
  current tab's domain. [Source: specs/001-cookie-dump-extension]
- **FR-002**: Extension MUST display name, value, domain, path,
  expiration, and flags (Secure, HttpOnly, SameSite) for each cookie.
- **FR-003**: Users MUST be able to copy all cookies as HTTP header
  format with a single click.
- **FR-004**: Users MUST be able to copy individual cookie values.
- **FR-005**: Extension MUST support JSON export format.
- **FR-006**: Extension MUST support Netscape/curl export format.
- **FR-007**: Extension MUST support HTTP Cookie header string export.
- **FR-008**: Extension MUST provide real-time search/filter.
- **FR-009**: Extension MUST show visual confirmation on copy.
- **FR-010**: Extension MUST show empty state for sites with no cookies.
- **FR-011**: Extension MUST display HttpOnly cookies.
- **FR-012**: Extension MUST use minimum required permissions.

## Key Entities

- **Cookie**: name, value, domain, path, expirationDate, secure,
  httpOnly, sameSite, session, hostOnly, storeId.
- **Export Format**: header-string, json, netscape.
- **Cookie Collection**: url, domain, cookies[], count.

## Edge Cases

- Subdomains: displays cookies for exact domain and parent domain.
- Long values: truncated at 50 chars with "show full" toggle.
- Multiple tabs: reads from active tab; cookies are per-domain.
- HttpOnly: accessible via chrome.cookies API, flagged in UI.
- Stale data: snapshot on open; refresh button to reload.

## Success Criteria

- SC-001: Cookie list renders < 1s after popup open.
- SC-002: Copy all in 2 clicks or fewer.
- SC-003: Exported data is valid in target tools without editing.
- SC-004: Find a cookie among 50+ in under 5 seconds.
- SC-005: 90% first-time success rate without documentation.

## Assumptions

- Target users are developers/testers who understand cookies.
- Chrome/Chromium only; Firefox/Safari out of scope for v1.
- Entirely client-side; no backend or external requests.
- Manifest V3 format (MV2 deprecated).
- Ephemeral data; no persistence or history.
