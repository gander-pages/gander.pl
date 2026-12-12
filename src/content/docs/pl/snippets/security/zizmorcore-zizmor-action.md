---
title: zizmor
description: Audytuje workflow GitHub Actions pod kątem problemów bezpieczeństwa (wstrzykiwanie, nieprzypięte akcje, zbyt szerokie uprawnienia).
topic: devops
tags: [security, github-action, raven-actions-actionlint]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v0.9.2

## Kiedy używać

- Pliki workflow mają być sprawdzane pod kątem bezpieczeństwa przy każdej zmianie, z adnotacjami w pull requeście.

## Kiedy nie używać

- Potrzebujesz tylko kontroli składni i shella; użyj actionlint (zizmor go nie zastępuje).

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Z `advanced-security: false` SARIF nie jest wysyłany, więc GitHub Code Security nie jest potrzebny.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow):

```yaml
- uses: zizmorcore/zizmor-action@1b4550e929643b8b26a62303c6bd64814271a4f1 # v0.9.2
  with:
    advanced-security: false
    annotations: true
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `advanced-security` | `false` (4 użycia) | Bez wysyłania SARIF; działa w repozytoriach prywatnych. |
| `annotations` | `true` (3) | Znaleziska pojawiają się w pull requeście. |
| `version` | `1.32.0` albo `1.33.1` (2 użycia) | Przypina zizmor, żeby nowe wydanie nie zmieniło po cichu wyników CI. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout` z `persist-credentials: false`.

## Warianty

4 użycia w 4 projektach, wszystkie `v0.9.2`. Bez akcji 5 projektów uruchamia `uvx zizmor .` po `astral-sh/setup-uv`, a `csp-gander-tools` uruchamia `pipx run zizmor==1.30.1 --min-severity medium .`.

- `gander-actions/skel-template-cli/.github/workflows/ci.yml`, `gander-pages/wianki/.github/workflows/ci.yml`, `gander-labs/desklet-n8n-todoist/.github/workflows/ci.yml`.

## Pułapki

- Wbudowane komentarze `zizmor: ignore[...]` muszą stać w linii, którą zgłasza zizmor; zmiana wersji może ją przesunąć.
- Znaleziska takie jak `artipacked` oznaczają, że checkout zachowuje dane uwierzytelniające; zadanie wydania, które wypycha, potrzebuje jawnego ignorowania.

### Problemy już naprawione (z historii repozytoriów)

- **Ignorowanie w złej linii.** zizmor 1.31.0 zgłosił `dangerous-triggers` na kluczu `pull_request_target` zamiast na `on:`, więc wbudowane ignorowanie przestało pasować i zadanie padało; przeniesiono ignorowanie i przypięto wersję (`gander-labs/Claude-Hub`, `47b773d`).
- **Poprawka została cofnięta.** Zestaw poprawek zizmor w `ci.yml` cofnięto i zrobiono od nowa, a do workflow auto-assign dodano ignorowanie dangerous-triggers (`gander-pages/wianki`, `b97c2d6`, `95ee6e2`, `cd094d0`).
- **Znalezisko zatrucia cache.** Cache npm usunięto z workflow wydania (`gander-pages/feng-shui-wlade`, `04bce5a`).
