---
phase: 01-foundation
plan: 04
subsystem: server
tags: [mcp-server, stdio, tools, entrypoint, integration]
dependency_graph:
  requires: [01-01, 01-02, 01-03]
  provides: [track_package, get_tracking_history, mcp-server]
  affects: []
tech_stack:
  added: []
  patterns: [McpServer, StdioServerTransport, registerTool, isError-pattern]
key_files:
  created: [src/index.ts]
  modified: [tsconfig.json]
decisions:
  - Added "types": ["node"] to tsconfig.json for process.exit support
metrics:
  duration: 4 min
  completed: 2026-04-20
---

# Phase 1 Plan 4: MCP Server Entrypoint Summary

MCP server entrypoint wiring validators, API client, and formatter into two stdio-transported tools with full error handling returning isError on all paths.

## What Was Built

Created `src/index.ts` -- the final assembly point that connects all Phase 1 modules into a working MCP server:

- **track_package tool**: Validates tracking ID, fetches current status via API, formats human-readable summary with ETA, driver, location, and delivery flags
- **get_tracking_history tool**: Same validation and fetch flow, formats chronological event timeline
- **Both tools**: Accept `lang` parameter (en/fr), normalize tracking ID with trim().toUpperCase(), return `isError: true` on all error paths (validation failure, not found, no data, API errors)
- **Stdio transport**: Server connects via StdioServerTransport for MCP protocol communication
- **Error propagation**: API error prefixes (TIMEOUT:, CF_HTML:, NETWORK:, API_ERROR:) pass through to the LLM client for distinct error messages

## Key Implementation Details

- All local imports use `.js` extension (ESM requirement with NodeNext module resolution)
- `type: "text" as const` used for TypeScript literal type narrowing in content arrays
- Zero `console.log` statements -- only `console.error` in main() to avoid corrupting JSON-RPC channel
- Zero `throw` statements inside tool handler callbacks -- all errors caught and returned as `isError: true`
- Tool descriptions written for LLM consumption with imperative voice and examples
- Added `"types": ["node"]` to tsconfig.json compilerOptions for `process.exit` type resolution

## Verification Results

- `npx tsc` compiles with zero errors
- `build/index.js` exists in output directory
- Server starts on stdio and prints "Intelcom MCP server running on stdio" to stderr
- No `console.log` in any src/ file
- No `throw` inside tool handler callbacks
- 8 error return paths all use `isError: true`
- src/index.ts is 158 lines (exceeds 60-line minimum)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Added node types to tsconfig.json**
- **Found during:** Task 1 (compilation)
- **Issue:** `process.exit(1)` in main error handler caused TS2591 -- TypeScript could not find the `process` global without explicit node types
- **Fix:** Added `"types": ["node"]` to tsconfig.json compilerOptions
- **Files modified:** tsconfig.json
- **Commit:** 5961e32

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| 1 | 5961e32 | feat(01-04): create MCP server entrypoint with both tools |

## Self-Check: PASSED
