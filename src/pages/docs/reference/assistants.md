---
layout: ../../../layouts/Docs.astro
title: Assistants by hand
description: "The coach is a plain MCP endpoint, so any client that speaks MCP can use it. These are the setups the dashboard's Connect dialog writes for you, spelled out."
path: /docs/reference/assistants/
---

## The endpoint

The coach is at `/mcp` on the same address as the dashboard, and speaks MCP over streamable HTTP:

```
https://<your-server>/mcp
```

Every request needs a token as `Authorization: Bearer <token>`, and is answered for the account the token belongs to. A request without a valid token gets a 401. `MCP_ENABLED=false` in `.env` removes the endpoint.

Get a token under **Settings → AI coach → Connect** in the dashboard: pick the tool, and it makes a coach token and shows it once. In the examples below, put your server's address and that token in place of the placeholders. A server inside a tailnet or home network has an address like `http://<machine-name>:8001/mcp`.

## Claude Code

```bash
claude mcp add training --scope user --transport http \
  https://<your-server>/mcp \
  --header "Authorization: Bearer <your-token>"
```

`--scope user` makes the coach available in every folder. `add` refuses to overwrite an entry, so after rotating the token run `claude mcp remove training --scope user` first.

## Cursor

In `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "training": {
      "url": "https://<your-server>/mcp",
      "headers": { "Authorization": "Bearer <your-token>" }
    }
  }
}
```

## VS Code

In `.vscode/mcp.json`. The `inputs` block asks for the token on first use and keeps it out of the file, which matters if you commit `.vscode/`:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "training-token",
      "description": "Loopback token",
      "password": true
    }
  ],
  "servers": {
    "training": {
      "type": "http",
      "url": "https://<your-server>/mcp",
      "headers": { "Authorization": "Bearer ${input:training-token}" }
    }
  }
}
```

## Claude Desktop without the extension

The [extension](/docs/assistant/#claude-desktop-the-extension) is the easy way. This is the same connection through a config file and [`mcp-remote`](https://github.com/geelen/mcp-remote), for a Claude Desktop where extensions are switched off. It needs [Node.js](https://nodejs.org) 20.18 or newer.

In Claude Desktop, open **Settings → Developer → Edit config** and add the server. If the file already has an `mcpServers` section, add only the `"training"` entry inside it:

```json
{
  "mcpServers": {
    "training": {
      "command": "npx",
      "args": [
        "-y", "mcp-remote",
        "https://<your-server>/mcp",
        "--header", "Authorization:${AUTH_HEADER}"
      ],
      "env": { "AUTH_HEADER": "Bearer <your-token>" }
    }
  }
}
```

Then quit Claude Desktop completely and open it again; the config is read only at start-up. **Settings → Developer** should list `training` as **Running**.

- **An `http://` address** needs one more argument after the header, `"--allow-http"`, or the helper refuses to connect. That is acceptable inside a tailnet, where traffic is already encrypted, and not on the open internet.
- **The token sits in `env`** because Claude Desktop on Windows mishandles spaces inside `args`.
- **`npx` not found** although Node.js is installed: Claude Desktop does not read your shell profile, so a Node.js from a version manager is invisible to it. Run `which npx` and use that full path as `"command"`.
- **Failed or Not responding:** click **View logs** next to the entry. The usual causes are invalid JSON and Node.js not being found. A 401 in the log means the token is wrong or `Bearer ` is missing in front of it.

## Any other client

Anything that takes a streamable-HTTP address and a bearer header works the same way: Cline, the OpenAI Agents SDK, LangChain's MCP adapters and so on. The model behind the client is your choice.

To look at the coach's tools without an assistant, use the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector
```

## Signing in instead of a token

Claude and ChatGPT sign in with OAuth and never see a token of yours: [Connect your assistant](/docs/assistant/) has the steps. What the server implements:

- OAuth 2.1 with PKCE. The server tells the client where to sign in through `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`.
- The token it hands out is a coach token. There are no refresh tokens; the token does not expire and is revoked in the dashboard.
- A client has to identify itself with a published client document. An assistant Loopback does not know is shown by its web address on the approval page, with a warning.
- Clients that expect to register themselves with the server first are not supported, and neither are ones that want the answer sent to an address scheme of their own instead of `https`.
- An admin account cannot approve an assistant. The coach belongs to an account that trains.

This has been used with Claude and with ChatGPT.

## Running the coach on its own

Only for a client that starts the server itself over stdio, or to run the coach on another machine than the API. It needs [uv](https://docs.astral.sh/uv/).

```bash
cd mcp
cp config/.env.example config/.env   # TRAINING_API_URL and TRAINING_API_KEY
uv run start
```

`TRAINING_API_KEY` is a token for the account the coach acts as when the caller sends no `Authorization` header, which is always the case over stdio. `MCP_TRANSPORT=http` serves streamable HTTP at `/mcp` instead (`MCP_HOST` and `MCP_PORT`, default 8590), passing each caller's own header on to the API. `REQUIRE_AUTH_HEADER=true` switches the fallback to `TRAINING_API_KEY` off.
