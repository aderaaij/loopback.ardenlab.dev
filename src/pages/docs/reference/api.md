---
layout: ../../../layouts/Docs.astro
title: API
description: "The HTTP API behind the app, the dashboard and the coach. Your data is yours to script against: every server serves its own interactive reference."
path: /docs/reference/api/
---

## Where the reference is

The server generates its own, so it always matches the version you run:

| Address | What is there |
|---|---|
| `https://<your-server>/docs` | An interactive reference of every endpoint, with request and response shapes |
| `https://<your-server>/openapi.json` | The same as an OpenAPI document, for generating a client |

The repository's README also [lists the endpoints by area](https://github.com/aderaaij/loopback-training-server#api) with a line on each.

Writing an iPhone app? The [Loopback Health SDK](/docs/build/) wraps this API in Swift and does the Apple Health syncing.

This page covers what the reference does not: how to sign in, and the conventions that hold across endpoints.

## Signing in

Everything under `/api` needs a token as `Authorization: Bearer <token>`, with a few exceptions that have to work before you have one: the health check, signing in, and trading in a QR code or an invitation.

For a script, make a token in the dashboard under **Settings → Devices & tokens → New token**. Or sign in and get one:

```bash
curl -X POST https://<your-server>/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username": "alex", "password": "…", "deviceName": "my script"}'
```

The answer holds the token, shown this once:

```json
{"token": "…", "tokenId": "…", "user": {"id": "…", "username": "alex", "displayName": "Alex", "role": "user", "readOnly": false}}
```

Use it on every request:

```bash
curl "https://<your-server>/api/workouts?limit=5" \
  -H "Authorization: Bearer <token>"
```

Signing in is limited to five attempts a minute per client address. A token is answered for the account it belongs to: there is no way to ask for another account's data, and no account id in the paths.

## Conventions

- **A 401 means the token is dead**: revoked, expired, or its account deactivated. Sign in again.
- **A 403 means this token may not do that.** A coach token gets one outside what the coach's tools use, a read-only account on every change and on `/api/me/export`, and a member on `/api/admin/…`.
- **Field names differ by area.** Auth, admin, feedback, calendar, shoes, fuelling and setbacks use camelCase. Workouts, the queue, plans and health metrics use snake_case. The reference at `/docs` shows the exact names.
- **Uploads are upserts.** The app sends a workout with the identifier Apple Health gave it, and sending it again updates the same row. Daily health and nutrition rows are keyed by date, and a field left out keeps its stored value.
- **Dates are ISO 8601.** Calendar days are `YYYY-MM-DD`. Send times with an offset. Without one, the time of a planned session is read in the athlete's time zone and any other as UTC. Times come back in UTC, unless the field is a local time and carries its offset.
- **A 422 means the request holds something the server cannot take**: a field that is missing or of the wrong kind, or a value that cannot be stored.

## Health and version

```bash
curl https://<your-server>/api/health
```

```json
{"service": "training-api", "version": "0.1.36", "database": "ok", "mcp": true}
```

This endpoint needs no token. `service` is always `training-api`, which is how the app tells a Loopback Server from another address. `mcp` says whether the coach endpoint is switched on.

Versions follow semantic versioning with the usual rule for 0.x: a change that breaks the API raises the middle number. Within one line, such as 0.1, fields and endpoints are only added.

## The coach's side

The coach at `/mcp` is a client of this API like any other. It uses the caller's token for every request, so its tools can do what the endpoints behind them allow and nothing more. [Assistants by hand](/docs/reference/assistants/) covers the endpoint, and the tools are in the repository under [`mcp/training_mcp/tools`](https://github.com/aderaaij/loopback-training-server/tree/main/mcp/training_mcp/tools).
