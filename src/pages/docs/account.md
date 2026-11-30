---
layout: ../../layouts/Docs.astro
title: Create your account
description: "The admin account runs the server and holds no training. Your runs, plans and coach belong to an ordinary account, which you make by inviting yourself."
path: /docs/account/
---

## 1. Open the dashboard at its real address

Sign in as `admin` at the address from [step 2](/docs/reach/), not at `localhost`. The invitation link you are about to make carries the address the dashboard is open at.

## 2. Invite yourself

1. Open **Users** and choose **Invite someone**.
2. Fill in your name if you like. It greets you on the next page and tells invitations apart while they wait.
3. Choose **Make the link**.
4. Under the link, choose **Open the link in this browser**.

![The invitation dialog, with the link to send and, at the bottom, a link that opens it in this browser.](../../assets/docs/invite.png)

The link works once and for seven days. It is shown only at this moment. If it gets lost, withdraw the invitation under **Waiting invitations** and make a new one.

## 3. Pick a username and a password

The page behind the link asks for a username and a password of at least eight characters. Choose **Make my account**.

The page says that this browser is signed in as `admin` and that making the account signs it in as the new one instead. That is what you want: from here on you work as yourself. To get back to **Users** and **System** later, log out and sign in as `admin`.

<div class="check">

**Check it worked.** You land on a **Welcome** page that greets you by name and lists three things: get the app, connect your phone, connect your coach. The menu on the left now shows the training screens: Overview, Calendar, Workouts, Plans, Notes, Health and Queue. They are empty until the phone has synced.

![The Welcome page of a new account, with the three things to connect.](../../assets/docs/welcome.png)

</div>

The next two steps are the second and third card on that page. Both are also under **Settings**, so nothing is lost if you close it.

## Other ways to make an account

- **By hand.** **Users → Create by hand** lets the admin choose the username and the password and pass them on. This is also how another admin is made: an invitation always makes an ordinary account.
- **From the command line**, on the server machine:

  ```bash
  docker compose exec app python -m app.cli create-user <username>
  ```

  `python -m app.cli --help` lists the other commands. [Accounts and tokens](/docs/reference/tokens/#the-command-line) describes them.

To invite the rest of your household, see [Add other people](/docs/household/).
