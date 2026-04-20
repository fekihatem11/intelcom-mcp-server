---
phase: 01-foundation
plan: "02"
subsystem: api-client
tags: [http, fetch, timeout, error-handling, cloudflare]
dependency_graph:
  requires: [src/types.ts]
  provides: [src/api.ts]
  affects: [src/index.ts]
tech_stack:
  added: []
  patterns: [AbortController timeout, Content-Type guard, error prefix classification]
key_files:
  created: [src/api.ts]
  modified: []
decisions:
  - "Error prefixes (TIMEOUT:, CF_HTML:, NETWORK:, API_ERROR:) used for string-based classification instead of custom error classes"
  - "Content-Type checked before .json() to avoid SyntaxError on Cloudflare HTML pages"
  - "clearTimeout in both success and catch paths to prevent timer firing after success"
metrics:
  duration: "2 minutes"
  completed: "2026-04-20"
  tasks_completed: 1
  tasks_total: 1
  files_created: 1
  files_modified: 0
---

# Phase 1 Plan 2: API Client Summary

fetchTracking function with AbortController timeout (10s), Content-Type guard before JSON parse, and four error prefixes (TIMEOUT, CF_HTML, NETWORK, API_ERROR) for string-based classification by callers.

## Tasks Completed

| Task | Name | Commit | Key Files |
|------|------|--------|-----------|
| 1 | Create API client with error classification | 87221db | src/api.ts |

## Verification Results

- `npx tsc --noEmit` passed with zero errors
- `fetchTracking` exported from api.ts
- All four error categories have distinct prefixes (TIMEOUT:, CF_HTML:, NETWORK:, API_ERROR:)
- `clearTimeout(timeout)` appears twice (success + catch paths)
- Content-Type check occurs before `.json()` call
- `encodeURIComponent(trackingId)` prevents URL injection
- `User-Agent` header set to reduce Cloudflare challenge risk
- No `console.log` in file

## Deviations from Plan

None - plan executed exactly as written.

## Key Artifacts

**src/api.ts** - Single exported function `fetchTracking(trackingId: string): Promise<TrackingApiResponse>`. Uses native fetch with AbortController for 10-second timeout. Checks Content-Type header before calling `.json()` to detect Cloudflare HTML challenge pages. Classifies errors into four categories via message prefixes: TIMEOUT (AbortError), CF_HTML (non-JSON response), NETWORK (TypeError from DNS/connection failures), API_ERROR (catch-all). Returns the full TrackingApiResponse envelope for the caller to check `data.code` for not-found handling.

## Known Stubs

None.

## Self-Check: PASSED

File src/api.ts verified present on disk. Commit hash 87221db confirmed in git log.
