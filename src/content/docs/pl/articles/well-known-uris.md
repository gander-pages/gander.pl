---
lastUpdated: 2026-11-27T11:15:00+01:00
title: /.well-known/ w praktyce
description: Czym jest katalog /.well-known/ (RFC 8615) i pięć wybranych ścieżek, od security.txt po mercure.
topic: devops
tags: [well-known, rfc 8615, security, tls, openid connect, webauthn, passkeys, mercure, symfony]
---

Katalog `/.well-known/` to zarezerwowane miejsce w katalogu głównym domeny, w którym usługi publikują pliki pod **uzgodnionymi z góry nazwami**. Dzięki temu przeglądarka, urząd certyfikacji, klient OAuth czy menedżer haseł wie, gdzie szukać informacji o stronie, bez żadnej wcześniejszej konfiguracji. Zasady określa [RFC 8615](https://www.rfc-editor.org/rfc/rfc8615), a listę nazw prowadzi IANA.

Rejestr ma dziś ponad sto wpisów, ale większość z nich dotyczy IoT, telekomunikacji lub niszowych protokołów. Poniżej pięć, które wybrałem jako interesujące: najpierw `security.txt`, a potem pozostałe, uporządkowane od najczęściej używanych.

## security.txt

Kontakt dla osób, które znalazły podatność ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)). Czytają go badacze bezpieczeństwa, platformy bug bounty i skanery. Pola `Contact` i `Expires` są wymagane.

```text
Contact: mailto:security@example.com
Expires: 2027-11-27T00:00:00.000Z
Preferred-Languages: en, pl
Policy: https://example.com/security-policy
```

Ustaw przypomnienie przed datą `Expires`, ponieważ skanery zgłaszają wygasły plik jako błąd.

Dwa przydatne narzędzia: [securitytxt.org](https://securitytxt.org/) objaśnia format i generuje plik, a [securitytxts.com](https://securitytxts.com/) sprawdza jego zgodność z RFC 9116, także przez API, które można wywołać z CI.

## acme-challenge

Weryfikacja domeny przy wydawaniu certyfikatu TLS (wyzwanie HTTP-01 z [RFC 8555](https://www.rfc-editor.org/rfc/rfc8555#section-8.3)). Let's Encrypt i inne urzędy certyfikacji ACME pobierają plik przez zwykłe HTTP na porcie 80. Plik tworzy klient: certbot, Caddy, Traefik lub cert-manager.

```text
GET /.well-known/acme-challenge/LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0

LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0.9jg46WB3rR_AHD-EBXdN7cBkH1WOu0tA3M9fm21mqTI
```

Najczęstszy problem: przekierowanie na HTTPS albo reguła reverse proxy, która przechwytuje ścieżkę, zanim dotrze ona do klienta ACME.

## openid-configuration

Metadane dostawcy OpenID Connect ([OIDC Discovery](https://openid.net/specs/openid-connect-discovery-1_0.html)): adresy endpointów, lokalizacja kluczy JWKS, obsługiwane algorytmy. Biblioteki klienckie konfigurują się same na podstawie samego adresu wystawcy (issuer). Korzystają z tego m.in. `OidcTokenHandler` w Symfony, `openid-client` w Node, Keycloak i Entra ID.

```json
{
  "issuer": "https://id.example.com",
  "authorization_endpoint": "https://id.example.com/auth",
  "token_endpoint": "https://id.example.com/token",
  "jwks_uri": "https://id.example.com/certs",
  "response_types_supported": ["code"]
}
```

Dla czystego OAuth 2.0 odpowiednikiem jest `oauth-authorization-server` ([RFC 8414](https://www.rfc-editor.org/rfc/rfc8414)).

## webauthn

Lista domen, które mogą używać tego samego klucza dostępu (passkey) ([WebAuthn Level 3, Related Origin Requests](https://www.w3.org/TR/webauthn-3/#well-known-uri-registration)). Przydaje się, gdy jedna usługa działa pod kilkoma domenami, na przykład `.com` i `.pl`. Przeglądarka pobiera plik z domeny RP ID i sprawdza, czy wywołujący origin jest na liście. Po stronie serwera obsługują to m.in. `web-auth/webauthn-framework` (Symfony) i SimpleWebAuthn (Node).

```json
{
  "origins": ["https://example.com", "https://example.pl"]
}
```

## mercure

Domyślny adres huba [Mercure](https://mercure.rocks/spec), protokołu do wysyłania aktualizacji z serwera do przeglądarki przez Server-Sent Events. Wydawca wysyła aktualizacje metodą POST, a subskrybent otwiera `EventSource` z parametrem `topic`. W ekosystemie Symfony to standard: MercureBundle, API Platform i szablon Symfony Docker z modułem Mercure w Caddy.

```js
const url = new URL('https://example.com/.well-known/mercure');
url.searchParams.append('topic', 'https://example.com/books/1');

new EventSource(url).onmessage = (event) => console.log(JSON.parse(event.data));
```

API może wskazać hub nagłówkiem `Link: <https://example.com/.well-known/mercure>; rel="mercure"`.

## Pełna lista

Wszystkie zarejestrowane ścieżki wraz z odnośnikami do specyfikacji znajdziesz w rejestrze IANA: [Well-Known URIs](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml).
