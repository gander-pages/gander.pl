---
lastUpdated: 2026-12-04T15:07:00+01:00
title: ⚗️ Gander Labs
description: "Projekty w trakcie: Claude Hub, Claude Ping Pong, Surreal Locations, GitHub Dashboard, TagInfo Vector DB, Composer Audit Ignore i Overpass MCP."
topic: misc
tags: [labs, mcp, overpass, projects, claude code, cloudflare, pushover, surrealdb, github, osm, taginfo, composer]
---

Projekty, nad którymi prace jeszcze trwają. Ich zakres i wybory techniczne mogą się zmienić.

## Claude Hub

Panel do [Claude Code](https://claude.com/product/claude-code), uruchamiający zdalne instancje na własnym VPS, w trybie Remote Control (RC).
I to nie jedną: w jednym panelu może być wiele instancji.

![Panel Claude Hub: formularz uruchamiania instancji z polami projektu, tytułu, typu, odnośników i pierwszego polecenia, nad listą instancji](../assets/claude-hub-panel.png)
*Zrzut ekranu: panel Claude Hub.*

## Claude Ping Pong

[Cloudflare Email Worker](https://developers.cloudflare.com/email-routing/email-workers/), który wyciąga magic link z e-maila
logowania do Claude i wysyła go na telefon przez [Pushover](https://pushover.net/). Przychodzi e-mail (*ping!*), wychodzi
powiadomienie push (*pong!*).

Poczta nigdy nie ginie: wszystko, czego nie udało się dostarczyć przez Pushover, trafia na zapasową skrzynkę.
Projekt nie uruchamia instancji Claude Code ani nimi nie zarządza.

W planach: powiadomienia nie tylko przez Pushover, z użyciem [Shoutrrr](https://github.com/nicholas-fedor/shoutrrr) lub
[Apprise](https://github.com/caronc/apprise).

## Surreal Locations

Rysowanie mapy na podstawie danych zarejestrowanych przez [FlowTrigger](https://flowtrigger.app/). Bazą danych jest [SurrealDB Cloud](https://surrealdb.com/cloud).

## GitHub Dashboard

Zarządzanie wszystkimi repozytoriami we wszystkich organizacjach w jednym miejscu:

- spójność danych,
- masowa akceptacja pull requestów.

![Widok macierzy w GitHub Dashboard: ustawienia repozytoriów obok siebie, z rozpikselowanymi nazwami repozytoriów i częścią kolumn](../assets/github-dashboard-matrix.png)
*Zrzut ekranu: widok macierzy w GitHub Dashboard.*

## TagInfo Vector DB

Wektoryzacja danych z [Taginfo](https://taginfo.openstreetmap.org/) i [Wiki OpenStreetMap](https://wiki.openstreetmap.org/),
powiązana z [OSM Tagging Schema MCP](/pl/projects/osm-tagging-schema-mcp). Bazą danych jest [sqlite-vec](https://github.com/asg017/sqlite-vec);
rozważany jest też [SurrealDB](https://surrealdb.com/).

## Composer Audit Ignore

`composer audit` zgłasza ostrzeżenia bezpieczeństwa i porzucone pakiety. Wyciszenie tych, które akceptujesz, wymaga
ręcznego przepisania każdej pozycji do `composer.json`, a wpisy, które nie są już potrzebne (naprawione podatności,
pakiety już nieporzucone lub odinstalowane), zostają tam na zawsze. Ten projekt ma to rozwiązać.

## Overpass MCP

Nienazwany jeszcze serwer MCP, który pośredniczy między agentami AI a [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API),
z którego korzysta [Overpass Turbo](https://overpass-turbo.eu/), ponieważ bezpośrednie połączenia od AI są odrzucane.
