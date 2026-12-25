---
layout: ../../layouts/Docs.astro
title: Backups and restore
description: "The server backs itself up every night. Your part is getting the dumps off the machine, and knowing the one command that restores them."
path: /docs/backups/
---

## What happens by itself

- **Every night** the server writes a dump of its database into the backup directory, `./backups` next to `docker-compose.yml` by default. The time is 03:30 in the container's timezone.
- **It keeps the newest 30** dumps and removes older ones.
- **If the server was off** at backup time, it catches up shortly after it starts.
- **Before an upgrade changes the database**, it takes an extra dump first.

The dumps are plain `pg_dump` output, gzipped, named `training-api-….sql.gz`.

<div class="check">

**Check it worked.** Sign in as `admin` and open **System**. It shows how old the newest backup is, in green when it is less than 26 hours old. **Back up now** makes one on the spot.

</div>

## Get them off the machine

A backup on the same disk as the database protects against a bad upgrade, not against a dead disk. Do one of these:

- Set `BACKUP_HOST_DIR` in `.env` to a directory on another disk or a mounted share, then `docker compose up -d`.
- Leave it where it is and sync `./backups` somewhere else with the tool you already use.

The dumps are not encrypted. They hold everything the server knows, so keep them somewhere only you can read.

<div class="warn">

**On a NAS, keep the database itself on local disk.** PostgreSQL data on a network share (NFS or SMB) is a well-known way to corrupt a database. Put the dump directory on the share, not the database volume.

</div>

## Settings

Set these in `.env` and run `docker compose up -d`:

| Setting | Default | What it does |
|---|---|---|
| `BACKUP_HOST_DIR` | `./backups` | Where on the host the dumps are written |
| `BACKUP_TIME` | `03:30` | When the nightly dump runs, in the container's timezone |
| `TZ` | `UTC` | The container's timezone, for example `Europe/Lisbon`, so `BACKUP_TIME` is your local time |
| `BACKUP_KEEP` | `30` | How many dumps to keep |
| `BACKUP_ENABLED` | `true` | `false` switches the server's own backups off |

## Restore

A dump holds the whole database: accounts, tokens, training and settings. It loads into an **empty** database, so restoring means emptying the database first. Everything stored since the dump was made is gone afterwards.

```bash
docker compose stop app
docker exec postgres__training-api dropdb -U training-api training-api
docker exec postgres__training-api createdb -U training-api training-api
gunzip -c backups/<dump>.sql.gz | docker exec -i postgres__training-api psql -U training-api training-api
docker compose start app
```

The first line stops the server so nothing writes while the dump loads. The next two empty the database, the fourth loads the dump, and the last starts the server again. If the dump is from an older version, the server brings the database up to date as it starts.

While loading, `psql` may print one line, `ERROR: unrecognized configuration parameter "transaction_timeout"`. That one is harmless. Any other error is not.

<div class="warn">

**Do not load a dump into a database that still holds data.** Nearly every statement then fails because the tables are already there, nothing is put back, and no message says so at the end.

</div>

<div class="check">

**Check it worked.** `curl http://localhost:8001/api/health` answers with `"database":"ok"`, and you can sign in with the password you had when the dump was made. Phones and assistants that were connected at that time still are.

</div>

**On a new machine** the commands are the same. [Install the server](/docs/install/) there and start it once, copy the dump into its `backups` directory, then run the five lines above. There is no need to create an admin account first: the accounts are in the dump.

If you changed `POSTGRES_USER` or `POSTGRES_DB` in `.env`, use those names in place of `training-api`.

## Download your own data

A backup is the whole server, and only its host has it. Each athlete can take their own history away: **Settings → Your data → Download my data** in the dashboard, or with a full token of their own:

```bash
curl -OJ -H "Authorization: Bearer <token>" https://<your-server>/api/me/export
```

The zip holds every workout with its samples (JSON), a GPX file for each one that has a route, spreadsheets (CSV) of workouts, daily health and nutrition, and lists of everything else. A `README.txt` inside explains the files, the units and the time zones. It is for reading and for other programs. It is not a backup: a server cannot load it back. Only the GPX files can go in again, as [imported workouts](/docs/import/).

<div class="warn">

**The file shows where you live.** It holds your GPS routes next to your health history, and it is not encrypted. Keep it somewhere private.

</div>

Years of runs with GPS make a big file. A download that breaks off does not open, so start it again. You can start five in ten minutes.

## Do it yourself instead

If you would rather run backups from the host, set `BACKUP_ENABLED=false` and schedule something like this:

```bash
30 3 * * * docker exec postgres__training-api pg_dump -U training-api training-api | gzip > /path/to/backups/training-api-$(date +\%F).sql.gz
```

The System screen reports on whatever `training-api-*.sql.gz` files it finds in the backup directory, whoever made them.
