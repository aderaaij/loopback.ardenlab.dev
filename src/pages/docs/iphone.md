---
layout: ../../layouts/Docs.astro
title: Connect your iPhone
description: "The app is what feeds the server: it sends your runs and Apple Health data, and puts planned workouts on your Apple Watch. Connecting it takes a QR code and a few questions."
path: /docs/iphone/
---

## 1. Install the app

Loopback for iPhone needs iOS 26. Install it from the [App Store](https://apps.apple.com/app/loopback-running-coach/id6833410252).

<div class="note">

**Already using the app without a server?** Sign out of that first, under **Settings → Without a Server**. [Moving to a server](/docs/without-a-server/#moving-to-a-server) says what comes along and what does not.

</div>

## 2. Make sure the phone can reach the server

Open your dashboard's address in Safari on the phone. If the sign-in page appears, the app will get there too.

If it does not:

- **On Tailscale:** install the Tailscale app on the phone, sign in to your tailnet and switch it on.
- **On a home network only:** join that Wi-Fi network.
- **With `https` and a certificate you made yourself:** install and trust that certificate on the phone first.

## 3. Scan the QR code

1. On a computer, open the dashboard as yourself (not as `admin`) and go to **Settings → Phone app → Show QR code**. The same button is on the Welcome page.
2. On the phone, open Loopback and choose **Set Up with a Server**. On the sign-in screen that follows, tap **Scan QR Code**. Allow the camera when iOS asks.
3. Point the phone at the code. The app shows the account and the server it is about to connect to. Tap **Connect**.

![The dashboard's Connect the phone app dialog: a QR code, how long it is good for, and the server address the phone will use.](../../assets/docs/phone-qr.png)

Nothing is typed, and the phone gets a token of its own. The code works once and for five minutes; **New code** makes another.

The phone connects to the address shown under the code. If that address is one the phone cannot reach, correct it in the dialog before you scan.

<div class="note">

**Without a camera.** Typing works too: on the sign-in screen enter the server's address, your username and your password. Choose `http` or `https` to match your server, and add the port if it is not the standard one, for example `8001` or `8443`.

</div>

## 4. Answer the app's questions

The first time you sign in, the app asks a few things so the coach knows who it is training: your goal, whether you can run for thirty minutes, injuries, and when you can train. You can skip them.

One of the screens is about **what to share**. Loopback reads five kinds of data from Apple Health:

| Kind | What it covers | |
|---|---|---|
| Training | Runs and other workouts, routes, heart rate and effort | Always shared |
| Recovery | Sleep, resting heart rate, HRV, breathing, blood oxygen, wrist temperature | Your choice |
| Body | Weight, body composition, VO₂ max | Your choice |
| Daily activity | Steps and energy burned across the day | Your choice |
| Nutrition | Food and drink you log in other apps, and what you take on a run | Your choice |

Tap **Connect Apple Health** and iOS shows its own permission sheet for the kinds you left on. What you switch off is not read from Apple Health and not sent to your server, and the coach is not given the tools for it. You can change this later in the app's Settings.

iOS asks for two more things along the way:

- **Workout scheduling**, so the app can place planned workouts on your Apple Watch. Without it nothing reaches the watch.
- **Local network**, when the server is on your home network. Without it the app cannot find the server at home.

## 5. Let the first sync run

Keep the app open for a minute. It uploads your workouts and the health data you chose to share. After that it syncs in the background, and opening the app always starts a sync straight away.

<div class="check">

**Check it worked.** In the dashboard:

- **Workouts** lists your recent runs. Open one to see its route, splits and heart rate.
- **Health** shows charts for the kinds of data you shared.
- **Settings → Devices & tokens** lists the phone next to the browser you are using.
- **Settings → Data received** shows the first and latest day of each kind of data.

If Workouts stays empty, open the Health app on the phone, go to **Sharing → Apps → Loopback** and check that workouts are switched on. iOS does not tell an app when read access is denied, so Loopback cannot always warn you.

</div>

Runs from before you had an Apple Watch, or from another watch, can come in [from files](/docs/import/).

More about the app, including what to do when workouts do not show up on the watch, is on the [support page](/support/).
