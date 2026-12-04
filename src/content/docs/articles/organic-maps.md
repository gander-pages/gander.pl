---
lastUpdated: 2026-12-04T23:30:00+01:00
title: Organic Maps, a map you can fix yourself
description: Why I use Organic Maps, what the December 2026 Android release changes for walkers and cyclists, and why it is worth mapping stairs in OpenStreetMap.
topic: osm
tags: [organic maps, openstreetmap, offline maps, navigation, android, ios, privacy, stairs, mapping]
---

[Organic Maps](https://organicmaps.app/) is a free, open-source map and navigation app for Android and iOS. It works fully offline, has no ads, and does not track you. The maps come from [OpenStreetMap](https://www.openstreetmap.org/), the map of the world built by volunteers, so every road, path and staircase in the app was drawn by someone who walked there or traced it from an aerial photo.

I recommend it to anyone who is tired of a map that needs a connection, an account and a pile of permissions just to show the way to the shop. You can install it from [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), the [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/), or as an APK from [GitHub releases](https://github.com/organicmaps/organicmaps/releases).

## What is new

The Android release [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) matters most to people who walk and ride a bike:

- avoid stairs when walking or cycling, and cyclists can also avoid unpaved roads,
- walking routes mark difficult trails, so you can choose to avoid them,
- pick a starting point on the map or the elevation chart, and follow a saved track in either direction,
- improved track recording and GPS recovery, faster search, and address search improved in the US and Canada.

It also has turn-by-turn navigation by bike, not only by car and on foot. This year also brought public transport routing, alternate routes, route optimization that reorders intermediate stops, 3D terrain and a button to reverse a route. In June the app started warning about steps on walking and cycling routes, and six months later it can avoid them. The avoidance options live in **Navigation settings**, with a separate tab for car, walking and bike. On the screenshots the interface is in Polish.

![Organic Maps navigation settings in Polish: three screens for car (avoid toll roads, unpaved roads, ferries and motorways), walking (avoid ferries, stairs and difficult trails) and bike (avoid unpaved roads, ferries and stairs)](../assets/organic-maps-navigation-settings.png)

## Why I fix the map myself

Google Maps navigation in my area has serious errors. In one place it routed me toward a drop, along a path that does not exist. I tried to fix it and reported it with photos as documentation, and the navigation kept leading there anyway.

OpenStreetMap works differently: I corrected the roads and paths there myself, and the fix is on the map for everyone. Organic Maps does not lead me into a drop, because it uses that corrected data. You cannot do the same with a map you can only send reports to.

The same trip in both apps. Left: Google Maps. Right: Organic Maps.

![Two navigation screens in Polish for the same start and destination: Google Maps on the left and Organic Maps on the right](../assets/organic-maps-vs-google-maps.png)

## Stairs are only as good as the data

Organic Maps does not know where the stairs are. It knows what OpenStreetMap says, and a staircase is there only if somebody mapped it, as a way tagged [`highway=steps`](https://wiki.openstreetmap.org/wiki/Tag:highway=steps). Where nobody did, the router happily sends you up the stairs, and "avoid stairs" cannot help.

Here is what it does when the stairs are on the map. A walking route between the same two points, with stairs allowed on the left (7 min, 490 m) and with **Avoid stairs** switched on the right (10 min, 750 m). The router takes the longer way around.

![Two walking routes in Organic Maps between the same points: a shorter one over stairs on the left and a longer one avoiding them on the right](../assets/organic-maps-avoid-stairs.png)

I have to admit that I haven't added stairs to the map for a long time. Now I have a reason to: the setting is only useful if the stairs are on the map. Pick a place you know well, check whether its stairs are there, and add the missing ones.

If you want to improve the map without learning tags, try [StreetComplete](https://streetcomplete.app/). It shows missing data around you as quests, you answer a simple question on site, and the answer goes to OpenStreetMap in your name. It even asks which way existing stairs go up, but it cannot draw new ways, so missing stairs still need an editor such as iD.

On the left, quests around me on the map. On the right, one of them: which way do these stairs go up?

![StreetComplete in Polish: a map full of quest pins on the left, and a stairs quest asking in which direction the stairs go up on the right](../assets/streetcomplete-stairs-quest.png)

A short setup guide, with the list of tags worth adding to stairs, is on my OpenStreetMap site: [Organic Maps on openstreetmap.gander.pl](https://openstreetmap.gander.pl/organic-maps).
