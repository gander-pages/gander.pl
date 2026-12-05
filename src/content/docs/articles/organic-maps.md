---
lastUpdated: 2026-12-04T23:30:00+01:00
title: Organic Maps, a map you can fix yourself
description: Why I use Organic Maps, what the December 2026 Android release changes for walkers and cyclists, and how you can help improve the map.
topic: osm
tags: [organic maps, openstreetmap, offline maps, navigation, android, ios, privacy, stairs]
---

[Organic Maps](https://organicmaps.app/) is a free, open-source map and navigation app for Android and iOS. It works fully offline, has no ads, and does not track you. The maps come from [OpenStreetMap](https://www.openstreetmap.org/), the map of the world built by volunteers. Roads, paths and buildings are added by people like me, a bit like on Wikipedia, where anyone can contribute.

I recommend it to anyone who is tired of a map that needs a connection, an account and a pile of permissions just to show the way to the shop. You can install it from [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), the [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/), or as an APK from [GitHub releases](https://github.com/organicmaps/organicmaps/releases).

## What is new

The Android release [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) matters most to people who walk and ride a bike:

- avoid stairs when walking or cycling, and cyclists can also avoid unpaved roads,
- walking routes mark difficult trails, so you can choose to avoid them,
- pick a starting point on the map or the elevation chart, and follow a saved track in either direction,
- improved track recording and GPS recovery, faster search, and address search improved in the US and Canada.

Organic Maps navigates on foot, by bike, by car and by public transport. This year also brought public transport routing, alternate routes, route optimization that reorders intermediate stops, 3D terrain and a button to reverse a route. In June the app started warning about steps on walking and cycling routes, and six months later it can avoid them. The avoidance options live in **Navigation settings**, with a separate tab for car, walking and bike. On the screenshots the interface is in Polish.

![Organic Maps navigation settings in Polish: three screens for car (avoid toll roads, unpaved roads, ferries and motorways), walking (avoid ferries, stairs and difficult trails) and bike (avoid unpaved roads, ferries and stairs)](../assets/organic-maps-navigation-settings.png)

## Why I fix the map myself

Google Maps navigation in my area has serious errors. In one place it routed me toward a drop, along a path that does not exist. I tried to fix it and reported it with photos as documentation, and the navigation kept leading there anyway.

OpenStreetMap works differently: I corrected the roads and paths there myself, and the fix is on the map for everyone. Organic Maps does not lead me into a drop, because it uses that corrected data. You cannot do the same with a map you can only send reports to.

The same trip in both apps. Left: Google Maps. Right: Organic Maps.

![Two navigation screens in Polish for the same start and destination: Google Maps on the left and Organic Maps on the right](../assets/organic-maps-vs-google-maps.png)

## Avoiding stairs

This is a feature people waited a long time for. I use it when I travel on holiday with a suitcase: I want a shortcut, but I do not want to risk stairs. A walking route between the same two points, with stairs allowed on the left (7 min, 490 m) and with **Avoid stairs** switched on the right (10 min, 750 m). The router takes the longer way around.

![Two walking routes in Organic Maps between the same points: a shorter one over stairs on the left and a longer one avoiding them on the right](../assets/organic-maps-avoid-stairs.png)

## Help improve the map

I am a volunteer myself. If you want to help, start with [StreetComplete](https://streetcomplete.app/). It shows missing data around you as quests, each one a simple question you answer on site, and the answer goes to OpenStreetMap in your name. Working with the iD or JOSM editors takes more practice and persistence, but it is worth it.

On the left, quests around me on the map. On the right, one of them.

![StreetComplete in Polish: a map full of quest pins on the left, and a quest asking in which direction a set of stairs goes up on the right](../assets/streetcomplete-stairs-quest.png)

A fuller guide is on my OpenStreetMap site: [Organic Maps on openstreetmap.gander.pl](https://openstreetmap.gander.pl/organic-maps).
