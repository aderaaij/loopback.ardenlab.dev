---
layout: ../../../layouts/Docs.astro
title: Network setups
description: "What has to reach what, how the two add-ons are put together, and what a reverse proxy, tunnel or VPN of your own has to do."
path: /docs/reference/network/
---

## What has to reach what

| From | To | Needed for |
|---|---|---|
| The phone | The API, on the server's address | Syncing, in the background, wherever the phone is |
| Your browser | The dashboard, on the same address | Everything you do by hand, including approving an assistant |
| An assistant in the cloud (Claude or ChatGPT on the web or phone) | `/mcp`, `/oauth/token` and two documents under `/.well-known/`, over HTTPS on port 443, from the internet | The coach |
| An assistant on your computer (Claude Desktop with the extension, Claude Code, Cursor, VS Code) | `/mcp`, on the same address as the dashboard | The coach |

The third row is the only one that needs anything public, and it needs only those paths. The pages you sign in and approve on are opened by your own browser, so they can stay on a private address. Both add-ons below are built on that.

## Built-in HTTPS in detail

`deploy/https/caddy.yml` adds a [Caddy](https://caddyserver.com) container in front of the server.

- Caddy listens on ports 80 and 443, gets a Let's Encrypt certificate for `DOMAIN` and renews it. Both ports have to be reachable from the internet.
- Everything is public at `https://<DOMAIN>`: dashboard, API and coach.
- The server's own port 8001 is bound to `127.0.0.1`, so plain HTTP is left for a health check on the machine itself and nothing else.
- The server trusts Caddy's `X-Forwarded-For`, so the sign-in limit counts per client and the audit log shows who connected.
- Certificates are kept in the `caddy_data` volume. Losing it means a new certificate; losing it often runs into Let's Encrypt's limits.

## Tailscale in detail

`deploy/tailscale/tailscale.yml` adds a Tailscale container that joins your tailnet as a device of its own, called `loopback` unless `TS_HOSTNAME` says otherwise. It serves two entrances, defined in [`deploy/tailscale/serve.json`](https://github.com/aderaaij/loopback-training-server/blob/main/deploy/tailscale/serve.json):

| Entrance | Reachable from | Passes on |
|---|---|---|
| `https://loopback.<tailnet>.ts.net:8443` | Your tailnet | Everything |
| `https://loopback.<tailnet>.ts.net` (port 443, through Funnel) | The internet | `/mcp`, `/oauth/token`, `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server` |

Tailscale answers every other path on the public entrance itself, with a 404. So the dashboard, the API and every page that takes a password stay on your tailnet, and what is public answers nothing without a token.

When an assistant signs in, the server sends your browser to the approval page on the first entrance: same name, port 8443. That is the `OAUTH_AUTHORIZATION_PORT=8443` the add-on sets. Your browser therefore has to be on the tailnet at that moment.

Other things the add-on does:

- Binds port 8001 to `127.0.0.1`, as the HTTPS add-on does. If your phones were using `http://<machine-name>:8001`, move them to the `:8443` address.
- Keeps the device's identity in the `tailscale_state` volume. Losing that volume means signing the device in again, and a second device by the same name in the admin console.
- Waits for you. Without `TS_AUTHKEY`, the container prints one sign-in link in its log and waits on it for as long as it takes.

Two tailnet settings make it work, both in the Tailscale admin console: [HTTPS certificates](https://tailscale.com/kb/1153/enabling-https) with MagicDNS, and [Funnel](https://tailscale.com/kb/1223/funnel) allowed for the device. Without Funnel the tailnet entrance works all the same, and only assistants in the cloud cannot connect.

### Adding a person on Tailscale

Everything a person does with the server happens on the tailnet entrance: opening their invitation, connecting the app, the app's syncing, and approving an assistant. Three things have to be true for each device they use:

1. **Tailscale is on it**, installed, signed in and switched on.
2. **It has a place on your tailnet.** In the Tailscale admin console, invite the person on the **Users** page, or share the server's device with them from the **Machines** page. Sharing suits someone with a tailnet of their own: they see that one device and nothing else of yours.
3. **It may reach the server's device on TCP port 8443.** A new tailnet lets every device reach every other, and then there is nothing to do. If yours has rules of its own on the **Access controls** page, add one. As a grant, with the Tailscale IP address of the server's device:

   ```json
   { "src": ["sam@example.com"], "dst": ["100.101.102.103"], "ip": ["tcp:8443"] }
   ```

When one of the three is missing, nothing says which. The invitation link does not load, the app reports that it could not reach the server, and an assistant's approval page stays empty. The dashboard's **Invite someone** dialog lists the three with your server's name and port filled in.

### Two names for one server

Each name on a tailnet is a device with rules of its own. If the server can also be reached under another name, for example because Tailscale runs on the host next to the add-on, hand out one address, or give people access to both.

With `PUBLIC_URL` set to the add-on's address (`https://loopback.<tailnet>.ts.net`), a dashboard opened under the other name knows where assistants send people to sign in, and lists that address in the invitation dialog as well.

## Tailscale on the host

Without the add-on: install Tailscale on the server machine and on each phone. Clients use `http://<machine-name>:8001` inside the tailnet, and nothing is on the internet. To add HTTPS:

```bash
tailscale serve --bg --https 8443 8001
```

An assistant in the cloud cannot connect to a server set up this way. That is what the add-on is for.

## A reverse proxy of your own

Put nginx, Traefik or Caddy with a real certificate in front and forward to `127.0.0.1:8001`. Three settings may matter:

- **`FORWARDED_ALLOW_IPS`**: the address the proxy connects from. Without it every client looks like the proxy, so they all share one sign-in limit and the audit log shows the proxy's address.
- **`PUBLIC_URL`**: only if the proxy replaces the `Host` header. The server tells an assistant where to sign in, and reads its own address from the request to do so.
- **`OAUTH_AUTHORIZATION_PORT`** or **`OAUTH_AUTHORIZATION_ORIGIN`**: only if you publish the coach and keep the dashboard private, as the Tailscale add-on does. Publish `/mcp`, `/oauth/token` and the two `/.well-known/` documents, and tell the server where the dashboard is: the port if it is the same name on another port, the origin if it is another name.

## A Cloudflare Tunnel

A tunnel works from behind a home router, with a domain on Cloudflare. Know what it means: Cloudflare ends the HTTPS connection, so it can read the health data passing through. With built-in HTTPS or Tailscale, traffic is decrypted only on your own machine.

[`deploy/demo/docker-compose.public.yml`](https://github.com/aderaaij/loopback-training-server/blob/main/deploy/demo/docker-compose.public.yml) in the repository shows the pattern, with a stricter container setup: an ordinary user, a read-only filesystem and a network with no way out.

## Another VPN

WireGuard, ZeroTier and the like work as a home network does: devices on the VPN use the server's address and port there. Each person's device has to be a peer, let through to that address and port. Assistants in the cloud cannot connect.

## Two rules for every setup

- **No login page in front of the server.** Cloudflare Access, Authelia or a proxy's own password stop the phone app and every assistant: those can sign in to Loopback and to nothing else.
- **A certificate devices trust.** Certificates from Let's Encrypt, Tailscale and Cloudflare are trusted everywhere. One your server signed itself, or one from a certificate authority of your own, has to be installed and trusted on each device first. Without that a browser warns, and the app does not connect.
