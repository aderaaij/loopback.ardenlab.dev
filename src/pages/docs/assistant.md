---
layout: ../../layouts/Docs.astro
title: Connect your assistant
description: "The coach is the AI assistant you already use. It connects to your server as you, reads what you chose to share, and writes plans and workouts back."
path: /docs/assistant/
---

## Choose how to connect

There are two ways, and for any one assistant you need only one of them.

| | Sign in | A token |
|---|---|---|
| **For** | Claude on the web, in the phone apps and in Claude Desktop, all at once. ChatGPT connects the same way | One app on your computer: Claude Desktop through an extension, Claude Code, Cursor, VS Code and others |
| **Your server has to be** | Reachable from the internet over HTTPS: [built-in HTTPS](/docs/reach/#built-in-https-a-server-with-a-domain), or the [Tailscale add-on](/docs/reach/#tailscale-a-server-at-home) with Funnel on | Reachable from that computer. A home network or a tailnet is enough |
| **You do** | Paste the server's address once and approve in the dashboard | Create a token in the dashboard and give it to the app |

So: if your server can be reached from the internet, sign in from Claude or ChatGPT and you are done. If it is only on your home network or tailnet, use Claude Desktop with the extension.

Everything below starts in the dashboard, signed in as yourself: **Settings → AI coach → Connect**. The dialog asks which app you use and shows the setup for it.

## Claude: sign in

This covers Claude on the web, the Claude phone apps and Claude Desktop in one go, because the connection belongs to your Claude account.

1. In the **Connect** dialog, pick **Claude (web, phone, desktop)** and click **Open in Claude**. Claude opens its **Add custom connector** form with the name and your server's address filled in. Add it.
2. In Claude, click **Connect**. Your browser opens your Loopback dashboard, which asks you to sign in if you are not, and then whether to let Claude act as your coach. Choose **Allow**.

![The Connect your coach dialog with Claude selected: the steps, the address to paste, and the Open in Claude button.](../../assets/docs/coach-claude.png)

If the form does not open, do it by hand: in Claude, **Settings → Connectors → Add custom connector**, and paste the address the dialog shows. It is your server's address followed by `/mcp`.

Claude never sees your password. It is handed a token of its own, which you can take away again.

## ChatGPT: sign in

ChatGPT connects the same way from its own connector settings. Add the address from the **Claude (web, phone, desktop)** entry of the dialog as a connector there, and approve it in the dashboard when your browser opens it.

## Claude Desktop: the extension

For a server that cannot be reached from the internet. Claude Desktop cannot send a token to a remote server by itself, so the server hands out a small extension that does.

1. In the **Connect** dialog, pick **Claude Desktop** and choose **Create token & show setup**. Copy the token: it is shown only once.
2. Click **Download** and open the file, `loopback-coach.mcpb`. Claude Desktop shows it with an **Install** button.
3. Install it. The server address is already filled in. Paste the token into **Token**.

Claude Desktop warns that an extension can access your computer and lists the developer as unknown. It shows both for any extension that is installed from a file and is not signed. This one reads no files: it passes messages between Claude Desktop and your server.

Use the sign-in or the extension in Claude Desktop, not both, or the coach is there twice.

## Other tools

Claude Code, Cursor, VS Code and any other MCP client connect with a token. Pick the tool in the **Connect** dialog and it shows a snippet with your server's address and a new token already filled in. [Assistants by hand](/docs/reference/assistants/) has the same setups written out.

<div class="check">

**Check it worked.** Start a new chat with your assistant and ask:

> What did I run this week?

It answers from the workouts your phone uploaded. In the dashboard, **Settings → Devices & tokens** now lists the connection, for example **Coach · Claude**, marked **Coach only**.

</div>

## What the assistant can do

The assistant holds a **coach token**. The server accepts it for what the coach's tools do, and refuses everything else.

- It **can** read your workouts, plans and notes and the health data you share, and create or change plans, watch workouts, notes, shoes, fuelling and illness or injury entries. That includes deleting a recorded workout.
- It **cannot** change your password, create or revoke tokens, change what you share, approve another assistant, download your data as a file, or upload data as if it were your phone.
- It **cannot read what you chose not to share** in the app. The server enforces that on every request.

What the coach reads to answer you goes to the company that runs the assistant, under your account with them. That is the point of connecting one, and it is the largest flow of data out of your server.

The token does not expire. To disconnect an assistant, choose **Revoke** next to it under **Settings → Devices & tokens**.
