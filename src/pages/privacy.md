---
layout: ../layouts/Doc.astro
title: Privacy Policy – Loopback
description: What the Loopback iOS app reads from Apple Health, where it sends it, and what the developer receives (nothing).
path: /privacy/
label: Loopback – Running Coach for iOS
heading: Privacy Policy
effective: 28 December 2026
---

<div class="summary"><p>Loopback sends your health and training data to one place: the server you connect the app to, by typing its address or by scanning the QR code it shows you. That server is run by you, or by someone you trust, and not by the developer. The developer of Loopback receives none of your data, and the app contains no analytics, advertising or tracking. If you wear an Apple Watch, your next planned runs are also shown there, handed over by your own iPhone. If you use the app without a server, it sends your data nowhere at all: what you take to an AI assistant, you copy there yourself.</p></div>

## Who this policy covers

This policy covers the Loopback iOS app and the Apple Watch app that comes with it ("the app"), published by Arden de Raaij ("the developer"). It does not cover the Loopback Server you connect the app to. Whoever operates that server decides how the data on it is stored, secured and shared. If that is not you, ask them.

## What the app reads from Apple Health

The app asks for read access to Apple Health, grouped into five domains. Training is required for the app to work. You choose the other four during setup and can switch them on or off later under Settings in the app. The app only requests the Health types for the domains you have turned on.

- **Training (required):** workouts of all types with their duration, distance and energy; workout routes, which contain GPS location recorded during the workout; heart rate; running speed, power, stride length, vertical oscillation and ground contact time; walking and running distance; workout effort ratings; and, where Apple Health noted them for a workout, the temperature and humidity and whether it was indoors. During setup the app also reads your date of birth from Apple Health, once, and passes your year of birth and your age to your server as a note for your coach. The day and the month are not sent.
- **Recovery:** sleep duration and sleep stages, resting heart rate, heart rate variability, respiratory rate, blood oxygen and sleeping wrist temperature. During an injury you logged, also walking asymmetry and walking speed, but only if you ask the app to show how you walk. Those two stay on your phone, as described below.
- **Body:** weight, body fat percentage, lean body mass and VO₂ max.
- **Daily activity:** step count, active energy and resting (basal) energy.
- **Nutrition:** food and drink logged in other apps: energy, protein, carbohydrates, fat, saturated fat, fibre, sugar, sodium, cholesterol, potassium, calcium, iron, magnesium, vitamin C, caffeine and water.

The App Store version of the app does not write anything to Apple Health. It does schedule planned workouts on your Apple Watch through Apple's WorkoutKit, if you allow it.

## Other information the app handles

- **Your server address and sign-in:** the address of your Loopback Server and the username and password you enter. The password is sent to your server to sign in and is not stored on the phone. The access token your server returns is stored in the iOS Keychain on your device. Connecting with a QR code is described below.
- **Training plan and feedback:** the plans and workouts the app downloads from your server, and what you enter in the app, such as why you missed a workout or whether you moved or skipped one, why a run turned out shorter, longer or otherwise different from the session planned for it, and any illness or injury you log, with its dates, how bad it was, your notes and how you felt each day.
- **What you tell the app:** your answers during setup (your goal and its date, whether you can run for 30 minutes, earlier injuries and the days you can train), the shoes you add with the distance on them, and the app you say you log strength training in. They go to your server, for your coach.
- **Time away:** if you tell the app ahead of time that you will be away, the first and last day, whether you can run there, and the line of text you add if you want to. It is kept on your server as a note for your coach. You type the days yourself: the app does not take them from your calendar.
- **Your calendar, if you switch it on:** with "Show in iOS Calendar" under Settings → Training, the app adds your planned runs and strength sessions to a calendar of its own, named Loopback, in the Calendar app: each with its name, its day and time, and for a strength session the name of its plan. It keeps them up to date and removes them when you switch the option off. iOS grants this as access to your calendars as a whole; the app reads only its own Loopback calendar and leaves your other events alone. The calendar is made in your default calendar account, so if that account syncs, with iCloud for instance, these entries go where it takes them, under that provider's terms.
- **Routes you run more than once:** to show the earlier times you ran the same route, the app compares the routes of your runs on your phone. It keeps a shortened copy of each route it compared, one point every 50 metres, so it doesn't have to read them again. That copy stays on your phone, is not part of its backup, and is removed when you sign out.
- **How you walk during an injury:** if you share Recovery and choose to see this for an injury you logged, the app reads your walking asymmetry and walking speed from Apple Health and compares the last days with the weeks before the injury. Apple Health asks for your permission at that moment. The readings are only shown to you: the app does not store them and does not send them to your server or anywhere else. It remembers on your phone for which injuries you chose to see them, until you sign out.
- **Fuelling:** if you share Nutrition, the drinks, gels and other products you save in the app, what you record having drunk and eaten on a workout, and what you plan to take on one.
- **Readings you delete in Apple Health:** if you delete a sleep record or a reading of weight, body fat, lean body mass or VO₂ max in Apple Health, the app has your server remove it too, at the next sync. To know what to remove, it keeps a list on your phone of the readings it sent and when they were taken. That list is locked with your phone, is not part of its backup, goes nowhere and is deleted when you sign out. A workout you delete in Apple Health stays on your server.
- **Reminders, Siri and Shortcuts:** reminders about your runs are made on your phone, without an outside service. The app's actions in Siri, Spotlight and the Shortcuts app run on your phone and use what the app already shows.
- **Files and messages you send yourself:** the GPX file of a run, and the message the app writes for you to give your coach, go only where you send them, from the iOS share sheet or by pasting.
- **Settings:** your preferences and sync bookkeeping, stored on your device.

