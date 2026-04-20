# Roadmap: Intelcom MCP Server

## Overview

Three phases take this project from empty repo to a live MCP server on Smithery. Phase 1 builds the foundation: project scaffold, the Intelcom API client with all defensive layers, and the two core tracking tools with full bilingual and error-handling support. Phase 2 extends with batch tracking, which is a direct fan-out over Phase 1 logic and requires Phase 1 to be stable first. Phase 3 packages and publishes to the Smithery registry.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Scaffold, API client, core tracking tools with full error handling and bilingual output
- [x] **Phase 2: Batch Tracking** - Batch tracking tool with concurrent execution and per-item partial failure handling
- [ ] **Phase 3: Smithery Publishing** - Package server for Smithery registry and publish as a public MCP server

## Phase Details

### Phase 1: Foundation
**Goal**: AI assistants can track any single Intelcom package, getting current status or full history, with human-readable bilingual output and clear errors for every failure mode
**Depends on**: Nothing (first phase)
**Requirements**: TRACK-01, TRACK-02, TRACK-04, TRACK-05, RESP-01, RESP-02, RESP-03, RESP-04, ERR-01, ERR-02, ERR-03, ERR-04, INFRA-01, INFRA-02, INFRA-03
**Success Criteria** (what must be TRUE):
  1. An AI assistant calling `track_package` with a valid tracking ID receives a human-readable status summary including status label, ETA, driver name, location, and delivery flags
  2. An AI assistant calling `get_tracking_history` receives a chronological event list with timestamps, locations, and status labels
  3. Both tools return output in English or French based on the `lang` parameter
  4. Passing an invalid tracking ID returns a clear error before any API call is made
  5. API failures (not found, timeout, network error, Cloudflare HTML response) each return a distinct, helpful error message — never a raw exception or JSON dump
**Plans:** 4 plans
Plans:
- [x] 01-01-PLAN.md — Project scaffold, type definitions, tracking ID validator
- [x] 01-02-PLAN.md — API client with timeout, error classification, Cloudflare handling
- [x] 01-03-PLAN.md — Bilingual text formatter (status, history, ETA)
- [x] 01-04-PLAN.md — MCP server entrypoint with both tools wired to stdio transport

### Phase 2: Batch Tracking
**Goal**: AI assistants can track multiple Intelcom packages in a single call, receiving per-package results concurrently with partial failure handling
**Depends on**: Phase 1
**Requirements**: TRACK-03
**Success Criteria** (what must be TRUE):
  1. An AI assistant calling `track_packages` with N tracking IDs receives N results in a single response, fetched concurrently
  2. If one package lookup fails, the other results are still returned — partial failure does not abort the entire batch
**Plans:** 1 plan
Plans:
- [x] 02-01-PLAN.md — Batch tracking tool with concurrent fetch and partial failure handling

### Phase 3: Smithery Publishing
**Goal**: The MCP server is live on the Smithery registry and any Claude Desktop user can install and use it with no configuration
**Depends on**: Phase 2
**Requirements**: PUB-01, PUB-02, PUB-03
**Success Criteria** (what must be TRUE):
  1. The server appears on smithery.ai and SmitheryBot can introspect its tool list without errors
  2. A user following the README can add the server to Claude Desktop and successfully track a package
  3. The `smithery.yaml` config schema requires no user-supplied configuration (no API keys, no setup)
**Plans:** 2 plans
Plans:
- [x] 03-01-PLAN.md — Package server for npm: smithery.yaml, README, package.json fields, shebang, build verification
- [x] 03-02-PLAN.md — Publish to npm registry and register on Smithery

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 4/4 | Complete | 2026-04-20 |
| 2. Batch Tracking | 1/1 | Complete | 2026-04-20 |
| 3. Smithery Publishing | 2/2 | Complete | 2026-04-20 |
