---
lastUpdated: 2026-12-05T00:40:00+01:00
title: Recommended software
description: "Software worth installing, with what it does, licence, platforms and links: LocalSend, Buggregator and StreetComplete."
topic: misc
tags: [software, recommended, localsend, buggregator, streetcomplete, openstreetmap, open source]
---

Programs I use and recommend. Each entry says what the program does, under which licence it is published,
where it runs and where to find it.

## LocalSend

Sends files and text between nearby devices over the local network. There is no account, no server and no
cloud in between, and the internet is not needed. Transfers use HTTPS, and an optional PIN can protect them.
It is an open alternative to AirDrop that also works between a phone and a desktop of different makes.

- **Licence:** Apache-2.0, free, no ads or trackers.
- **Platforms:** Windows, macOS, Linux, Android and iOS, plus a [web version](https://web.localsend.org/).
- **Good for:** moving photos, documents and text between a phone and a computer without cables or messengers.
- **Limit:** both devices must be on the same network. Wi-Fi with client isolation hides devices from each other.
- **Links:** [localsend.org](https://localsend.org/), [source code](https://github.com/localsend/localsend).

## Buggregator

A debugging server for development. It is one process, a single binary of about 40 MB or a Docker image,
that catches what your application sends while you work on it: Sentry errors and traces, `dump()` output
from Symfony VarDumper and Ray, emails sent over SMTP, Monolog logs, XHProf profiles and plain HTTP requests.
Everything shows up live in one browser window. Your application only needs changed addresses, not an extra package.

- **Licence:** MIT, free, no account.
- **Platforms:** Linux, macOS and Windows on Intel/AMD and ARM, or Docker.
- **Good for:** replacing a separate mail catcher, webhook inspector and dump viewer on a development machine.
- **Note:** events live in memory and are lost on restart unless a database file is configured.
- **Links:** [buggregator.dev](https://buggregator.dev/), [source code](https://github.com/buggregator/server),
  [documentation](https://docs.buggregator.dev/), [my setup notes](/notes/buggregator).

## StreetComplete

An app for improving OpenStreetMap while you walk around. It finds missing map data near you and shows it as quests.
Each quest is one simple question, such as the name of a road or the surface of a path, that you answer on site.
The answer is uploaded to OpenStreetMap under your account, so you need no knowledge of OSM tags and no separate editor.
It works offline and is economical with mobile data.

- **Licence:** GPL-3.0-only, free.
- **Platforms:** Android and iOS.
- **Good for:** starting to contribute to OpenStreetMap with a phone, without learning the tagging schema first.
- **Note:** quests are limited to questions that have a simple answer; anything more complex needs a full editor.
- **Links:** [streetcomplete.app](https://streetcomplete.app/), [source code](https://github.com/streetcomplete/StreetComplete),
  [list of quests](https://wiki.openstreetmap.org/wiki/StreetComplete/Quests).
