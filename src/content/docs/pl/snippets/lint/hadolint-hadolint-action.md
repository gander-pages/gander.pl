---
title: Hadolint
description: Lintuje Dockerfile.
topic: devops
tags: [lint, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v3.5.0

## Kiedy używać

- Dockerfile się zmienia i ma być lintowany według reguł DL/SC przy każdym pull requeście.

## Kiedy nie używać

- Dockerfile jest generowany.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/devcontainer-lint.yml` (krok workflow) i `.hadolint.yaml` (ignorowane reguły z powodami):

```yaml
- name: Lint Dockerfile
  uses: hadolint/hadolint-action@06be81baf89a55ffd0e24b8f04a4185738dd3387 # v3.5.0
  with:
    dockerfile: .devcontainer/Dockerfile
    config: .hadolint.yaml
    failure-threshold: warning
```

```yaml
ignored:
  # Debian 11 is EOL and frozen on archive.debian.org, so pins would never move.
  - DL3008
  # Alpine drops old package revisions, so apk pins break rebuilds.
  - DL3018
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `dockerfile` | `.devcontainer/Dockerfile` | Plik do lintowania. |
| `config` | `.hadolint.yaml` | Ignorowane reguły, każda z powodem. |
| `failure-threshold` | `warning` | Ostrzeżenia i błędy kończą zadanie niepowodzeniem. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

1 użycie w `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-lint.yml`, które ignoruje DL3008, DL3018, DL3059 i DL3066, każdą z jednowierszowym powodem w `.hadolint.yaml`.

## Pułapki

- Każda ignorowana reguła potrzebuje powodu w konfiguracji, inaczej zostaje na zawsze.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
