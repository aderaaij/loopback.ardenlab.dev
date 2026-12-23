---
layout: ../../../layouts/Docs.astro
title: Security
description: "What the server is built to protect and from whom, what leaves it, and where its protection stops. It holds health data, so this page is plain about the limits."
path: /docs/reference/security/
---

## Who is trusted

Whoever runs the machine and the admin account can read everything. The database is theirs, and an admin can reset any account's password. Loopback is built for a household or a small group that trusts its admin, not for strangers sharing one server.

## What it protects

**One person from another.** Every row belongs to an account, and every request is answered for the account its token belongs to. A member cannot read or change another member's data. The admin screens show when someone last synced and which devices they have, not their workouts.

**The server from people without an account.** Without a token the server answers only a health check, the sign-in form, first-run setup (which closes for good once an admin exists), trading in a QR code or an invitation someone was given, the steps by which an assistant signs in, and the dashboard's own files. Sign-in is limited to five attempts a minute per client address. There is no open registration.

**Your account from a lost credential.** Passwords are stored as argon2 hashes. Tokens are random, shown once and stored only as a SHA-256 hash. Each device and each assistant has its own token, revocable one at a time. A QR code for the phone works once and for five minutes; an invitation once and for seven days.

**Your account from the assistant you connect.** An assistant gets a coach token, which is refused everywhere except the requests the coach's tools make. It cannot create or revoke tokens, change what you share, approve another assistant, download your data as a file or upload data as if it were your phone. Within that it can do what a coach does, which includes rewriting a plan and deleting a workout. What it can read follows what you share in the app. [Accounts and tokens](/docs/reference/tokens/) has the detail.

## What leaves the server

The server talks to its own database, and the coach inside it talks to the server's own API. There is no telemetry, no update check and no licence check.

It makes one connection to the outside. When an assistant signs in, the server fetches the small public document in which that assistant describes itself, from the https address the assistant gives. The request carries none of your data, though whoever runs that address sees your server's. Only public addresses are fetched, never one on your own network. Anyone who can reach the sign-in can name an address this way. If you block the server's way out, assistants can no longer sign in; the phone app, the dashboard and an assistant that was given a token go on working.

Your data leaves in four ways, each of your choosing:

- **To your AI assistant.** Whatever the coach reads to answer you goes to the company that runs the assistant, under your account with them. That is the point of connecting one, and it is the largest flow of data out of the server.
- **As a file you download.** **Settings → Your data** in the dashboard gives you everything stored for you as a zip. It is not encrypted, and the GPS routes in it show where you live. It holds no password, no token and nothing of another athlete.
- **To the map tile provider, from your browser.** A route is drawn on map tiles that your browser fetches, by default from CARTO. The provider sees your browser's address and which tiles it asked for, which shows roughly where the route is. `MAP_TILE_URL` selects another provider, or tiles you host.
- **To whatever stands in front of the server.** With built-in HTTPS or Tailscale, traffic is decrypted only on your machine. A service that ends the HTTPS connection for you, such as a Cloudflare Tunnel, can read what passes through it.

## Where the protection stops

- **Plain HTTP is allowed.** The server listens on HTTP and leaves encryption to what you put in front of it. On a network you do not fully trust, use one of the [HTTPS setups](/docs/reach/).
- **There is no second factor.** An account is a username and a password. On a server that is reachable from the internet, every account needs a strong one.
- **The dashboard keeps its token in the browser's local storage.** A script injected into the dashboard's page could read it. The dashboard loads no third-party scripts, and tells the browser to run only scripts that come from the server itself.
- **Nothing is encrypted at rest by the server.** The database and the nightly backups are as safe as the disk they are on. Keep backups somewhere only you can read.
- **Behind a proxy the sign-in limit needs one setting.** Unless `FORWARDED_ALLOW_IPS` names the proxy, every client shares one limit and the audit log shows the proxy's address. Both add-ons set it for you.
- **The container runs as root by default**, on the ordinary Docker network, so it can reach what its host can reach. The repository's [`deploy/demo/docker-compose.public.yml`](https://github.com/aderaaij/loopback-training-server/blob/main/deploy/demo/docker-compose.public.yml) shows a stricter setup that a server with one fixed way in can copy.
- **A read-only account** is refused every change and the download of its data as a file. It can still read everything it holds.

## How this was checked

The claims about tokens and accounts are covered by the server's test suite. One test walks every route in the server and expects a coach token to be refused outside its list, another does the same for read-only accounts, and others check that one account cannot reach another's data.

Nobody outside the project has reviewed the code for security. If you do, the maintainer would like to hear what you find.

## Reporting a problem

Please do not open a public issue for a security problem. Use **Report a vulnerability** under the server repository's [Security tab](https://github.com/aderaaij/loopback-training-server/security), which sends a private report to the maintainer. Reports about the iPhone app are welcome there too.

This is a one-person project with no bounty. Expect an answer within a week. Only the latest release gets security fixes.

The repository's [SECURITY.md](https://github.com/aderaaij/loopback-training-server/blob/main/SECURITY.md) is the authoritative version of this page.
