---
lastUpdated: 2026-12-11T15:30:00+01:00
title: ⚗️ Gander Labs
description: "Projects in progress: Claude Hub, Claude Ping Pong, Surreal Locations, GitHub Dashboard, GitHub Viewer, TagInfo Vector DB and Composer Audit Ignore."
topic: misc
tags: [labs, mcp, projects, claude code, cloudflare, pushover, surrealdb, github, osm, taginfo, composer]
---

These are my closed experiments. For now I use them only privately; some of them <u>**may**</u> be published one day, but I make
no promises. I describe them here anyway, because I like to show off that they exist.

Work on them is still in progress, so their scope and technical choices may change.

## Claude Hub

A panel for [Claude Code](https://claude.com/product/claude-code) that starts remote instances on your own VPS, in Remote Control (RC) mode.
Not just one: a single panel can hold many instances.

![Claude Hub panel: a form for starting an instance, with project, title, type, references and first prompt, above the list of instances](./assets/claude-hub-panel.png)
*Screenshot: the Claude Hub panel.*

## Claude Ping Pong

A [Cloudflare Email Worker](https://developers.cloudflare.com/email-routing/email-workers/) that takes the magic link out of a Claude
sign-in email and sends it to your phone through [Pushover](https://pushover.net/). An email comes in (*ping!*), a push notification
goes out (*pong!*).

Mail is never dropped: anything that is not delivered through Pushover is forwarded to a fallback mailbox.
It does not run or manage Claude Code instances.

Planned: notifications beyond Pushover, through [Shoutrrr](https://github.com/nicholas-fedor/shoutrrr) or
[Apprise](https://github.com/caronc/apprise).

## Surreal Locations

Drawing a map from the data recorded by [FlowTrigger](https://flowtrigger.app/). The database is [SurrealDB Cloud](https://surrealdb.com/cloud).

## GitHub Dashboard

All-in-one management of every repository in every organization:

- keeping the repositories consistent,
- approving pull requests in bulk.

![GitHub Dashboard matrix view: repository settings compared side by side, with repository names and some columns pixelated](./assets/github-dashboard-matrix.png)
*Screenshot: the GitHub Dashboard matrix view.*

## GitHub Viewer

A read-only view of the open pull requests across every organization, written from scratch (not a continuation of GitHub Dashboard)
and deployed as a [Cloudflare Worker](https://developers.cloudflare.com/workers/).

- one [fine-grained personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
  per organization, with only the read-only *Pull requests* permission,
- the tokens can do nothing but read, so a leak is not catastrophic and nothing can be broken with them,
- only pull requests are shown, and only their titles.

![GitHub Viewer on a wide screen: a sidebar with repositories and organizations, and open pull requests grouped by repository](./assets/github-viewer-desktop.png)
*Screenshot: GitHub Viewer v0.1.0 on a wide screen.*

![GitHub Viewer on a narrow screen: the same lists stacked in one column](./assets/github-viewer-mobile.png)
*Screenshot: GitHub Viewer v0.1.0 on a narrow screen.*

## TagInfo Vector DB

Vectorization of the data from [Taginfo](https://taginfo.openstreetmap.org/) and the [OpenStreetMap Wiki](https://wiki.openstreetmap.org/),
related to the [OSM Tagging Schema MCP](/projects/openstreetmap). The database is [sqlite-vec](https://github.com/asg017/sqlite-vec);
[SurrealDB](https://surrealdb.com/) is also being considered.

## Composer Audit Ignore

`composer audit` reports security advisories and abandoned packages. Silencing the ones you accept means copying
every item into `composer.json` by hand, and entries that are no longer needed (fixed advisories, packages that are
no longer abandoned or installed) stay there forever. This project is meant to solve that.
