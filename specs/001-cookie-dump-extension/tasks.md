# Tasks: Cookie Dump Chrome Extension

**Input**: Design documents from `/specs/001-cookie-dump-extension/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are included per constitution (Principle II: Testing Standards). Jest unit tests cover all business logic in src/.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Chrome extension**: `popup/` for UI entry point, `src/` for testable modules, `tests/` for Jest tests

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, manifest, and tooling configuration

- [x] T001 Create project directory structure: `popup/`, `src/`, `tests/`, `icons/` per plan.md
- [x] T002 Initialize package.json with Jest and ESLint as dev dependencies in `package.json`
- [x] T003 [P] Configure ESLint for ES2022+ with browser globals in `eslint.config.js`
- [x] T004 [P] Configure Jest with module transforms in `jest.config.js`
- [x] T005 Create Chrome MV3 manifest with `cookies` and `activeTab` permissions, popup action, and icon references in `manifest.json`
- [x] T006 [P] Create placeholder extension icons (16×16, 48×48, 128×128) in `icons/icon16.png`, `icons/icon48.png`, `icons/icon128.png`

**Checkpoint**: Project loads as an unpacked extension in Chrome (empty popup)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Base popup HTML/CSS shell and shared utilities used by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Create popup HTML shell with container structure, link to popup.css and popup.js in `popup/popup.html`
- [x] T008 [P] Create base popup styles: 380px fixed width, system font stack, cookie list container with overflow-y auto, empty state styles, copy confirmation toast in `popup/popup.css`
- [x] T009 Implement cookie retrieval: query active tab URL via `chrome.tabs.query`, fetch cookies via `chrome.cookies.getAll({ url })`, return Cookie[] array in `popup/popup.js` (init function)

**Checkpoint**: Extension opens a styled popup and logs retrieved cookies to console

---

## Phase 3: User Story 1 - View and Copy Cookies (Priority: P1) 🎯 MVP

**Goal**: Display all cookies for the current site and let the user copy them

**Independent Test**: Load extension, navigate to any site with cookies, click icon, verify cookies displayed with all fields, click "Copy All" and verify clipboard contains header string, click single row and verify value copied

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T010 [P] [US1] Unit test for header string formatter: converts Cookie[] to `Cookie: name=value; ...` format, handles empty array, handles special characters in values in `tests/formatters.test.js` (toHeaderString section)

### Implementation for User Story 1

- [x] T011 [US1] Implement `toHeaderString(cookies)` function that converts Cookie[] to HTTP header format (`Cookie: name=value; name2=value2`) in `src/formatters.js`
- [x] T012 [US1] Render cookie list in popup DOM: each row displays name, value (truncated at 50 chars with "show full" toggle), domain, path, expiration (human-readable date or "Session"), and flags (Secure, HttpOnly, SameSite badges) in `popup/popup.js` (renderCookies function)
- [x] T013 [US1] Implement "Copy All" button click handler: format cookies via `toHeaderString()`, copy to clipboard via `navigator.clipboard.writeText()`, show toast confirmation in `popup/popup.js`
- [x] T014 [US1] Implement single cookie row click handler: copy that cookie's `name=value` to clipboard, show toast confirmation with cookie name in `popup/popup.js`
- [x] T015 [US1] Implement empty state: when Cookie[] is empty, display "No cookies found for this site" message with informative icon in `popup/popup.js` (renderEmptyState function)
- [x] T016 [US1] Implement refresh button: re-query cookies and re-render the list when clicked in `popup/popup.js`

**Checkpoint**: User Story 1 is fully functional — view cookies, copy all as header string, copy individual cookies, empty state, refresh

---

## Phase 4: User Story 2 - Export in Multiple Formats (Priority: P2)

**Goal**: Let users export cookies in JSON, Netscape/curl, and header string formats

**Independent Test**: Open popup on a site with cookies, select each export format from dropdown, click Export, paste into text editor and validate format correctness (JSON parses, Netscape works with `curl -b`)

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T017 [P] [US2] Unit test for JSON formatter: converts Cookie[] to valid JSON array with correct fields, handles empty array, handles special characters in `tests/formatters.test.js` (toJSON section)
- [x] T018 [P] [US2] Unit test for Netscape formatter: converts Cookie[] to tab-separated 7-field format with header comment, uses TRUE/FALSE booleans, 0 for session cookie expiry, leading dot for subdomain cookies in `tests/formatters.test.js` (toNetscape section)

### Implementation for User Story 2

- [x] T019 [US2] Implement `toJSON(cookies)` function that converts Cookie[] to pretty-printed JSON array with name, value, domain, path, expirationDate, secure, httpOnly, sameSite fields in `src/formatters.js`
- [x] T020 [US2] Implement `toNetscape(cookies)` function that converts Cookie[] to Netscape cookie file format: header comment line, tab-separated fields (domain, include_subdomains TRUE/FALSE, path, secure TRUE/FALSE, expiry unix timestamp or 0, name, value) in `src/formatters.js`
- [x] T021 [US2] Add export format dropdown (Header String, JSON, Netscape/curl) and "Export" button to popup UI in `popup/popup.html` and `popup/popup.css`
- [x] T022 [US2] Implement Export button click handler: read selected format, call appropriate formatter, copy result to clipboard, show toast confirmation with format name in `popup/popup.js`

**Checkpoint**: User Stories 1 AND 2 both work independently — all three export formats produce valid output

---

## Phase 5: User Story 3 - Filter and Search Cookies (Priority: P3)

**Goal**: Real-time search/filter across cookie name, value, and domain

**Independent Test**: Visit a site with 10+ cookies, type a search term, verify only matching cookies shown, clear search to see all, copy filtered results

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T023 [P] [US3] Unit test for filter function: filters by name match, value match, domain match, case-insensitive, empty query returns all, no matches returns empty array in `tests/filter.test.js`

### Implementation for User Story 3

- [x] T024 [US3] Implement `filterCookies(cookies, query)` function that returns cookies where name, value, or domain contains the query string (case-insensitive) in `src/filter.js`
- [x] T025 [US3] Add search input field to popup header area in `popup/popup.html` and `popup/popup.css`
- [x] T026 [US3] Implement search input event handler: on each keystroke, call `filterCookies()` with current input value, re-render cookie list with filtered results, update "Copy All" and "Export" to operate on filtered cookies only in `popup/popup.js`

**Checkpoint**: All user stories are independently functional — search filters cookies in real-time, copy/export respects active filter

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T027 [P] Add keyboard accessibility: Tab navigation through cookie rows, Enter to copy, Escape to close popup in `popup/popup.js`
- [x] T028 [P] Add cookie count display showing "X cookies" (or "X of Y cookies" when filtered) in popup header in `popup/popup.html` and `popup/popup.js`
- [x] T029 Run all Jest tests and verify passing with >= 80% coverage on `src/` modules
- [x] T030 Run ESLint and fix any warnings or errors across all source files
- [ ] T031 Run quickstart.md validation: load unpacked extension, verify all scenarios from quickstart.md work end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational (Phase 2)
- **User Story 2 (Phase 4)**: Depends on Foundational (Phase 2); uses `src/formatters.js` started in US1 but adds new functions independently
- **User Story 3 (Phase 5)**: Depends on Foundational (Phase 2); works on separate files (`src/filter.js`)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Phase 2 — no dependencies on other stories
- **User Story 2 (P2)**: Can start after Phase 2 — adds to `src/formatters.js` (new functions, no conflicts with US1's `toHeaderString`)
- **User Story 3 (P3)**: Can start after Phase 2 — entirely separate files (`src/filter.js`, `tests/filter.test.js`)

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Formatter/logic modules before popup integration
- Core functionality before UI polish

### Parallel Opportunities

- T003, T004, T006 can run in parallel (different config files)
- T008 can run in parallel with T007 (CSS vs HTML)
- T010 (US1 test) can start as soon as Phase 2 completes
- T017, T018 (US2 tests) can run in parallel (different test sections)
- T023 (US3 test) can start as soon as Phase 2 completes
- US2 and US3 can proceed in parallel after Phase 2 (different files)
- T027, T028 (polish) can run in parallel

---

## Parallel Example: User Story 2

```bash
# Launch both US2 tests together:
Task: "Unit test for JSON formatter in tests/formatters.test.js"
Task: "Unit test for Netscape formatter in tests/formatters.test.js"

# After tests written, implement formatters in parallel with UI:
Task: "Implement toJSON() in src/formatters.js"
Task: "Implement toNetscape() in src/formatters.js"
Task: "Add export dropdown to popup/popup.html"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (view + copy cookies)
4. **STOP and VALIDATE**: Load extension, test on multiple sites
5. Usable MVP ready

### Incremental Delivery

1. Complete Setup + Foundational → Extension loads with empty popup
2. Add User Story 1 → View and copy cookies (MVP!)
3. Add User Story 2 → Export in JSON, Netscape, header formats
4. Add User Story 3 → Search and filter cookies
5. Polish → Accessibility, count display, final validation

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Tests MUST fail before implementation (TDD per constitution)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- `src/formatters.js` is shared between US1 (toHeaderString) and US2 (toJSON, toNetscape) — no conflicts as they are separate exported functions
