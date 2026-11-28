# TablePlus

Free and powerful database tool for working with databases.

## MCP server

TablePlus ships an MCP server at `/Applications/TablePlus.app/Contents/MacOS/tableplus-mcp`. It talks to the running app, so starting it can open TablePlus

Claude Code starts every MCP server in your user config at the start of each session. If you add this one globally, TablePlus pops up whenever an agent or worktree starts

Add it per project instead, in that project's `.mcp.json`:

```bash
claude mcp add tableplus -s project -- /Applications/TablePlus.app/Contents/MacOS/tableplus-mcp
```

Remove a global one with `claude mcp remove tableplus -s user`
