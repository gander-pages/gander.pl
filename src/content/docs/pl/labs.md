---
lastUpdated: 2026-12-11T15:30:00+01:00
title: ⚗️ Gander Labs
description: "Projekty w trakcie: Claude Hub, Claude Ping Pong, Surreal Locations, GitHub Dashboard, GitHub Viewer, TagInfo Vector DB i Composer Audit Ignore."
topic: misc
tags: [labs, mcp, projects, claude code, cloudflare, pushover, surrealdb, github, osm, taginfo, composer]
---

To moje zamknięte eksperymenty. Na razie służą wyłącznie do mojego prywatnego użytku; niektóre z nich <u>**może**</u> kiedyś
opublikuję, ale niczego nie obiecuję. Opisuję je tutaj mimo to, bo lubię się pochwalić, że istnieją.

Prace nad nimi wciąż trwają, więc ich zakres i wybory techniczne mogą się zmienić.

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

## GitHub Viewer

Widok tylko do odczytu otwartych pull requestów ze wszystkich organizacji, napisany od zera (to nie kontynuacja GitHub Dashboard)
i wdrożony jako [Cloudflare Worker](https://developers.cloudflare.com/workers/).

- jeden [fine-grained personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
  na organizację, z samym uprawnieniem *Pull requests* tylko do odczytu,
- tokeny niczego nie potrafią poza odczytem, więc ich wyciek nie jest katastrofalny i nic nimi nie da się zepsuć,
- widać wyłącznie pull requesty, i to tylko ich tytuły.

![GitHub Viewer na szerokim ekranie: panel boczny z repozytoriami i organizacjami oraz otwarte pull requesty pogrupowane według repozytoriów](../assets/github-viewer-desktop.png)
*Zrzut ekranu: GitHub Viewer v0.1.0 na szerokim ekranie.*

![GitHub Viewer na wąskim ekranie: te same listy ułożone w jednej kolumnie](../assets/github-viewer-mobile.png)
*Zrzut ekranu: GitHub Viewer v0.1.0 na wąskim ekranie.*

## TagInfo Vector DB

Wektoryzacja danych z [Taginfo](https://taginfo.openstreetmap.org/) i [Wiki OpenStreetMap](https://wiki.openstreetmap.org/),
powiązana z [OSM Tagging Schema MCP](/pl/projects/openstreetmap). Bazą danych jest [sqlite-vec](https://github.com/asg017/sqlite-vec);
rozważany jest też [SurrealDB](https://surrealdb.com/).

## Composer Audit Ignore

`composer audit` zgłasza ostrzeżenia bezpieczeństwa i porzucone pakiety. Wyciszenie tych, które akceptujesz, wymaga
ręcznego przepisania każdej pozycji do `composer.json`, a wpisy, które nie są już potrzebne (naprawione podatności,
pakiety już nieporzucone lub odinstalowane), zostają tam na zawsze. Ten projekt ma to rozwiązać.
