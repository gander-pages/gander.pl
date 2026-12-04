---
lastUpdated: 2026-12-04T12:00:00+01:00
title: "OSM Tagging Schema MCP"
description: "An MCP server that gives AI agents OpenStreetMap tagging schema tools: validate tags, query values and search presets."
topic: osm
tags: [osm, openstreetmap, mcp, ai, llm, tagging, schema]
---

[osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp)

## Description

A [Model Context Protocol](https://modelcontextprotocol.io) server that gives AI agents access to the
[OpenStreetMap](https://www.openstreetmap.org/) tagging schema from
[`@openstreetmap/id-tagging-schema`](https://github.com/openstreetmap/id-tagging-schema).
An agent can validate tags, query values, search and read presets, compare tag sets and get suggestions.

The answers come from the schema data only: the server does not query OSM and has no AI inside.
It has no user interface, so you need an MCP client such as Claude Code. To edit the map by hand,
use [iD](https://github.com/openstreetmap/iD) or [JOSM](https://josm.openstreetmap.de/).

## Installation

Add the server to Claude Code:

```bash
# npx
claude mcp add --transport stdio osm-tagging-schema -- npx -y @gander-mcp/osm-tagging-schema-mcp

# Docker
claude mcp add --transport stdio osm-tagging-schema -- docker run -i --rm ghcr.io/gander-mcp/osm-tagging-schema-mcp:latest
```

## Status

This is a proof of concept. It works well for format conversion, comparing tag sets, reading presets
and values, and validating popular tags. It is weak at detecting deprecated tags and at search
(typos, multiple words, keys with a colon). See the
[limitations of each tool](https://github.com/gander-mcp/osm-tagging-schema-mcp#what-works-and-what-doesnt).

A proof of concept of a new approach to this server is in progress. There is no release date yet.

## Source code

+ [gander-mcp/osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp) (GPL-3.0)
