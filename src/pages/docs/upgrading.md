---
layout: ../../layouts/Docs.astro
title: Upgrading
description: "An upgrade is two commands, and the server backs up its database before it changes it. Going back to an older version takes a restore as well."
path: /docs/upgrading/
---

## Upgrade

Skim the [changelog](https://github.com/aderaaij/loopback-training-server/blob/main/CHANGELOG.md) for what changed, then in the server's directory:

```bash
git pull
docker compose pull
docker compose up -d
```

`git pull` updates the Compose files, `docker compose pull` fetches the new image, and `up -d` restarts the server on it. Changes to the database are made as the server starts, and when there are any it writes a backup first, named `…-premigrate.sql.gz`.

<div class="check">

**Check it worked.** Ask the server for its version:

```bash
curl http://localhost:8001/api/health
```

The admin **System** screen shows the same version.

</div>

## Which version you run

Every release publishes an image under three kinds of tag:

| Tag | What you get |
|---|---|
| `0.1.36` | Exactly that release. It never changes |
| `0.1` | The newest release in the 0.1 line |
| `latest` | The newest build of the main branch, which can be ahead of any release |

Compose runs `latest` unless you say otherwise. Once you depend on the server day to day, pin a release line in `.env`:

```ini
IMAGE_TAG=0.1
```

Pin especially if a tool such as Watchtower pulls new images for you, because `latest` follows work that has not been released yet.

## What a version number tells you

Versions have three numbers, and until 1.0 the middle one is the one to watch:

- **`0.1.35` → `0.1.36`** is always safe to take. Nothing your phone or assistant relies on changes.
- **`0.1` → `0.2`** can change things. Read the changelog first.

The app checks the server's version when it connects. If a feature in the app needs a newer server, the app says the server is out of date. It warns and does not stop working.

## Going back

Going back is not upgrading in reverse. After a release that changed the database, an older version refuses to start on it, and its log says it cannot locate a revision. So setting `IMAGE_TAG` back is not enough:

1. Stop the server and put back the backup from before the upgrade. The server made one by itself, right before it changed the database: the file in the backup directory whose name ends in `-premigrate.sql.gz`, with the date and time of the upgrade in its name. Use that one as `<dump>`:

   ```bash
   docker compose stop app
   docker exec postgres__training-api dropdb -U training-api training-api
   docker exec postgres__training-api createdb -U training-api training-api
   gunzip -c backups/<dump>.sql.gz | docker exec -i postgres__training-api psql -U training-api training-api
   ```

2. Set `IMAGE_TAG` in `.env` to the version you were on, for example `IMAGE_TAG=0.1.35`.
3. Start the server on that version:

   ```bash
   docker compose up -d
   ```

Do it in this order. If the newer version starts on the restored database, it changes it again.

<div class="warn">

**Do not leave the older version running on the newer database.** It cannot start, so Docker restarts it over and over. Versions up to 0.1.36 also write another `-premigrate` dump at every one of those restarts. Each is a copy of the newer database, and each pushes your oldest dump out once there are more than `BACKUP_KEEP`, so in time the one you need is gone. If the backup directory holds several `-premigrate` files, take the one from the time of the upgrade, not the newest.

</div>

Everything stored after the upgrade is lost with that restore.
