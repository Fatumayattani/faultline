# Faultline — Final Codex Review

Faultline is an Education-track submission for OpenAI Build Week. This document records the final repository review and implementation work completed with Codex on July 21, 2026.

## Primary Codex Session

- **Model:** GPT-5.6 Sol
- **/feedback Session ID:** `019f8395-17af-7d20-b0d6-e4af9f9b292b`
- **Repository:** `Fatumayattani/faultline`
- **Runtime architecture:** No API key, account, database, paid service, or external model call required

## Scope of the Review

Codex inspected the complete repository, including:

- Core gameplay flow
- Challenge data and validation
- Scoring and XP calculations
- Daily progress and replay handling
- Browser storage
- Creator Lab
- Accessibility
- Responsive layouts
- Static server security
- Automated tests
- README accuracy

The existing visual identity and no-API architecture were preserved.

## Work Completed

### Scoring and Progress

- Corrected speed-bonus eligibility so a perfect round requires:
  - No clue usage
  - No incorrect fault selections
  - Correct diagnosis
  - Correct verification strategy
- Prevented scores from producing excessive XP rewards.
- Limited XP rewards to once per challenge per UTC day.
- Added a separate daily reward ledger so replay protection remains intact even after older gameplay history is removed.
- Corrected daily-completion tracking.
- Kept gameplay history bounded to 100 results.

### Storage and Creator Lab

- Added progress normalization for malformed or legacy local-storage data.
- Made unavailable or full browser storage a non-blocking condition.
- Preserved gameplay in memory when persistence is unavailable.
- Preserved the latest valid Creator Lab draft when a temporary edit fails validation.
- Normalized unsafe source URLs before rendering.
- Kept Creator Lab entirely local and API-free.

### Challenge Integrity

- Strengthened challenge validation for:
  - Unique challenge IDs
  - Exactly two answers
  - Exactly one flawed answer
  - A faulty sentence that exists verbatim in the flawed answer
  - Valid categories and difficulty levels
  - Valid diagnosis and verification identifiers
  - Unique verification choices
  - Exactly one correct verification strategy
  - Complete reveal information
  - Valid source URLs
- Replaced three broad source links with more directly supporting references.

### Accessibility and Responsive Design

- Improved keyboard focus restoration after interface rerenders.
- Added visible shared focus states.
- Added screen-reader announcements for:
  - Phase changes
  - Errors
  - Incorrect selections
  - Persistence failures
  - Final scores
- Added appropriate selected, pressed, current, and progress semantics.
- Added reduced-motion support.
- Improved locked-card text contrast.
- Improved tablet navigation and mobile safe-area spacing.

### Server and Security

- Preserved the static no-API server architecture.
- Verified Content Security Policy and security headers.
- Expanded coverage for:
  - `HEAD` requests
  - Traversal attempts
  - Malformed paths
  - Static asset serving
  - Extensionless fallback behavior

## Tests

The automated test suite increased from 12 to 18 passing tests.

Final result:

```text
Tests: 18
Passed: 18
Failed: 0