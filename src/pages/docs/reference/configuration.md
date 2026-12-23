---
layout: ../../../layouts/Docs.astro
title: Configuration
description: "Every setting the server reads. They all live in the .env file next to docker-compose.yml, all have a default, and take effect after docker compose up -d."
path: /docs/reference/configuration/
---

## How settings work

Docker Compose reads `.env` in the server's directory. `.env.example` in the repository is the template, with a comment on each setting. After a change, run:

```bash
docker compose up -d
```

Compose restarts only what the change touches. A setting that is commented out or missing has the default shown below.

## First run

| Setting | Default | What it does |
|---|---|---|
| `BOOTSTRAP_ADMIN_PASSWORD` | not set | Makes the admin account at start-up with this password, so the browser setup screen never appears. Applied only while the admin has no password: changing it later does nothing |
| `BOOTSTRAP_ADMIN_USERNAME` | `admin` | The username of that first admin |

## Database

| Setting | Default | What it does |
|---|---|---|
| `POSTGRES_PASSWORD`, `POSTGRES_USER`, `POSTGRES_DB` | `training-api` | The database's credentials and name. They are used when the database is first created; changing the password afterwards also takes an `ALTER USER` in PostgreSQL. Use letters, digits and hyphens in the password: it becomes part of an address, and an `@` in it, for instance, keeps the server from starting |

The database's port is not published outside the Compose network: only the server's own container can reach it.

## Address and network

| Setting | Default | What it does |
|---|---|---|
| `API_PORT` | `8001` | The port on the host for the API, the dashboard and the coach |
| `COMPOSE_FILE` | not set | Which Compose files to use. This is how an add-on is switched on: `docker-compose.yml:deploy/https/caddy.yml` or `docker-compose.yml:deploy/tailscale/tailscale.yml` |
| `DOMAIN` | not set | The hostname for built-in HTTPS |
| `TS_HOSTNAME` | `loopback` | The name of the server's device on your tailnet, with the Tailscale add-on |
| `TS_AUTHKEY` | not set | A Tailscale auth key, to add that device without opening the link from its log |
| `FORWARDED_ALLOW_IPS` | not set | Behind a reverse proxy of your own: the address or CIDR the proxy connects from. The server then takes each client's address from `X-Forwarded-For`, for the sign-in limit and the audit log. Both add-ons set it for you. Never `*` while port 8001 can be reached by anything but the proxy |

## The coach

| Setting | Default | What it does |
|---|---|---|
| `MCP_ENABLED` | `true` | Serves the coach at `/mcp`. `false` removes the endpoint |
| `PUBLIC_URL` | not set | The server's address as an assistant reaches it, for example `https://loopback.example.com`. Needed only behind a proxy that does not pass the original `Host` header on; otherwise the server reads its address from each request |
| `OAUTH_AUTHORIZATION_ORIGIN` | not set | Where the page lives on which you sign in and approve an assistant, when that is another address than the one the assistant connects to |
| `OAUTH_AUTHORIZATION_PORT` | not set | The same, when the two differ only in the port. The Tailscale add-on sets it to 8443 |

[Network setups](/docs/reference/network/#a-reverse-proxy-of-your-own) explains when the last three matter.

## Backups

| Setting | Default | What it does |
|---|---|---|
| `BACKUP_ENABLED` | `true` | The server's own backups: nightly, after downtime, and before an upgrade changes the database |
| `BACKUP_HOST_DIR` | `./backups` | The directory on the host the dumps are written to |
| `BACKUP_TIME` | `03:30` | When the nightly dump runs, in the container's timezone |
| `BACKUP_KEEP` | `30` | How many dumps to keep |
| `TZ` | `UTC` | The container's timezone, for example `Europe/Lisbon` |

## Maps

Routes are drawn on map tiles that the browser fetches from a tile provider.

| Setting | Default | What it does |
|---|---|---|
| `CARTO_API_KEY` | not set | A free key from CARTO, the default provider. Without one the map shows an "API key required" watermark |
| `MAP_TILE_URL` | not set | Another provider, or tiles you host, as a [Leaflet URL template](https://leafletjs.com/reference.html#tilelayer). Overrides `CARTO_API_KEY` |
| `MAP_TILE_ATTRIBUTION` | OpenStreetMap and CARTO | The credit line under the map. Set it to match your provider |
| `MAP_TILE_SUBDOMAINS` | `abcd` | Used only when `MAP_TILE_URL` contains `{s}` |

These are read when the server starts, so changing them needs no new image.

## Version

| Setting | Default | What it does |
|---|---|---|
| `IMAGE_TAG` | `latest` | Which image to run: an exact release (`0.1.36`), a release line (`0.1`) or `latest`. See [Upgrading](/docs/upgrading/#which-version-you-run) |

## Running without Docker

The backend run outside Docker reads `backend/config/.env` instead; its template is `backend/config/.env.example`. That is for development work on the server itself.
