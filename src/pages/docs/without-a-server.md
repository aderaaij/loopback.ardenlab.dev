---
layout: ../../layouts/Docs.astro
title: Try the app without a server
description: "Loopback for iPhone also works before you run a server. Your plan is then kept on your iPhone, and you carry it between the app and your assistant yourself, by copy and paste. What that takes, what it leaves out, and how to move to a server later."
path: /docs/without-a-server/
---

## What it is

With a server, your assistant reads your runs there and writes your plan there. Without one, you are the connection between the two: the app writes a text about your running, you paste it into a chat with your assistant, and you paste the plan it writes back into the app. The planned workouts go on your Apple Watch all the same.

It is a way to try Loopback with nothing to install but the app, and you can [move to a server](#moving-to-a-server) later. It needs version 1.1 of the app or newer.

## What you need

- **An iPhone with iOS 26** and Loopback from the [App Store](https://apps.apple.com/app/loopback-running-coach/id6833410252).
- **An Apple Watch**, to get the planned workouts on your wrist and to record your runs.
- **An AI assistant you can chat with**, such as Claude or ChatGPT. It needs no connector and no setup: everything goes through the chat.

## Get a plan

1. Open Loopback and choose **Try Without a Server** on its first screen.
2. Answer the app's questions: your goal, whether you can run for thirty minutes, injuries, and when you can train. You can skip them.
3. Allow the app to read your workouts when iOS shows its Apple Health sheet. The app reads your runs to tick off your sessions and to write the texts for your coach.
4. On the Training tab, tap **Ask for a Plan**. The app writes a briefing for your assistant: what you told the app, twelve weeks of your running from Apple Health, rules for a careful plan, and the format to answer in. It is in English, which assistants read best, and asks to be answered in your language.
5. Copy the briefing and paste it into a chat with your assistant. The app does not know your race or your goal time, so the assistant asks you a few things before it writes the plan.
6. Copy the plan the assistant wrote, all of it. In the app, tap **Paste a Plan** and paste it. The app shows what it read: the first and the last day, and the sessions. Tap **Import This Plan**. Nothing changes until you do.

Along the way iOS asks whether Loopback may schedule workouts on your Apple Watch. Without that nothing reaches the watch.

<div class="check">

**Check it worked.** The Training tab shows the plan's sessions on their days, and the first of them are in the Workout app on your Apple Watch. Give the watch a minute, and keep it near the phone.

</div>

<div class="note">

**If the app can't read the plan,** it keeps nothing and lists what is wrong. Copy that list into the same chat, and your assistant sends the whole plan again.

</div>

You run a session as you would with a server: start it in the Workout app on your watch. The app finds the run in Apple Health and ticks the session off.

## While the plan runs

- **Update your coach.** Once you have a plan, Ask for a Plan becomes **Update Your Coach**. It writes the plan as it stands, what became of each session with the reason you gave, and your running since. Paste it into the chat that wrote the plan, or into a new one. When your assistant answers with the next weeks or with a change, bring it back with **Paste a Plan**: what you ran, skipped or missed stays as it is, and the new sessions start tomorrow at the earliest.
- **Ask about a run.** Your assistant can't look a run up, so a run's page has it as a text under **For your coach**: its figures, the session it was, its steps and splits and the weeks before it, without its route. The answer stays in your chat; the app does not take it back.
- **Your coach's app.** Under **Settings → Training** you choose the app you talk to your coach in, and the buttons that copy a text then open it.

## What it leaves out

These need a server:

- A coach that reads your runs by itself, and keeps its analysis with each run.
- Sleep and recovery data for the coach. Without a server the app reads your training from Apple Health and nothing else.
- Shoes, fuelling, and the illness and injury log.
- The dashboard.

## Your data

Your plan, what you told the app and what became of your sessions are kept in a file on your iPhone. The app sends nothing anywhere. A text leaves the phone only when you copy or share it yourself, and what you paste into an assistant is handled by the company behind it, under its terms. The [privacy policy](/privacy/#using-the-app-without-a-server) has the full account.

## Moving to a server

1. Set the server up: steps 1 to 3 of the [guide](/docs/).
2. In the app, open **Settings → Without a Server** and tap **Sign Out**. That deletes your plan and what you told the app from the iPhone. Your runs stay in Apple Health.
3. Choose **Set Up with a Server** and go on with [Connect your iPhone](/docs/iphone/).

Your runs come along: the app sends them to the server from Apple Health in its first sync. Your plan does not. Once your assistant is connected to the server, ask it for a plan there, as in [Your first plan](/docs/first-plan/); it then has your runs on the server to go on.
