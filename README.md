# Intelcom MCP Server

Track Intelcom packages directly from any AI assistant that supports MCP (Model Context Protocol).

## Install

Add to your MCP client config:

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

**Config file locations:**

| Client | Path |
|--------|------|
| Claude Desktop (macOS) | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Claude Desktop (Windows) | `%APPDATA%\Claude\claude_desktop_config.json` |
| Cursor | Settings > MCP Servers |
| Windsurf | `~/.windsurf/mcp.json` |

Restart your client after adding the config.

## Usage

Ask your AI assistant:

- "Where is my package CRIN25122616208825?"
- "Show me the full tracking history for CRIN25010112345678"
- "Track these three packages: CRIN25010100000001, CRIN25010100000002, CRIN25010100000003"

## Tools

| Tool | Description |
|---|---|
| `track_package` | Current status, ETA, driver, location |
| `get_tracking_history` | Full chronological event list |
| `track_packages` | Track multiple packages in one call |

All tools support English and French output via the `lang` parameter.

No API keys or configuration required.
