---
title: Setup Java
description: Instaluje JDK Temurin.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v6.3.0

## Kiedy używać

- Projekt na Androida lub JVM potrzebuje JDK, zanim uruchomi się Gradle.

## Kiedy nie używać

- Projekt nie używa Javy ani Kotlina.

## Dostępność i koszt

Akcja hostowana przez GitHub: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow):

```yaml
- uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
  with:
    distribution: temurin
    java-version: 25
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `distribution` | `temurin` | Eclipse Temurin OpenJDK. |
| `java-version` | `25` | Dokładna wersja główna. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`; po nim `gradle-actions-setup-gradle`.

## Warianty

2 użycia w jednym projekcie, `v6.3.0`: `gander-labs/posazki-demimoza-android/.github/workflows/ci.yml` i `release.yml`.

## Pułapki

- Ustaw JDK przed konfiguracją Gradle; Gradle używa Javy ze ścieżki.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
