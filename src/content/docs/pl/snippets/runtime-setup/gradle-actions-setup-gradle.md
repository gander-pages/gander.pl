---
title: Setup Gradle
description: Przygotowuje Gradle z jego cache.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v6.5.0

## Kiedy używać

- Projekt Gradle (tu aplikacja na Androida) uruchamia `./gradlew` w CI i chce cache Gradle.

## Kiedy nie używać

- Projekt nie używa Gradle.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Miejsce w cache liczy się do limitu cache repozytorium (nie sprawdzano).

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow, po `setup-java`):

```yaml
- uses: gradle/actions/setup-gradle@9de80aa3c95575db3e2f0b073e31fbed0151b9b6 # v6.5.0
- name: Unit tests
  run: ./gradlew :core:test
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| (brak) | wartości domyślne | Akcja jest używana bez wejść. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-setup-java`.

## Warianty

2 użycia w jednym projekcie, `v6.5.0`: `gander-labs/posazki-demimoza-android/.github/workflows/ci.yml` (testy, lint, debugowy APK) i `release.yml` (podpisane wydanie).

## Pułapki

- Zadanie wydania, które przywraca keystore do podpisywania, nie może dzielić zapisu cache z niezaufanymi buildami; workflow wydania sprawdza tu, czy jego sekrety istnieją, zanim zacznie budować.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
