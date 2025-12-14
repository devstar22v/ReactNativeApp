# rndev MCP Server

This is the rndev MCP server, which is a server that can be used to interact with rndev from other tools.

## Supported Tools

- Searching bookmarks
- Adding and removing bookmarks from lists
- Attaching and detaching tags to bookmarks
- Creating new lists
- Creating text and URL bookmarks

Currently, the MCP server only exposes tools (no resources).

## Usage with Claude Desktop

From NPM:

```json
{
  "mcpServers": {
    "rndev": {
      "command": "npx",
      "args": [
        "@rndev/mcp",
      ],
      "env": {
        "rndev_API_ADDR": "https://<YOUR_SERVER_ADDR>",
        "rndev_API_KEY": "<YOUR_TOKEN>"
      }
    }
  }
}
```

From Docker:

```json
{
  "mcpServers": {
    "rndev": {
      "command": "docker",
      "args": [
        "run",
        "-e",
        "rndev_API_ADDR=https://<YOUR_SERVER_ADDR>",
        "-e",
        "rndev_API_KEY=<YOUR_TOKEN>",
        "ghcr.io/rndev-app/rndev-mcp:latest"
      ]
    }
  }
}
```
