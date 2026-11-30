---
layout: ../../layouts/Docs.astro
title: Your first plan
description: "Everything is connected. Ask the coach for a plan, and follow one workout from the chat to your wrist and back to see the whole loop."
path: /docs/first-plan/
---

## 1. Ask for a plan

Open a chat with the assistant you connected and tell it you are ready. For example:

> I'm set up in Loopback. Look at my recent running and build me a plan for a 10K in eight weeks.

The coach reads your history, your goal and the answers you gave in the app, and may ask a few questions of its own. Then it writes a training plan and queues the first workouts.

Loopback has no AI of its own. The plan comes from your assistant; Loopback gives it your history to work from, and takes what it writes to your watch.

## 2. See it arrive

The plan is on your server as soon as the coach has written it.

- **In the dashboard**, **Plans** shows the plan and **Calendar** the dated workouts. **Queue** lists what is waiting to go to the watch.
- **In the app**, open it to sync. The Training tab shows the plan and this week's sessions. Each workout lists its warm-up, work blocks and cooldown, as your watch will run them.
- **On your Apple Watch**, scheduled workouts show up in the Workout app. Give it a minute after the phone syncs, and keep the watch near the phone.

<div class="check">

**Check it worked.** The workout the coach described is in the Workout app on your watch, on the day it planned it for, with the same steps.

If it is in the dashboard and not on the watch, the app has not been allowed to schedule workouts. The [support page](/support/) says where to switch that on.

</div>

## 3. Run it

Start the workout on your watch as you would any other. Apple Watch guides you through the steps and records the run. There is nothing extra to carry and nothing to start in Loopback.

## 4. See it come back

After the run the app uploads it in the background: route, splits, heart rate and running dynamics. The server matches it to the workout it was planned as.

<div class="check">

**Check it worked.** In the dashboard, the run is under **Workouts** and the planned session on the **Calendar** is marked done. Ask the coach:

> How did today's run go against the plan?

It answers with the run's own numbers. That is the loop closed: plan, watch, run, and back.

</div>

## From here

Things to say to the coach once you are running on a plan:

- *Move Thursday's run to Friday.* The coach changes the workout on your server, and the app updates the watch.
- *I missed yesterday's session because of work. What now?* When you miss a session the app also asks why, and lets you move or skip it.
- *I have a cold.* The coach logs it and adjusts the workouts that follow.
- *Plan my fuelling for Sunday's long run.*
- *Which shoes have the most distance on them?*

To keep the server healthy, read [Backups and restore](/docs/backups/) and [Upgrading](/docs/upgrading/). To bring someone else in, see [Add other people](/docs/household/).
