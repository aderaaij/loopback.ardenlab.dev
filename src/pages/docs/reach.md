---
layout: ../../layouts/Docs.astro
title: Make it reachable
description: "The phone syncs in the background wherever it is, and an assistant such as Claude connects from its maker's servers. Give the server an address that works from both."
path: /docs/reach/
---

## Choose a way

Dashboard, API and coach share one port, so whichever way you pick covers all three.

| Your server | Use | The phone syncs | Claude and ChatGPT on the web and phone |
|---|---|---|---|
| Is at home, with no domain and no open ports | [The Tailscale add-on](#tailscale-a-server-at-home) | Anywhere, with Tailscale on the phone | Can connect |
| Has a public IP address and a domain name (a VPS) | [Built-in HTTPS](#built-in-https-a-server-with-a-domain) | Anywhere | Can connect |
| Sits behind a reverse proxy or tunnel you already run | [Another way](#another-way) | Anywhere your proxy reaches | Can connect if the address is public |
| Only needs to work at home for now | Nothing: skip this step | On your home network only | Cannot connect |

If you are trying Loopback out, the last row is fine: use `http://<the server's address>:8001` and come back here later. A phone that leaves the house then stops syncing until it is home again, and the coach is limited to apps on your own computer, such as Claude Desktop.

## Tailscale: a server at home

[Tailscale](https://tailscale.com) puts your devices on a private network of their own, called a tailnet. The add-on gives the server a device of its own on that network, with a name and an HTTPS certificate, and nothing to set up on your router.

**1. Switch on two things in your tailnet.** Both are one-time settings in the Tailscale admin console:

- [HTTPS certificates](https://tailscale.com/kb/1153/enabling-https), which also needs MagicDNS.
- [Funnel](https://tailscale.com/kb/1223/funnel) allowed for the server's device. Funnel is what lets an assistant in the cloud reach the coach. Without it everything else still works.

**2. Add one line to `.env`:**

```ini
COMPOSE_FILE=docker-compose.yml:deploy/tailscale/tailscale.yml
```

**3. Start it and open the link from the log:**

```bash
docker compose up -d
docker compose logs tailscale
```

The log shows a link that adds the server to your tailnet. Open it and approve. The link waits until you use it, so there is no hurry.

The server's device is called `loopback`. It now has two entrances:

| Address | Who can reach it | What is there |
|---|---|---|
| `https://loopback.<your-tailnet>.ts.net:8443` | Devices on your tailnet | Everything: the dashboard, the API the phone uses, the coach |
| `https://loopback.<your-tailnet>.ts.net/mcp` | The internet | The coach alone, for assistants that connect from the cloud |

**4. Install Tailscale on your phone** and on any computer you will use the dashboard from, signed in to the same tailnet and switched on.

<div class="check">

**Check it worked.** From a device on your tailnet, open `https://loopback.<your-tailnet>.ts.net:8443`. You get the dashboard's sign-in page, with no certificate warning.

Then, from anywhere:

```bash
curl -i https://loopback.<your-tailnet>.ts.net/mcp
```

The answer is `401 Unauthorized`. That is right: the coach is there and wants a token. A timeout or a certificate error means Funnel or HTTPS certificates are not on yet.

</div>

Only the coach is public, and it answers nothing without a token. The dashboard, the API and every page that takes a password stay on your tailnet. [Network setups](/docs/reference/network/#tailscale-in-detail) lists exactly which paths are published and how to give other people access.

## Built-in HTTPS: a server with a domain

For a server with a public IP address, such as a VPS. Point a domain's DNS at the server, make sure ports 80 and 443 are open, and add two lines to `.env`:

```ini
COMPOSE_FILE=docker-compose.yml:deploy/https/caddy.yml
DOMAIN=loopback.example.com
```

Then start it:

```bash
docker compose up -d
```

This adds a [Caddy](https://caddyserver.com) container that gets a Let's Encrypt certificate and renews it by itself. Everything is then at `https://<DOMAIN>`. Plain-HTTP port 8001 is closed to everything but the server machine itself.

<div class="check">

**Check it worked.** From any device:

```bash
curl https://loopback.example.com/api/health
```

It answers with `"database":"ok"`, and the dashboard opens at the same address without a certificate warning. The first request can take a few seconds while Caddy fetches the certificate.

</div>

<div class="warn">

**The server is now on the internet.** Sign-in is limited to five attempts a minute per client and there is no way to register without the admin, but every account still needs a strong password.

</div>

## Another way

A reverse proxy of your own, a Cloudflare Tunnel, Tailscale on the host without the add-on, or another VPN all work. [Network setups](/docs/reference/network/) has what each one needs. Two rules hold for all of them:

- **No login page in front of the server.** Cloudflare Access, Authelia or a proxy's own password stop the phone app and every assistant, because those can sign in to Loopback and to nothing else. Loopback has its own accounts; let its address through.
- **A certificate devices trust**, when the address starts with `https`. Certificates from Let's Encrypt, Tailscale and Cloudflare are trusted everywhere. One your server signed itself has to be installed on every device first, or the app does not connect.

## Use this address from now on

Open the dashboard at the address you just set up, and do the remaining steps there. Invitation links and the QR code for the phone carry the address the dashboard is open at, so a dashboard open at `localhost` hands out links that only work on the server itself.

<div class="note">

**If you already set `COMPOSE_FILE`.** It replaces Compose's own search for files. If you keep a `docker-compose.override.yml`, add it to the list: `docker-compose.yml:docker-compose.override.yml:deploy/tailscale/tailscale.yml`. On Windows the separator is `;`.

</div>