## Connecting with a QR code

Instead of typing, you can connect the app by scanning the QR code your server's dashboard shows you.

- **Camera:** the app uses the camera only while that scanner is open, and only to read the code. It takes no photos or video, and nothing from the camera is stored or sent anywhere.
- **What the code holds:** your server's address, your username and a one-time code. The app shows you the address and the account, and when you confirm, sends the one-time code to your server to sign in. As with a password, the access token your server returns is stored in the iOS Keychain.
- **The link in the code:** the QR code is written as a link to this website, so that iOS opens it in Loopback and in no other app. If it is opened on a device without the app, the browser loads a page of this site that explains how to install it. The server address, username and one-time code come after the `#` in that link, a part browsers do not send, so this site does not receive them.

## Using the app without a server

You can use the app without connecting it to a server. It then keeps your training plan on your iPhone, and there is no server, yours or the developer's, behind it.

- **What is kept on your phone:** your plan and its sessions, and what you told the app: your answers during setup with your year of birth and your age, time away, and why you missed or changed a run. Of each run the app has read from Apple Health it keeps a short record: when it was, how long and how far, the effort you rated it, its split times with their heart rate, and the session it counted for. All of it is in a file on your iPhone, which is deleted when you sign out.
- **Nothing is sent:** the app reads Apple Health as described above, to show you your runs and to write the texts below, and sends none of it anywhere.
- **Texts for your assistant:** the app can write a text that asks an AI assistant for a training plan, a text that brings the assistant up to date while a plan runs, and a text about one run. They hold what you told the app, your plan and what became of its sessions, and figures of your runs from Apple Health: days, distances, times and paces, the average heart rate and the effort you rated, and for a single run its steps, its splits and the time in each heart rate zone. No route and no place is in them. The app shows you the text and does nothing else with it: it leaves your phone only when you copy or share it yourself. What you paste into an assistant is processed by the company behind that assistant, under its terms.
- **The plan you bring back:** you paste the plan your assistant wrote into the app, where it is read and kept on your phone. Its sessions go to the Workout app on your Apple Watch, as they do with a server.

## Sharing a run as a picture

You can turn a finished run into a picture and share it from the run's screen.

- **Made on your phone:** the picture is drawn on your device from the run the app already shows. Nothing is uploaded to make it, unless you ask for a map (see below), and the app sends it nowhere itself. It goes only where you send it from the iOS share sheet.
- **What is on it:** the date and name of the run, its distance, time and average pace, and where the run has them its climb and the effort you rated it. Your average heart rate is on it only if you switch that on. The file carries no location, time of day or other hidden information.
- **The route:** shown by default as a bare line, without a map, place names or coordinates, and with the first and last stretch left off so it does not start or end at your door. You can switch it off. Someone who knows the area may still recognise the shape.
- **A map, if you ask for one:** you can switch on a map behind the route. It is off until you do. The picture then shows the area you ran in, with its street and place names, so anyone who sees it can tell where you run. The first and last stretch of the route stay off. To draw the map, your phone asks Apple Maps for that area, as it does for the map on a run's own screen. The run itself is not sent.
- **Photos:** if you choose Save Image, iOS asks whether Loopback may add to your photo library. That permission only lets the picture be added. The app cannot see the photos you have.
- **A photo of your own:** you can put one of your photos behind the figures. You pick it in the iOS photo picker, which hands the app that one photo and no access to the others. The app uses it to draw the picture and does not keep it. A photo's file can say where and when it was taken. None of that goes into the picture.

## Where your data goes

