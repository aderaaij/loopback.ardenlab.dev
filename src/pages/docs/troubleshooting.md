---
layout: ../../layouts/Docs.astro
title: Troubleshooting
description: "What to check when a step does not work, ordered by where you notice it: the server, the address, the phone, the assistant."
path: /docs/troubleshooting/
---

## Start here

Two checks settle most questions.

**Is the server up?** On the server machine:

```bash
curl http://localhost:8001/api/health
```

An answer with `"database":"ok"` means the server and its database are running. No answer means the server is not: see [The server](#the-server).

**Can this device reach it?** Open the dashboard's address in a browser on the device that has the problem: the phone, or the computer you approve an assistant on. If the sign-in page does not appear there, nothing else on that device will work either, and the cause is the network, not Loopback: see [The address](#the-address).

## The server

**Nothing answers on port 8001.** Look at the state and the log:

```bash
docker compose ps
docker compose logs app
```

- If the `app` container keeps restarting, the last lines of the log say why.
- If the port is taken by something else, set `API_PORT` in `.env` to a free one and run `docker compose up -d`.
- With the HTTPS or Tailscale add-on, port 8001 answers only on the server machine itself. That is intended: other devices use the HTTPS address.

**The health check says `"database":"error"`.** The server runs and cannot reach PostgreSQL. `docker compose logs db` shows whether the database started. If you changed `POSTGRES_PASSWORD` in `.env` after the first start, change it back: the database keeps the password it was created with.

**The log says it cannot locate a revision.** The database was changed by a newer version than the one that is running. Set `IMAGE_TAG` to the newer version again, or [go back properly](/docs/upgrading/#going-back). Do one or the other soon: the server restarts in a loop until you do, and older versions write a backup at every restart.

**I lost the admin password.** Set a new one from the server machine:

```bash
docker compose exec app python -m app.cli set-password admin
```

**Route maps show an "API key required" watermark.** The map tiles come from CARTO, which wants a free API key. Set `CARTO_API_KEY` in `.env`, or use another provider with `MAP_TILE_URL`. See [Configuration](/docs/reference/configuration/#maps).

## The address

**An invitation link opens nothing at all.** The page behind the link is on your server, so a device that cannot reach the server shows nothing, not even an error from Loopback. Check, in this order:

1. The link starts with the address other devices use, not `localhost`. If it does not, withdraw the invitation and make a new one with the dashboard open at the right address.
2. The device is on the network the address needs: your Wi-Fi, your tailnet, your VPN.
3. On Tailscale, the device is allowed to reach the server on port 8443. See [Adding a person on Tailscale](/docs/reference/network/#adding-a-person-on-tailscale).

**`https://loopback.<tailnet>.ts.net:8443` gives a certificate error.** Check that HTTPS certificates are switched on for your tailnet. It is a one-time setting in the Tailscale admin console, together with MagicDNS.

**The browser warns about the certificate, and the app does not connect.** The server's certificate is one its devices do not trust, such as one you signed yourself. Install and trust it on each device, or use a setup that gets a trusted certificate: built-in HTTPS or Tailscale.

**A login page that is not Loopback's appears first.** Something in front of the server asks for its own sign-in: Cloudflare Access, Authelia, a proxy's password. The phone app and assistants cannot pass it. Let Loopback's address through without it.

## The phone

**The app cannot reach the server.**

- Open the dashboard's address in Safari on the phone. If that fails, see [The address](#the-address).
- On the sign-in screen, check that `http` or `https` matches your server, and that the port is there if it is not the standard one.
- On a home network, allow Loopback under iOS Settings → Privacy & Security → Local Network.
- On Tailscale, check that the Tailscale app is switched on.

**The QR code says it has expired.** A code works once and for five minutes. Choose **New code** in the dashboard and scan again.

**Workouts or health data do not arrive.**

- In the dashboard, open **Settings** and look at **Data received**. It lists the first and latest day the server has of each kind of data, so you can see which kind stopped.
- In the Health app, open **Sharing → Apps → Loopback** and check that the categories you expect are switched on. iOS does not tell an app when read access is denied.
- In Loopback's Settings, check that the kind of data is switched on.
- Open the app. That starts a sync straight away; background sync runs when iOS allows it.

**Planned workouts are not on the watch.** Allow workout scheduling when the app asks, keep the watch near the phone, and give it a minute after the phone has synced. Scheduled workouts show up in the Workout app on the watch.

**The app says the server is out of date.** A feature in the app needs a newer server. [Upgrade the server](/docs/upgrading/).

The [support page](/support/) has more about the app.

## The assistant

**Claude or ChatGPT cannot connect, or says the server cannot be reached.** They connect from their maker's servers, so the address has to work from the internet, over HTTPS, on the standard port. Check from a network outside your own:

```bash
curl -i https://<your-server>/mcp
```

`401 Unauthorized` is the right answer. A timeout means the address is not public. With the Tailscale add-on, check that Funnel is allowed for the server's device. A server that is only on your home network or tailnet cannot be connected this way; use [Claude Desktop with the extension](/docs/assistant/#claude-desktop-the-extension).

**The page that should ask me to approve stays empty.** That page is on the dashboard's address, and your browser opens it. The device you are on cannot reach the dashboard: on Tailscale, switch Tailscale on, or do the approval on a device that is on your tailnet.

**The assistant says the token was rejected.** The token was mistyped or revoked. Make a new one under **Settings → AI coach → Connect** and replace it in the app.

**The Claude Desktop extension shows an error or has no tools.** The computer cannot reach the server. Open the dashboard's address in a browser on that computer to confirm, then restart Claude Desktop once it is reachable.

**The coach says it has no sleep, weight or nutrition data.** It is given tools only for the kinds of data you share. Switch the kind on in the app's Settings and let the phone sync.

**The coach is there twice in Claude Desktop.** Both the sign-in and the extension are set up. Remove one of them.

## Still stuck

Open an issue for the [server](https://github.com/aderaaij/loopback-training-server/issues) or the [app](https://github.com/aderaaij/loopback-training-app/issues). Say which step you are on, your server version from `/api/health`, and what the check at the end of that step showed. Leave out addresses, passwords and health data, since issues are public.
