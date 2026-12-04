---
lastUpdated: 2026-12-04T12:00:00+01:00
title: "OSM Tagging Schema MCP"
description: "Serwer MCP, który daje agentom AI narzędzia do schematu tagowania OpenStreetMap: walidację tagów, wartości i presety."
topic: osm
tags: [osm, openstreetmap, mcp, ai, llm, tagging, schema]
---

[osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp)

## Opis

Serwer [Model Context Protocol](https://modelcontextprotocol.io), który daje agentom AI dostęp do schematu
tagowania [OpenStreetMap](https://www.openstreetmap.org/) z
[`@openstreetmap/id-tagging-schema`](https://github.com/openstreetmap/id-tagging-schema).
Agent może walidować tagi, sprawdzać wartości, wyszukiwać i czytać presety, porównywać zestawy tagów
i dostawać sugestie.

Odpowiedzi pochodzą wyłącznie z danych schematu: serwer nie odpytuje OSM i nie ma w sobie AI.
Nie ma też interfejsu użytkownika, więc potrzebny jest klient MCP, np. Claude Code. Do ręcznej edycji mapy
użyj [iD](https://github.com/openstreetmap/iD) albo [JOSM](https://josm.openstreetmap.de/).

## Instalacja

Dodaj serwer do Claude Code:

```bash
# npx
claude mcp add --transport stdio osm-tagging-schema -- npx -y @gander-mcp/osm-tagging-schema-mcp

# Docker
claude mcp add --transport stdio osm-tagging-schema -- docker run -i --rm ghcr.io/gander-mcp/osm-tagging-schema-mcp:latest
```

## Status

To proof of concept. Dobrze sprawdza się w konwersji formatów, porównywaniu zestawów tagów, odczycie
presetów i wartości oraz walidacji popularnych tagów. Słabo wykrywa przestarzałe tagi i słabo wyszukuje
(literówki, wiele słów, klucze z dwukropkiem). Zobacz
[ograniczenia poszczególnych narzędzi](https://github.com/gander-mcp/osm-tagging-schema-mcp#what-works-and-what-doesnt).

Trwają prace nad proof of concept nowej koncepcji tego serwera. Terminu wydania jeszcze nie ma.

## Kod źródłowy

+ [gander-mcp/osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp) (GPL-3.0)
