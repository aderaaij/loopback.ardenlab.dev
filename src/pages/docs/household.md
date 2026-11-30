---
layout: ../../layouts/Docs.astro
title: Add other people
description: "One server holds a household: a handful of accounts, each with its own data, phone and coach. Nobody gets an account without the admin."
path: /docs/household/
---

## Invite someone

1. Sign in as `admin` and open **Users → Invite someone**.
2. Fill in who it is for, and choose **Make the link**.
3. Send them the link, or let them scan the code with their phone's camera if they are next to you.

The link works once and for seven days. Until it is used you can withdraw it under **Waiting invitations**.

Whoever opens the link picks their own username and password and lands on a page that walks them through connecting their phone and their coach. You never see their password.

## Before you send the link

A link to a server that a device cannot reach opens nothing at all, not even a page that says why. So check what your setup asks of the other person first.

| The server's address is | Each of their devices needs | You arrange |
|---|---|---|
| Public: built-in HTTPS, a tunnel, a reverse proxy | Nothing | Nothing |
| On Tailscale | Tailscale installed, signed in and switched on | A place on your tailnet and access to the server's port. See [Adding a person on Tailscale](/docs/reference/network/#adding-a-person-on-tailscale) |
| On another VPN, such as WireGuard or ZeroTier | That VPN set up and switched on | Their device as a peer, let through to the server's address and port |
| On your home network only | To be on that network | Nothing. Their phone syncs only at home |

"Their devices" means the phone the app runs on, and whatever they open the invitation or approve an assistant on.

The invitation dialog reads the address in the link and lists what it can tell from it. For a Tailscale or a private address it also offers a note for the other person, to send along with the link.

## What each person does

The same three things you did, in the same order:

1. [Connect their iPhone](/docs/iphone/), from **Settings → Phone app → Show QR code** in their own dashboard.
2. [Connect their assistant](/docs/assistant/), from **Settings → AI coach → Connect**. Each person connects their own Claude or ChatGPT account, and the coach sees only that person's data.
3. [Ask for a plan](/docs/first-plan/).

## What you can see as admin

The **Users** screen shows when each person last synced, and which devices and assistants hold a token for their account. It does not show their workouts or health data.

That is a matter of screens, not of secrecy: whoever runs the machine can read the database, and an admin can reset anyone's password. Loopback is built for a household or a small group that trusts its admin. [Security](/docs/reference/security/) says more.

## Managing accounts

All of this is on the **Users** screen.

- **Reset a password.** The person's devices stay signed in.
- **Revoke one token**, for a phone that was lost or an assistant that should no longer connect. Their other devices are not touched.
- **Deactivate** an account. All its tokens stop working at once. The account keeps its data and its username and can be made active again.
- **Delete** a deactivated account. It goes with everything stored for it, the username becomes free again, and it cannot be undone. Backups made earlier still hold the account until newer ones replace them.

Changing or resetting an admin's password, or deactivating that admin, also cancels the invitations they made that are still waiting.
