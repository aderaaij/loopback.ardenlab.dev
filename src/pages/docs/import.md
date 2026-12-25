---
layout: ../../layouts/Docs.astro
title: Import workouts
description: "Add runs and other workouts from FIT or GPX files, recorded with another watch or app. You need the dashboard for it, and no iPhone."
path: /docs/import/
---

Importing needs server version 0.1.64 or newer. The version is at the end of `https://<your-server>/api/health`, and [Upgrading](/docs/upgrading/) says how to get a newer one.

## 1. Get the files

Most watches and apps can export a workout as a FIT or GPX file. Take FIT when you can choose: it usually holds more, such as heart rate, pauses and the distance the device measured.

- **Garmin Connect**, on the web: open an activity, click the gear icon and choose **Export Original**. You get a zip with the FIT file in it, which you can import as it is.
- **Strava**, on the web: open one of your activities and choose **Export Original** or **Export GPX** from the menu with the three dots. To get everything at once, use **Download your account** in Strava's settings. Unpack that download and choose the workout files in it.

These menus belong to Garmin and Strava, and they move things around now and then.

TCX files are not supported. Export the workout as FIT or GPX.

## 2. Import them

1. Open the dashboard as yourself (not as `admin`) and go to **Workouts → Import workouts**.
2. Click **Choose files** and pick as many as you like.
3. Keep the dialog open until it says **Finished**. Each file shows what became of it.

| The dialog says | What it means |
|---|---|
| **Added** | The workout is new |
| **Already there** | The workout was on your server, and nothing changed |
| **Already there, route and splits added** | The workout was there without a route or splits, and now has the file's |
| **What kind of workout is this?** | The file does not say. Choose the kind below the list and click **Import** |

A file can be 16 MB at most. A zip can hold up to 20 workouts: unpack a bigger one and choose the files in it.

<div class="check">

**Check it worked.** **Workouts** lists the run on the day you ran it. Open it to see its route, splits and heart rate, as far as the file has them.

</div>

## What you get

An imported workout is like any other. It counts for your best efforts and training load, and the coach can read it.

A file holds a workout and nothing else. Sleep, resting heart rate, weight and steps come from the iPhone app, and so do planned workouts on a watch.

## Together with the iPhone app

You can use both. When the app sends a workout you imported earlier, the app's version takes its place. It keeps the file's route if it has none of its own, along with your fuelling, the coach's analysis, and the shoes and planned session you chose yourself.

## From a script

The same import is one request per file, with a full token from **Settings → Devices & tokens → New token**:

```bash
curl -X POST "https://<your-server>/api/workouts/import" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/octet-stream" \
  --data-binary @run.fit
```

If the answer says `needs_activity`, send the file again with `?activity_type=running`, or whatever it was, at the end of the address.

## When a file does not come out right

FIT import was tested with sample files from several devices, and not yet with every watch. If a workout looks wrong, open a [server issue](https://github.com/aderaaij/loopback-training-server/issues) and name the device and the app. Do not attach the file: issues are public, and it can show where you live.
