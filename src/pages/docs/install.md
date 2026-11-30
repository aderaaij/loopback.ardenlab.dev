---
layout: ../../layouts/Docs.astro
title: Install the server
description: "Start Loopback Server with Docker Compose and create the admin account. Nothing needs editing for a first install."
path: /docs/install/
---

## Before you start

You need Docker with Docker Compose 2.24 or newer on the machine that will run the server. Check with:

```bash
docker compose version
```

If that prints an older version or an error, install or update [Docker Engine](https://docs.docker.com/engine/install/) (Linux) or Docker Desktop first.

## 1. Get the files

```bash
git clone https://github.com/aderaaij/loopback-training-server.git
cd loopback-training-server
cp .env.example .env
```

The `.env` file holds the settings. Every one of them has a default that works, so for a first install you leave it as it is. [Configuration](/docs/reference/configuration/) lists them all.

## 2. Start it

```bash
docker compose up -d
```

The first start downloads a ready-made image and sets up the database. If the download fails, Compose builds the image from the source instead, which takes a few minutes.

Two containers are now running: `backend__training-api` (the server: API, dashboard and coach endpoint, all on one port) and `postgres__training-api` (its database). The server keeps the technical name `training-api` in container, database and file names.

<div class="check">

**Check it worked.** Ask the server how it is:

```bash
curl http://localhost:8001/api/health
```

It answers with its version and the state of its database. On the very first start, give it ten seconds or so before you ask:

```json
{"service":"training-api","version":"0.1.36","database":"ok","mcp":true}
```

`"database":"ok"` is the part that matters. If nothing answers, `docker compose logs app` shows why.

</div>

## 3. Create the admin account

Open `http://localhost:8001` in a browser on the same machine. From another computer on your network, use the server's name or IP address in place of `localhost`.

A new install shows a **setup screen**. Create the `admin` account there and you are signed in.

![The setup screen of a new install: a form to create the admin account.](../../assets/docs/setup.png)

The admin account is for running the server. It has two screens, **Users** and **System**, and no training screens of its own. You make an account for your own training in [step 3](/docs/account/).

<div class="check">

**Check it worked.** You are signed in and see **Users** and **System**. The System screen shows the version that is running, the size of the database and when the last backup was made.

</div>

## Good to know

- **Another port.** If 8001 is taken, set `API_PORT` in `.env` and run `docker compose up -d` again.
- **No browser at hand.** Set `BOOTSTRAP_ADMIN_PASSWORD` in `.env` before the first start. The admin account is then made at start-up and the setup screen never appears.
- **Setup closes for good** once the admin has a password. Nobody who finds the address later can make themselves an admin.
- **Locked out of the admin account.** Set a new password from the machine itself:

  ```bash
  docker compose exec app python -m app.cli set-password admin
  ```

- **Backups are already on.** The server writes a dump of its database into `./backups` every night. [Backups and restore](/docs/backups/) says how to get them off the machine.
