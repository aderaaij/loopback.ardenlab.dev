---
layout: ../../layouts/Docs.astro
title: Set up Loopback
description: "Loopback runs on a server of your own. These pages take you from an empty machine to a training plan on your Apple Watch, one step at a time, and say how to tell that each step worked."
path: /docs/
---

## What you are setting up

Loopback has three parts, and you connect them in this order.

1. **Loopback Server** runs in Docker on a machine of yours. It stores your training and serves a web dashboard.
2. **Loopback for iPhone** sends your runs and Apple Health data to the server, and puts planned workouts on your Apple Watch.
3. **Your AI assistant**, Claude or ChatGPT for example, connects to the server and acts as the coach: it reads your history and writes the plan.

There is no hosted version and no Loopback account. Everything you sign in to is on your own server.

Not ready to run a server? The iPhone app also works without one, with your plan kept on the iPhone: [Try the app without a server](/docs/without-a-server/).

## What you need

- **A machine that stays on**, to run the server: a home server, a NAS or a VPS. It needs Docker with Docker Compose 2.24 or newer. The server's image is built for Intel/AMD and ARM machines (amd64 and arm64). No machine of your own? The server's README has a way to [host it on Railway or Render](https://github.com/aderaaij/loopback-training-server#hosting-on-railway-or-render), which costs money every month and which nobody has reported trying yet.
- **An iPhone with iOS 26.** The app installs from the [App Store](https://apps.apple.com/app/loopback-running-coach/id6833410252).
- **An Apple Watch**, to get the planned workouts on your wrist and to record your runs.
- **An AI assistant that can use a connector you add yourself.** Loopback has no AI of its own: the coach is the assistant you already use. Claude and ChatGPT both sign in to the server; other tools that speak MCP connect with a token.
- **A way for the phone to reach the server when you are out.** That is either Tailscale, which needs no domain and no open ports, or a domain name pointing at a server with a public address. [Step 2](/docs/reach/) helps you choose. To try things out at home you can skip this.

No iPhone? The server and the coach also work with runs you [import from FIT or GPX files](/docs/import/). You then go without daily health data and without planned workouts on a watch.

## The steps

1. [Install the server](/docs/install/). Start it with Docker and create the admin account.
2. [Make it reachable](/docs/reach/). Give it an address your phone and your assistant can get to.
3. [Create your account](/docs/account/). The admin account has no training screens, so you invite yourself.
4. [Connect your iPhone](/docs/iphone/). Scan a QR code, choose what to share, and let the first sync run.
5. [Connect your assistant](/docs/assistant/). Sign in from Claude or ChatGPT, or use a token.
6. [Your first plan](/docs/first-plan/). Ask the coach for a plan and watch it arrive on your Apple Watch.

Each step ends with a **Check it worked** box. If a check fails, [Troubleshooting](/docs/troubleshooting/) lists the usual causes.

<ul class="routes">
<li><a href="/docs/install/"><strong>Start with step 1</strong>Install the server on your machine.</a></li>
<li><a href="/docs/demo/"><strong>Look first</strong>Start a throwaway copy filled with sixteen weeks of made-up training.</a></li>
<li><a href="/docs/reference/architecture/"><strong>Read how it works</strong>The containers, the ports, what is stored and what leaves.</a></li>
<li><a href="/docs/build/"><strong>Build your own app</strong>Use our Swift package or the API with your server.</a></li>
</ul>

## Where to ask

Questions and problems go to GitHub: [server issues](https://github.com/aderaaij/loopback-training-server/issues) for installing and running the server, [app issues](https://github.com/aderaaij/loopback-training-app/issues) for the iPhone app. The [support page](/support/) answers common questions about the app.
