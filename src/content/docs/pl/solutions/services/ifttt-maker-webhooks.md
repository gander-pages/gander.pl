---
lastUpdated: 2023-05-01T12:33:48+02:00
title: "IFTTT: Maker Webhooks"
description: "Które połączenia wyzwalacza i formatu żądania w IFTTT Maker Webhooks działają, a które zwracają puste składniki."
topic: services
tags: [IFTTT, Maker, Webhooks, JSON, payload, value1, value2, value3, JsonPayload]
---

Jak skonfigurować usługę [IFTTT Maker Webhooks](https://ifttt.com/maker_webhooks)?

## Działająca konfiguracja:

### Składniki

+ Wysyłanie: "Event with 3 JSON values" (ładunek JSON zawierający value1, value2, value3)
+ Wyzwalacz: "Receive a web request" (składniki Value1, Value2, Value3)

```http
POST /trigger/web_request/with/key/MyUniqApiKey HTTP/2
Host: maker.ifttt.com
content-type: application/json
content-length: 68
```
```json
{
	"example": ["lorem","ipsum"],
	"value1":"foo",
	"value2":"bar"
}
```

Składniki:
```txt
Value1: foo
Value2: bar
Value3: none
```

### JSON Payload

+ Wysyłanie: "Event with an arbitrary JSON payload" (dowolny ładunek JSON)
+ Wyzwalacz: "Receive a web request with a JSON payload" (składnik JsonPayload)

:::caution[Uwaga]
Zwróć uwagę na część **`/json/`** w adresie webhooka.<br/>
Określa ona, czy żądanie zawiera dowolny JSON, czy JSON z wymaganymi kluczami.
:::

```http
POST /trigger/web_request_json/json/with/key/MyUniqApiKey HTTP/2
Host: maker.ifttt.com
content-type: application/json
content-length: 68
```
```json
{
	"example": ["lorem","ipsum"],
	"value1":"foo",
	"value2":"bar"
}
```

Składniki:
```txt
JsonPayload: {"example": ["lorem","ipsum"], "value1": "foo", "value2": "bar"}
```

## Niedziałające konfiguracje:

### JSON Payload &rarr; składniki

+ Wysyłanie: "Event with an arbitrary JSON payload" (dowolny ładunek JSON)
+ Wyzwalacz: "Receive a web request" (składniki Value1, Value2, Value3)

```http
POST /trigger/web_request/json/with/key/MyUniqApiKey HTTP/2
Host: maker.ifttt.com
content-type: application/json
content-length: 68
```
```json
{
	"example": ["lorem","ipsum"],
	"value1":"foo",
	"value2":"bar"
}
```

Składniki:
```txt
Value1: none
Value2: none
Value3: none
```

### Składniki &rarr; JSON Payload

+ Wysyłanie: "Event with 3 JSON values" (ładunek JSON zawierający value1, value2, value3)
+ Wyzwalacz: "Receive a web request with a JSON payload" (składnik JsonPayload)

```http
POST /trigger/web_request_json/with/key/MyUniqApiKey HTTP/2
Host: maker.ifttt.com
content-type: application/json
content-length: 68
```
```json
{
	"example": ["lorem","ipsum"],
	"value1":"foo",
	"value2":"bar"
}
```

Składniki:
```txt
JsonPayload: none
```

-----
