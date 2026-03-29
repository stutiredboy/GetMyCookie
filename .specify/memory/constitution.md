<!--
Sync Impact Report
- Version change: 0.0.0 → 1.0.0
- Modified principles: N/A (initial creation)
- Added sections:
  - Principle I: Code Quality
  - Principle II: Testing Standards
  - Principle III: User Experience Consistency
  - Principle IV: Performance Requirements
  - Section: Quality Gates
  - Section: Development Workflow
  - Section: Governance
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ no changes needed (Constitution Check section is generic)
  - .specify/templates/spec-template.md ✅ no changes needed (success criteria already support performance metrics)
  - .specify/templates/tasks-template.md ✅ no changes needed (polish phase already includes performance optimization)
- Follow-up TODOs: None
-->

# GetMyCookie Constitution

## Core Principles

### I. Code Quality

All production code MUST adhere to the following non-negotiable standards:

- Every module MUST have a single, clear responsibility. Functions MUST
  do one thing and do it well.
- All public APIs MUST use descriptive, intention-revealing names.
  Abbreviations are prohibited unless they are universally understood
  domain terms.
- Code MUST be formatted consistently using the project's configured
  linter and formatter. Unformatted code MUST NOT be merged.
- Dead code, commented-out code, and unused imports MUST be removed
  before merge. No "just in case" code.
- Dependencies MUST be explicitly declared and version-pinned.
  Transitive dependency conflicts MUST be resolved immediately.
- Every function MUST handle errors explicitly. Silent failures
  (swallowed exceptions, ignored return values) are prohibited.

**Rationale**: Consistent, clean code reduces cognitive load, prevents
defect accumulation, and makes the codebase accessible to all
contributors regardless of when they join the project.

### II. Testing Standards

All features MUST be accompanied by tests that verify correctness:

- Unit tests MUST cover all business logic. Each unit test MUST be
  isolated, deterministic, and fast (< 100ms per test).
- Integration tests MUST verify interactions between components,
  including database queries, API calls, and service boundaries.
- Test names MUST describe the scenario and expected outcome
  (e.g., `test_login_with_expired_token_returns_401`).
- Tests MUST NOT depend on execution order or shared mutable state.
- Mocks MUST only be used at system boundaries (external APIs, file
  system, network). Internal module interactions MUST be tested with
  real implementations.
- Code coverage MUST NOT decrease on any merge. New code SHOULD target
  a minimum of 80% line coverage.

**Rationale**: A robust test suite is the primary safeguard against
regressions. Tests serve as living documentation of intended behavior
and enable confident refactoring.

### III. User Experience Consistency

All user-facing interfaces MUST provide a coherent, predictable
experience:

- Error messages MUST be actionable: they MUST tell the user what went
  wrong and what they can do about it. Technical jargon is prohibited
  in user-facing text.
- All user interactions MUST provide feedback within 200ms (loading
  indicator, progress bar, or acknowledgment).
- UI components MUST follow established patterns within the project.
  New patterns MUST be justified and documented before adoption.
- All user-facing text MUST use consistent terminology. A glossary
  MUST be maintained if the domain has specialized terms.
- Accessibility standards (WCAG 2.1 AA minimum) MUST be met for all
  user-facing interfaces.
- Destructive actions MUST require explicit user confirmation.

**Rationale**: Inconsistent UX erodes user trust and increases support
burden. Predictable interfaces reduce learning curves and error rates.

### IV. Performance Requirements

All features MUST meet defined performance targets:

- API responses MUST complete within 200ms at p95 under expected load.
- Page/screen renders MUST achieve First Contentful Paint under 1.5s
  on standard connections.
- Memory usage MUST NOT grow unboundedly. All long-running processes
  MUST have defined memory ceilings.
- Database queries MUST NOT perform full table scans on tables
  exceeding 10,000 rows. All queries MUST use appropriate indexes.
- Batch operations MUST be paginated or streamed. No unbounded
  in-memory collection of results.
- Performance regressions MUST be caught before merge. Critical paths
  MUST have benchmarks that run in CI.

**Rationale**: Performance is a feature. Degraded performance directly
impacts user experience, operational costs, and system reliability.

## Quality Gates

All code changes MUST pass the following gates before merge:

- **Lint gate**: Zero linter warnings or errors.
- **Test gate**: All existing and new tests pass. No skipped tests
  without a linked tracking issue.
- **Coverage gate**: Line coverage MUST NOT decrease. New files MUST
  have >= 80% coverage.
- **Review gate**: At least one approving review from a team member
  who did not author the change.
- **Performance gate**: No measurable regression on critical-path
  benchmarks (when benchmarks exist).
- **Build gate**: Production build completes without warnings.

## Development Workflow

The development process MUST follow these practices:

- **Branch strategy**: One branch per feature or fix. Branch names
  MUST follow the pattern `[issue-number]-short-description`.
- **Commit hygiene**: Each commit MUST represent a single logical
  change. Commit messages MUST follow conventional commit format
  (`type: description`).
- **PR scope**: Pull requests SHOULD contain fewer than 400 lines of
  diff. Larger changes MUST be split into reviewable increments.
- **Documentation**: Public APIs and non-obvious logic MUST be
  documented inline. Architecture decisions MUST be recorded.
- **Dependency updates**: Dependencies MUST be reviewed and updated
  at least monthly. Security patches MUST be applied within 48 hours
  of disclosure.

## Governance

This constitution is the authoritative source of development standards
for the GetMyCookie project. All practices, reviews, and tooling
decisions MUST comply with these principles.

- **Amendments**: Any change to this constitution MUST be proposed as
  a pull request, reviewed by at least two team members, and include
  a migration plan for existing code if the change is backward
  incompatible.
- **Versioning**: The constitution follows semantic versioning.
  MAJOR for principle removals or incompatible redefinitions,
  MINOR for new principles or material expansions,
  PATCH for clarifications and wording fixes.
- **Compliance review**: All pull requests and code reviews MUST
  verify compliance with these principles. Violations MUST be
  resolved before merge.
- **Exceptions**: Any deviation from these principles MUST be
  documented with rationale in the Complexity Tracking section of the
  relevant implementation plan.

**Version**: 1.0.0 | **Ratified**: 2026-03-29 | **Last Amended**: 2026-03-29
