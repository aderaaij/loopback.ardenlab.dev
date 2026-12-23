---
layout: ../../../layouts/Docs.astro
title: Accounts and tokens
description: "Who can sign in, what each kind of token may do, how the choice of what to share is enforced, and how to take access away again."
path: /docs/reference/tokens/
---

## Accounts

There are two kinds of account.

| | Admin | Member |
|---|---|---|
| **Sees** | **Users** and **System** | The training screens: Overview, Calendar, Workouts, Plans, Notes, Health, Queue |
| **Is for** | Running the server: accounts, tokens, backups, the audit log | Training: one person's data, phone and coach |
| **Made by** | The first-run setup screen, or **Users → Create by hand** | An invitation link, or **Users → Create by hand** |

There is no open registration. An account exists because the admin made it or gave out an invitation, and an invitation always makes a member.

A person who runs the server and trains has both: `admin` for the first, an account of their own for the second.

## Tokens

Signing in gives a device a **token**, and every request carries one. Each device and each assistant has its own, so one can be taken away without touching the rest.

| A token comes from | Kind |
|---|---|
| Signing in to the dashboard or the app with a password | Full |
| Scanning the dashboard's QR code with the app | Full |
| Accepting an invitation | Full |
| **Settings → Devices & tokens → New token**, for a script of your own | Full |
| An assistant signing in (Claude, ChatGPT) | Coach |
| **Settings → AI coach → Connect** | Coach |

A **full** token can do everything its owner can. A **coach** token is accepted for the requests the coach's tools make, and gets a 403 everywhere else.

Tokens are random, shown once, and stored on the server only as a hash. Passwords are stored as argon2 hashes.

## What a coach token allows

An assistant holding one:

- **can** read your workouts, plans and notes and the health data you share, and create or change plans, watch workouts, notes, shoes, fuelling and illness or injury entries. That includes deleting a recorded workout.
- **cannot** change your password, create or revoke tokens, change what you share, approve another assistant, download your data as a file, or upload data as if it were your phone.
- **cannot read what you chose not to share**, also not by calling the API directly.

A coach token does not expire. Tokens made before version 0.1.33 are full tokens, including those an assistant was given then. To swap one for a coach token, revoke it and connect that assistant again.

## What you share

The app reads five kinds of data from Apple Health. Training is always on; Recovery, Body, Daily activity and Nutrition are each a switch in the app.

The switch does two things:

1. **The app stops reading and sending** that kind of data.
2. **The server stops showing it to the coach.** The coach is not given the tools for it, and a coach token is refused on the API for it, whatever was stored before.

This decides what your assistant can see. It does not hide anything from whoever runs the server: the data that was sent is in the database.

## Taking access away

- **One device or assistant:** **Settings → Devices & tokens → Revoke**. Coach tokens are marked **Coach only** there.
- **Everything but this browser:** change your password in **Settings**. That revokes every other token of yours.
- **Someone else's device**, as admin: **Users**, open their tokens, revoke one.
- **A whole account**, as admin: **Deactivate** on the Users screen. All its tokens stop working at once.

An admin resetting someone's password does not sign their devices out. Revoke the tokens too if that is the point.

## Read-only accounts

An admin can mark a member's account read-only. It can then be signed in to and looked at, and every change is refused, and so is the download of its data. This exists for a demonstration account whose password is public.

## The command line

Everything about accounts is in the dashboard. The same exists on the server machine, for scripts and for when you are locked out:

```bash
docker compose exec app python -m app.cli <command>
```

| Command | What it does |
|---|---|
| `list-users` | Lists the accounts |
| `create-user <username>` | Makes an account and asks for its password. `--admin` makes an admin, `--display-name` sets the name shown |
| `set-password <username>` | Sets a new password for an account |
| `create-token <username>` | Makes a full token and prints it once. `--coach` makes a coach token, `--name` labels it |
| `bootstrap` | Applies `BOOTSTRAP_ADMIN_PASSWORD` if the admin has no password yet |

## The audit log

The admin's **System** screen lists sign-ins, failed attempts, refused tokens, and changes to passwords, tokens and accounts. Entries older than a year are removed.
