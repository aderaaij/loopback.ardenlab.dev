---
layout: ../../layouts/Docs.astro
title: Build your own app
description: "Loopback Server is open to any app, not only ours. The Loopback Health SDK is a Swift package that does the syncing, so you can spend your time on the screens."
path: /docs/build/
---

## What you can build

The Loopback app is one client of the server. If you want other screens, another workflow or an app for one purpose, you can write your own and keep the same server, the same history and the same coach.

- **An iPhone app**: use the Loopback Health SDK, described on this page.
- **Anything else**, such as a script, a web page or an Android app: use the [API](/docs/reference/api/) directly. Every server has its own interactive reference.

## The Loopback Health SDK

[loopback-health-sdk](https://github.com/aderaaij/loopback-health-sdk) is an open-source Swift package under the MIT licence. It has three modules, and you take the ones you need:

| Module | What it does |
|---|---|
| `LoopbackAPI` | Signs in with a password, the dashboard's QR code or a token, and reads and writes workouts, health data, plans and the calendar |
| `LoopbackHealth` | Reads the Apple Health data the athlete chose to share and keeps the server up to date |
| `LoopbackWorkouts` | Puts planned workouts on Apple Watch and matches finished runs to them |

You need Xcode 26 or newer, an app for iOS 18 or newer, and a Loopback Server from version 0.1.54.

<div class="note">

**This is a first version.** It has been tested against a real server and in the iPhone simulator with made-up health data. It has not been tried yet on a real iPhone, with syncing in the background, or with an Apple Watch. The API can still change between 0.x versions.

</div>

## Start

In Xcode, choose **File → Add Package Dependencies** and enter `https://github.com/aderaaij/loopback-health-sdk`. Or add it to a `Package.swift`:

```swift
.package(
    url: "https://github.com/aderaaij/loopback-health-sdk",
    .upToNextMinor(from: "0.1.0")
)
```

Sign in and read something:

```swift
import LoopbackAPI

let session = LoopbackSession(store: KeychainCredentialStore())
try await session.signIn(server: "loopback.example.com", username: name, password: password)

if let client = session.client {
    let plans = try await client.plans(status: "active")
    let runs = try await client.workouts(activityType: "running", limit: 20)
}
```

The [SDK's README](https://github.com/aderaaij/loopback-health-sdk#readme) goes on from there: the Health permissions your app needs, syncing, and workouts on the watch. The repository also has a small example app that uses all three modules.

## Good to know

- **Build against a second account.** Two apps that sync the same account get in each other's way: the server keeps one choice of what is shared, and hands out each planned workout once. [Invite yourself](/docs/household/) to a second account, or use the [demo server](/docs/demo/).
- **Your app's token opens the whole account.** There is no token limited to part of it for apps yet. Keep it in the Keychain, where the SDK puts it, and only sign in to apps you trust. You can [revoke a token](/docs/reference/tokens/#taking-access-away) at any time.
- **Your app is yours.** Give it its own name and icon, because Loopback's are not part of the licence. Our [privacy policy](/privacy/) covers the Loopback app only, so an app you share needs its own.

Questions and problems go to the [SDK's issues](https://github.com/aderaaij/loopback-health-sdk/issues).
