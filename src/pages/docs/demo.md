---
layout: ../../layouts/Docs.astro
title: Try it with demo data
description: "See a filled-in dashboard before you connect anything of your own. The demo is a separate copy with its own database and port, and one command removes it again."
path: /docs/demo/
---

## Start the demo

The demo ships with the server's repository. It needs Docker and Python 3, and nothing else.

```bash
git clone https://github.com/aderaaij/loopback-training-server.git
cd loopback-training-server
docker compose -f docker-compose.demo.yml up -d
python3 scripts/seed_demo.py
```

The first command set starts a second, separate server on port 8011. The last one fills it through the server's own API with a made-up athlete and about sixteen weeks of training:

- runs with splits, heart rate, cadence and GPS routes along the Lisbon riverfront
- strength sessions, daily health metrics and nutrition logs with gaps in them, as real logs have
- a finished training plan and an active one, with a strength schedule
- workouts queued for the watch, one of them skipped with a reason
- coaching notes

## Look around

Open `http://localhost:8011` and sign in:

| Account | Username | Password | What you see |
|---|---|---|---|
| The athlete | `sofia` | `sofia-demo` | The training dashboard: overview, calendar, workouts, plans, health |
| The admin | `admin` | `demo-admin` | The management console: Users and System |

The seeding script also prints an API token for the athlete. An assistant or another MCP client can use it to talk to the demo at `http://localhost:8011/mcp`; [Assistants by hand](/docs/reference/assistants/) shows how.

<div class="note">

**The demo is separate from a real install.** It has its own Compose project, its own database volume and its own port, so it can run next to a real server on the same machine and neither touches the other.

</div>

## Remove it

```bash
docker compose -f docker-compose.demo.yml down -v
```

That stops the demo and deletes its database. A real install on the same machine is left as it was.

When you have seen enough, [install the server](/docs/install/) for your own data.
