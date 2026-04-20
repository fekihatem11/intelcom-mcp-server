# Requirements: Intelcom MCP Server

**Defined:** 2026-04-19
**Core Value:** AI assistants can answer "where is my package?" instantly using Intelcom tracking numbers

## v1 Requirements

### Tracking

- [ ] **TRACK-01**: User can get current package status by tracking ID (status label, ETA, driver name, location, delivery flags)
- [ ] **TRACK-02**: User can get full tracking history for a package (chronological event list with timestamps, locations, status labels)
- [ ] **TRACK-03**: User can track multiple packages in a single call (batch tracking with concurrent execution)
- [ ] **TRACK-04**: User can choose English or French for tool output
- [ ] **TRACK-05**: Tracking ID is validated before hitting the API (format check, clear error for invalid IDs)

### Response Quality

- [ ] **RESP-01**: Tool responses are human-readable plain text, not raw JSON
- [ ] **RESP-02**: ETAs are shown in relative and absolute terms
- [ ] **RESP-03**: Unknown status codes are handled gracefully with fallback to raw label
- [ ] **RESP-04**: Empty `last_status` (new shipments) is handled without errors

### Error Handling

- [x] **ERR-01**: Package not found returns a clear, helpful error message
- [x] **ERR-02**: API timeouts are caught and reported clearly
- [x] **ERR-03**: Non-JSON responses (Cloudflare challenge pages) are handled gracefully
- [x] **ERR-04**: Network errors are caught and reported clearly

### Infrastructure

- [ ] **INFRA-01**: MCP server uses stdio transport
- [ ] **INFRA-02**: No stdout logging (all logging to stderr only)
- [ ] **INFRA-03**: Tool descriptions are optimized for LLM consumption

### Publishing

- [ ] **PUB-01**: Server is packaged with valid `smithery.yaml`
- [ ] **PUB-02**: README with usage examples and Claude Desktop integration instructions
- [ ] **PUB-03**: Published to smithery.ai as a public server

## v2 Requirements

### Enhanced Tracking

- **TRACK-06**: Support additional tracking ID prefixes beyond CRIN as they're discovered
- **TRACK-07**: Rate limiting awareness (detect and back off if Cloudflare blocks)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Reschedule/cancel deliveries | Undocumented write operations on a reverse-engineered API — risky |
| Push notifications | MCP is request/response, not event-driven |
| Multi-carrier support | Different product entirely; this is Intelcom-only |
| Response caching | Stale delivery data is worse than a slow response |
| Web UI / dashboard | This is a headless MCP server |
| OAuth / API keys | Intelcom's API is unauthenticated |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| TRACK-01 | Phase 1 | Pending |
| TRACK-02 | Phase 1 | Pending |
| TRACK-03 | Phase 2 | Pending |
| TRACK-04 | Phase 1 | Pending |
| TRACK-05 | Phase 1 | Pending |
| RESP-01 | Phase 1 | Pending |
| RESP-02 | Phase 1 | Pending |
| RESP-03 | Phase 1 | Pending |
| RESP-04 | Phase 1 | Pending |
| ERR-01 | Phase 1 | Complete |
| ERR-02 | Phase 1 | Complete |
| ERR-03 | Phase 1 | Complete |
| ERR-04 | Phase 1 | Complete |
| INFRA-01 | Phase 1 | Pending |
| INFRA-02 | Phase 1 | Pending |
| INFRA-03 | Phase 1 | Pending |
| PUB-01 | Phase 3 | Pending |
| PUB-02 | Phase 3 | Pending |
| PUB-03 | Phase 3 | Pending |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19
- Unmapped: 0

---
*Requirements defined: 2026-04-19*
*Last updated: 2026-04-19 after roadmap creation*