The app sends the data above to the Loopback Server at the address you configured, except for what is described as staying on your phone. Used without a server, it sends the data nowhere. The one other place anything goes is your own Apple Watch, as described below. The developer does not operate that server and has no access to it or to your data. There is no developer-run cloud service, account system or backup behind the app.

The app does not store your Apple Health data in iCloud.

### Your Apple Watch

If an Apple Watch is paired with your iPhone, Loopback has an app on it that shows your next planned runs and strength sessions, and a complication that shows the next one on your watch face if you add it there. The watch app does not sign in to your server and reads nothing from Apple Health. Your iPhone hands it a short list instead: for each of your next few planned runs, its name, its day and time, how long it is, the name of the shoes you planned for it, and the workout itself: its steps, with their lengths and their pace or heart rate targets. That is the same workout the app puts in the Workout app on your watch. For each of your next planned strength sessions the list has its name and its day, and nothing else. With it the watch app can list a run's steps and open the run in the Workout app for you to start. The Workout app records the run; the Loopback watch app records nothing.

The list goes straight from your iPhone to your own watch, over the connection Apple provides between the two, and is kept by the watch app, which is where the complication reads it. The watch app sends nothing back, and nothing to anyone else.

### Widgets

The Next Run and Race Countdown widgets, on your Home Screen and Lock Screen, show your next planned sessions and the days left until your race, with its goal if you choose that. They draw from a short list the app writes on your phone: the one it hands the watch app, and your race with its goal. The widgets connect to nothing, read nothing from Apple Health and hold no sign-in, and the list is removed when you sign out. A widget on the Lock Screen can be read by anyone who can see your phone.

### AI coaching

The app itself does not send data to any AI provider. The Loopback Server can expose your data to an AI assistant that you, or your server's operator, choose to connect to it. If you do that, the data the assistant requests is processed by that assistant's provider under their terms. The domain choices you make in the app are passed to your server so that it can limit what the coach is offered, but the server operator ultimately controls what the server does.

### Connection security

The app lets you connect to your server over HTTPS or plain HTTP, because many self-hosted servers sit on a private network such as a home LAN or a VPN. Data sent over plain HTTP is not encrypted by the app. Use HTTPS, or an encrypted private network, whenever the connection leaves a network you control.

## What the developer collects

Nothing. The app has no analytics, no advertising, no tracking and no third-party SDKs that transmit data. Your health data is never used for advertising, marketing or data mining, and it is never sold or shared with data brokers.

Two things are handled by Apple, under Apple's own privacy policy, and reach the developer only if you choose to share them:

- If you install the app through TestFlight, Apple may share crash reports and any feedback or screenshots you submit, along with the email address you used if you were invited by email.
- If you have enabled "Share with App Developers" in iOS settings, Apple provides aggregated, non-identifying crash and usage statistics.

If you contact the developer for support, by email or through a GitHub issue, the developer sees whatever you choose to include, including your email address if you write by email. Please do not post health data or server credentials in a public issue.

## How long data is kept, and how to delete it

- **On your phone:** signing out in the app removes your access token. Deleting the app removes everything it stored on the device.
- **Without a server:** signing out removes your plan, and everything else the app kept for it, from your phone. Nothing was stored anywhere else.
- **On your Apple Watch:** when you sign out on your iPhone, the app tells the watch app to remove its list of planned runs, which happens the next time the two are in touch. Deleting the watch app removes the list too.
- **In Apple Health:** the app does not change or delete your Health data. You can withdraw the app's access at any time in the Health app under Sharing, or in iOS Settings.
- **On your server:** data already synced stays on your Loopback Server until it is deleted there, apart from the readings you delete in Apple Health, as described above. Turning a domain off in the app stops further syncing of that domain. Deleting what is already stored is done on the server, by you or its operator.

Because the developer holds no data about you, there is nothing for the developer to export, correct or erase. Requests about data on a server should go to the person who operates it.

## The review demo server

For App Store and TestFlight review, the developer may temporarily run a demonstration server containing synthetic data for a fictional athlete. It is intended for Apple's reviewers. Do not sign in to it with the app on a device holding your real Health data, as the app would sync that data to it.

## Children

The app is not directed at children under 13, and the developer does not knowingly collect information from anyone, including children.

## Changes to this policy

If the app starts handling data differently, this page will be updated and the effective date above will change. The history of this page is public in the project's source repository.

## Contact

Questions about this policy can be sent to [loopback@ardenlab.dev](mailto:loopback@ardenlab.dev), or raised through the [app's issue tracker on GitHub](https://github.com/aderaaij/loopback-training-app/issues). See the [support page](/support/) for other help.
