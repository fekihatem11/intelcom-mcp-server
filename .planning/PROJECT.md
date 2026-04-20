# Intelcom MCP Server

## What This Is

A public MCP (Model Context Protocol) server that lets AI assistants track Intelcom packages in real-time. It wraps Intelcom's unauthenticated REST API (reverse-engineered from intelcom.ca) and will be published on smithery.ai for anyone to use.

## Core Value

AI assistants can answer "where is my package?" instantly using Intelcom tracking numbers — no browser needed.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Track a single package by tracking ID (status, ETA, driver, location)
- [ ] Get full tracking history for a package (chronological event list)
- [ ] Track multiple packages in a single call (batch tracking)
- [ ] Validate tracking number format before hitting the API
- [ ] Return human-friendly formatted responses (not raw JSON dumps)
- [ ] Support English and French language output
- [ ] Publish to smithery.ai as a public MCP server
- [ ] TypeScript implementation using @modelcontextprotocol/sdk
- [ ] Proper error handling (not found, invalid ID, API timeout, network errors)

### Out of Scope

- Rescheduling or cancelling deliveries — API flags exist but modifying shipments is risky and likely requires auth
- Push notifications or webhooks — MCP is request/response, not event-driven
- Multi-carrier support — this is Intelcom-only; multi-carrier is a different product
- Web UI or dashboard — this is a headless MCP server

## Context

- Intelcom's tracking API is public and unauthenticated: `GET https://intelcom.ca/cfworker/v3/tracking/{tracking_id}`
- Runs on Cloudflare Workers — low latency, globally distributed
- Tracking IDs follow pattern `CRIN` + digits (e.g., `CRIN25122616208825`)
- API returns status codes 0 → 105 → 106 → 108 → 300 → 601 mapping to shipment lifecycle
- Status events include bilingual labels (en/fr), location data, driver info, and ETA
- Full API spec documented in `intelcom-tracking-api.md` in repo root
- Target platform: smithery.ai (public MCP server registry)

## Constraints

- **Tech stack**: TypeScript with @modelcontextprotocol/sdk — dominant choice on Smithery
- **API dependency**: Relies on Intelcom's undocumented public API — could change without notice
- **No auth**: API requires no authentication, so the MCP server needs none either
- **Smithery compatibility**: Must follow Smithery's packaging and deployment requirements

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| TypeScript over Python | More common on Smithery, better MCP SDK ecosystem | — Pending |
| Batch tracking as separate tool | Users often track multiple packages; single tool avoids N sequential calls | — Pending |
| Bilingual support (en/fr) | Intelcom is a Canadian carrier; API already provides both languages | — Pending |
| No reschedule/cancel tools | Modifying shipments via undocumented API is risky | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-19 after initialization*
