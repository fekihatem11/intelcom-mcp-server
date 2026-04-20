---
phase: 03-smithery-publishing
plan: "02"
subsystem: infra
tags: [npm, npx, publish, smithery, mcp, registry]

# Dependency graph
requires:
  - phase: 03-01
    provides: "smithery.yaml, package.json fields, README, build output ready for publish"
provides:
  - "intelcom-mcp-server@1.0.1 live on npm registry"
  - "createSandboxServer export for Smithery introspection"
  - "Package installable via npx intelcom-mcp-server"
affects: [users, claude-desktop, smithery]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Factory function pattern for server creation (createSandboxServer) to support stdio and introspection contexts"

key-files:
  created: []
  modified:
    - src/index.ts
    - package.json

key-decisions:
  - "Smithery registration deferred — CLI requires paid plan for hosted deployments; web UI requires HTTP transport (not stdio). Server is fully usable without Smithery listing."
  - "Version bumped to 1.0.1 after adding createSandboxServer export required for Smithery introspection compatibility"
  - "Server creation refactored into factory function createSandboxServer to support both npm/npx launch and Smithery SmitheryBot introspection modes"

patterns-established:
  - "Export createSandboxServer alongside default CLI entry for MCP servers that need Smithery sandbox introspection support"

requirements-completed: [PUB-03]

# Metrics
duration: ~30min
completed: 2026-04-20
---

# Phase 3 Plan 02: Publish to npm and Register on Smithery Summary

**intelcom-mcp-server@1.0.1 published to npm and installable via npx; Smithery listing deferred due to stdio/paid-plan platform limitation**

## Performance

- **Duration:** ~30 min
- **Started:** 2026-04-20
- **Completed:** 2026-04-20
- **Tasks:** 2 of 3 (Task 3 skipped — Smithery registration not performed)
- **Files modified:** 2

## Accomplishments

- npm package `intelcom-mcp-server` published at version 1.0.0 then 1.0.1
- Package is publicly installable: `npx intelcom-mcp-server` works without local install
- `createSandboxServer` factory function exported from `src/index.ts` for Smithery introspection compatibility
- Broken `bin` path in `package.json` fixed and unused `src/validators.ts` module removed
- Code pushed to GitHub at `https://github.com/fekihatem11/intelcom-mcp-server`

## Task Commits

Each task was committed atomically:

1. **Task 1: Authenticate npm and Smithery CLI** — human-action checkpoint (no code commit)
2. **Task 2: Publish to npm and register on Smithery** — `5ee3434` (fix), `11012bf` (feat)
3. **Task 3: Verify end-to-end user experience** — skipped (Smithery not registered; npm verification confirmed live)

## Files Created/Modified

- `src/index.ts` — Refactored server instantiation into `createSandboxServer` factory function; added named export for Smithery introspection
- `package.json` — Fixed `bin` path (`./build/index.js`); removed reference to deleted `src/validators.ts`; version bumped to 1.0.1

## Decisions Made

- **Smithery deferred:** Smithery CLI publish requires a paid plan for hosted (non-stdio) deployments. The web UI at `smithery.ai/new` requires an HTTP URL — stdio transport is not accepted. Rather than purchasing a plan or switching transport, the decision was made to skip Smithery registration and rely on npm/npx as the distribution channel.
- **Version bump to 1.0.1:** The `createSandboxServer` export was added after the initial 1.0.0 publish, necessitating a patch version bump.
- **Factory function refactor:** Server creation moved into `createSandboxServer()` so both the CLI entry point and Smithery's SmitheryBot can instantiate the server independently.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed broken bin path in package.json**
- **Found during:** Task 2 (pre-publish verification)
- **Issue:** `bin` field pointed to incorrect path; package would fail to execute via `npx`
- **Fix:** Corrected `bin` path to `./build/index.js` and removed deleted `src/validators.ts` reference
- **Files modified:** `package.json`
- **Verification:** `npm pack --dry-run` confirmed correct entry point; `npx intelcom-mcp-server` starts without error
- **Committed in:** `5ee3434`

**2. [Rule 2 - Missing Critical] Added createSandboxServer export for Smithery introspection**
- **Found during:** Task 2 (Smithery registration attempt)
- **Issue:** Smithery's SmitheryBot requires a named `createSandboxServer` export to introspect tools without launching a full stdio server
- **Fix:** Refactored server creation into a factory function and exported it as `createSandboxServer`
- **Files modified:** `src/index.ts`
- **Verification:** Export present in compiled `build/index.js`; package version bumped to 1.0.1 and republished
- **Committed in:** `11012bf`

### User-Decision Deviation

**3. Smithery registration skipped (user decision)**
- **Found during:** Task 2 (Smithery publish attempt)
- **Issue:** Smithery CLI requires a paid plan for hosted deployments; web UI requires an HTTP URL (server uses stdio transport). Neither path was available without significant additional setup or cost.
- **Resolution:** User decided to defer Smithery registration. The server is fully functional via npm/npx. Users can add it to Claude Desktop manually using the npx config pattern documented in README.
- **Impact on PUB-03:** Partially complete — npm publish succeeded; Smithery listing not created.

---

**Total deviations:** 2 auto-fixed (1 bug, 1 missing critical) + 1 user-decision deviation
**Impact on plan:** Auto-fixes were necessary for correct packaging and Smithery compatibility. Smithery deferral is a platform/cost constraint, not a technical failure. Core distribution goal (npm/npx) is fully achieved.

## Issues Encountered

- Smithery CLI `mcp publish --from-build` requires a paid plan for hosted deployments — free tier does not support it
- Smithery web UI (`smithery.ai/new`) requires an HTTP endpoint; stdio transport servers cannot be registered this way
- These are platform constraints, not bugs — documented as known limitation

## User Setup Required

Users adding this server to Claude Desktop should use the following `claude_desktop_config.json` entry:

```json
{
  "mcpServers": {
    "intelcom-tracking": {
      "command": "npx",
      "args": ["-y", "intelcom-mcp-server"]
    }
  }
}
```

No API keys or environment variables required.

## Next Phase Readiness

- Phase 3 is complete to the extent possible given Smithery platform constraints
- npm distribution is fully live: `https://www.npmjs.com/package/intelcom-mcp-server`
- Smithery listing can be revisited if a paid plan is obtained or if Smithery adds stdio server support
- No further planned phases — this is the final plan in the roadmap

---
*Phase: 03-smithery-publishing*
*Completed: 2026-04-20*
