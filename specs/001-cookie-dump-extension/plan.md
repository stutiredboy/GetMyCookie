# Implementation Plan: Cookie Dump Chrome Extension

**Branch**: `001-cookie-dump-extension` | **Date**: 2026-03-29 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-cookie-dump-extension/spec.md`

## Summary

Build a Chrome Extension (Manifest V3) that reads all cookies for
the active tab's domain and lets the user view, search, copy, and
export them in multiple formats (HTTP header string, JSON, Netscape/
curl). The extension is popup-only with no backend, no persistent
storage, and minimum permissions (`cookies` + `activeTab`).

## Technical Context

**Language/Version**: JavaScript (ES2022+), HTML5, CSS3
**Primary Dependencies**: Chrome Extensions API (Manifest V3), Jest (dev)
**Storage**: N/A — no persistent storage; all data is ephemeral
**Testing**: Jest for unit tests on pure logic modules; manual testing for Chrome API integration
**Target Platform**: Google Chrome / Chromium-based browsers
**Project Type**: Browser extension (Chrome MV3 popup)
**Performance Goals**: Cookie list rendered < 1s after popup open; instant search filtering
**Constraints**: Popup max 800×600px; no external network requests; minimum permissions
**Scale/Scope**: Single-user local tool; handles sites with 100+ cookies

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality | ✅ PASS | Single-responsibility modules: formatters.js, filter.js, popup.js. Linter/formatter configured via package.json. No dead code by design (greenfield). |
| II. Testing Standards | ✅ PASS | Jest unit tests for all business logic (formatters, filter). Mocks only at Chrome API boundary. 80%+ coverage target on src/ modules. |
| III. UX Consistency | ✅ PASS | Actionable empty state message. Visual copy confirmation. System font stack. Consistent popup layout. No destructive actions in this extension. |
| IV. Performance | ✅ PASS | Cookie read via chrome.cookies.getAll is near-instant. No database queries. No unbounded collections (cookies per domain are finite, typically < 50). Popup renders immediately with vanilla CSS. |
| Quality Gates | ✅ PASS | Lint gate (ESLint), test gate (Jest), build gate (N/A — no build step, raw JS/HTML/CSS). Coverage gate on src/ modules. |

**Post-Phase 1 re-check**: All gates still pass. No service worker,
no database, no build pipeline complexity. Architecture is minimal.

## Project Structure

### Documentation (this feature)

```text
specs/001-cookie-dump-extension/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── chrome-apis.md
└── tasks.md              # Created by /speckit.tasks
```

### Source Code (repository root)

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
```

**Structure Decision**: Chrome extension structure with `popup/` for
UI entry point and `src/` for testable pure-logic modules. This
separates Chrome API–dependent code (popup.js) from testable business
logic (src/). Tests live in a top-level `tests/` directory alongside
the source.

## Complexity Tracking

> No constitution violations. No complexity justifications needed.
