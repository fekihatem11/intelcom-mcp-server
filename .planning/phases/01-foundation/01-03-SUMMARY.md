---
phase: 01-foundation
plan: 03
subsystem: formatter
tags: [formatter, bilingual, text-output, i18n]
dependency_graph:
  requires: [01-01]
  provides: [formatStatus, formatHistory, formatEta]
  affects: [01-04]
tech_stack:
  added: []
  patterns: [bilingual-labels, status-code-map, relative-eta, locale-formatting]
key_files:
  created:
    - src/formatter.ts
  modified: []
decisions:
  - "Use toLocaleString with en-CA/fr-CA locales for date formatting (no i18n library)"
  - "Fall back to event.label for unknown status codes with console.error log"
  - "Prefer event_local_time over epoch timestamp when available"
metrics:
  duration: "2 min"
  completed: "2026-04-20T04:36:50Z"
  tasks_completed: 1
  tasks_total: 1
  files_created: 1
  files_modified: 0
---

# Phase 1 Plan 3: Bilingual Text Formatter Summary

Bilingual formatter converting TrackingResult data into human-readable plain text with en-CA/fr-CA locale support, relative+absolute ETA, status code mapping with fallback, and edge case handling for empty last_status.

## Task Results

| Task | Name | Commit | Files | Status |
|------|------|--------|-------|--------|
| 1 | Create bilingual text formatter | 4081cda | src/formatter.ts | done |

## What Was Built

### src/formatter.ts (141 lines)

**Exported functions:**
- `formatStatus(result, lang)` - Renders current package status with tracking ID, status label, short label, ETA (absolute + relative), driver name, location, delivery/reschedule flags. Handles empty `last_status` on new shipments with a meaningful message.
- `formatHistory(result, lang)` - Renders reverse-chronological event list. Filters hidden events, shows timestamp, status label, location, and short label for each visible event.
- `formatEta(etaIso, lang)` - Formats ETA as both absolute date (via `toLocaleString` with `en-CA`/`fr-CA`) and relative time ("in X hours", "already passed").

**Internal helpers:**
- `getStatusLabel(event, lang)` - Maps known status codes (0, 105, 106, 108, 300, 601) to bilingual labels. Falls back to `event.label` for unknown codes with `console.error` log.
- `formatLocation(event)` - Extracts city + province from event's package_location.
- `formatEventTime(event, lang)` - Prefers `event_local_time` over epoch timestamp. Uses `new Date(event.timestamp)` directly since API timestamps are in milliseconds.

**Key implementation details:**
- `Object.keys(result.last_status).length > 0` guard prevents crash on new shipments (RESP-04)
- Hidden events filtered via `filter(e => !e.hidden)` before rendering history
- History sorted newest-first: `sort((a, b) => b.timestamp - a.timestamp)`
- All user-visible strings have English and French variants
- No `console.log` anywhere -- only `console.error` for unknown status code logging
- Timestamps used directly as milliseconds (no `/ 1000` division)

## Deviations from Plan

None - plan executed exactly as written.

## Verification

- `npx tsc --noEmit` passes with zero errors
- All 13 acceptance criteria verified programmatically

## Self-Check: PASSED

- [x] src/formatter.ts exists (141 lines)
- [x] Commit 4081cda verified in git log
