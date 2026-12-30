---
layout: ../layouts/Doc.astro
title: Support – Loopback
description: "Help with the Loopback iOS app: connecting to your server, Apple Health permissions, Apple Watch workouts, and where to report a problem."
path: /support/
label: Loopback – Running Coach for iOS
heading: Support
---

<div class="summary"><p>Loopback is a client for a server you host yourself. If you don't have a Loopback Server yet, start with the <a href="/docs/">setup guide</a>, or <a href="/docs/without-a-server/">try the app without one</a> first.</p></div>

## Report a problem or ask a question

Loopback is maintained by one person in the open, and support happens on GitHub:

- [App issues](https://github.com/aderaaij/loopback-training-app/issues), for anything in the iPhone app: sign-in, syncing, Apple Health, Apple Watch workouts.
- [Server issues](https://github.com/aderaaij/loopback-training-server/issues), for installing or running the server, the dashboard, or connecting an AI assistant.

Installing and running the server is covered step by step in the [documentation](/docs/), which has its own [troubleshooting page](/docs/troubleshooting/).

It helps to include your iOS version, the app version and your server version. Please leave out health data, server addresses and passwords, since issues are public.

If you would rather not post publicly, email [loopback@ardenlab.dev](mailto:loopback@ardenlab.dev).

## Common questions

### I don't have a server

You can try the app without one. Choose **Try Without a Server** on its first screen: your plan is then kept on your iPhone, and you carry it between the app and your AI assistant yourself, by copy and paste. [Try the app without a server](/docs/without-a-server/) says what that takes, what it leaves out and how to move to a server later.

To run a server of your own, start with the [setup guide](/docs/). It opens from the app as well: **Server Setup Guide** is on the first screen, on the sign-in screen and in Settings.

### What I need before I start

Loopback connects to a server that someone runs, often at home. Whoever runs yours gives you an invitation link, and these have to be in place before that link opens:

- **An iPhone with Loopback on it**, from the [App Store](https://apps.apple.com/app/loopback-running-coach/id6833410252).
- **A way to the server from each device you use.** That is the phone, and a computer if you open the invitation or approve an AI assistant there. Ask whoever runs the server which of these applies:
  - A public address (most servers with a domain name of their own): nothing more.
  - Tailscale (the address ends in `.ts.net` or starts with `100.`): the Tailscale app installed, signed in with the account that was invited to the network, and switched on.
  - Another VPN, such as WireGuard or ZeroTier: that VPN set up on the device and switched on.
  - A home network only: your device on that network. The app then syncs only while you are there.
- **For an AI coach** (optional): an assistant such as Claude, which you connect from the server's dashboard once your account exists.

If the invitation link does not load at all, it is the second point: the page behind the link is on the server, so a device that cannot reach the server shows nothing, not even an error from Loopback.

### The app can't reach my server

- Check the scheme in the sign-in screen. Choose `http` or `https` to match how your server is exposed, and include the port if it isn't the default, for example `8001`.
- On a home network, iOS asks for permission to find devices on your local network the first time. If you declined, turn it on in iOS Settings → Privacy & Security → Local Network → Loopback.
- On a VPN or tailnet, make sure the phone is connected to it. Open the server's dashboard address in Safari on the phone to confirm it is reachable.
- If the address starts with `https` and the server made its own certificate, the phone has to trust that certificate before the app connects. Whoever runs the server knows whether that applies: a certificate from Let's Encrypt, Tailscale or Cloudflare needs nothing.
- On Tailscale, being connected is not always enough. A tailnet can have rules about which device reaches what, and then the phone needs one for the server's address and port (for example `8443`). If Tailscale is on and the address still does not open, ask whoever runs the server to check the tailnet's access controls. The same goes for the page an AI assistant sends you to when you connect it: that can be another address than the dashboard's, with a rule of its own.

### Connecting with a QR code

In your server's dashboard, open **Settings → Phone app → Show QR code**. In the app, choose **Set Up with a Server** if it opens on its two ways in, then tap **Scan QR Code** on the sign-in screen and point the phone at the code. The app shows the account and the server it is about to connect to, and connects when you confirm.

- A code works once and for five minutes. If the app says it has expired, choose **New code** in the dashboard and scan again.
- The phone connects to the address shown under the code, so it has to be able to reach it. If the dashboard is open at `localhost`, enter the server's address on your network there.
- If the camera does not open, allow it in iOS Settings → Privacy & Security → Camera → Loopback. Signing in with your username and password works as well.

### I don't have an account

The app does not create accounts. Whoever runs your Loopback Server creates one for you in the server dashboard, and you sign in with those details.

### My workouts or health data aren't syncing

- Open the Health app → Sharing → Apps → Loopback and check the categories you expect are turned on. iOS doesn't tell the app when read access is denied, so the app can't always warn you.
- In the app's Settings, check that the data domain (Recovery, Body, Daily activity, Nutrition) is switched on.
- In the dashboard, **Settings → Data received** shows the latest day the server has of each kind of data.
- Background sync depends on iOS. Opening the app triggers a sync straight away.

### Planned workouts don't appear on my Apple Watch

- Allow workout scheduling when the app asks. Without that permission the app can't place workouts on the watch.
- Scheduled workouts show up in the Workout app on the watch. Give it a minute after the phone syncs and keep the watch near the phone.

### The app says my server is out of date

Newer app features need a newer server. Update the server image and restart it; [Upgrading](/docs/upgrading/) has the commands.

### How do I delete my data?

Sign out to remove your access token from the phone, or delete the app to remove everything it stored. Data already synced lives on your server and is deleted there. The [privacy policy](/privacy/) has the details.

## TestFlight builds

New builds reach the [TestFlight beta](https://testflight.apple.com/join/fV73tucs) before they reach the App Store. If you installed Loopback through TestFlight, you can also send feedback from the TestFlight app. Beta builds expire after 90 days; update from TestFlight when a new build is offered.
