# EIC-X Code Checker — JavaScript API Client

A lightweight JavaScript client for validating **EIC-X Codes** (Energy Identification Codes) used by Swiss energy utilities.  

Backed by always up-to-date data from Swissgrid and a fast REST API.

👉 **Live Service:** https://eicchecker.ch  

👉 Validates any EIC-X Code (e.g. `12X-0000000002-J`)

---

## Features

- 🔍 Validate EIC-X Codes via simple API call  

- ⚡ Response under 50 ms  

- 🔄 Database updated daily (07:00 CET)  

- 🛡️ Secure & scalable REST API  

- 🇨🇭 Based on official Swissgrid datasets  

---

## Installation

```bash
npm install eicchecker-js-client
```

## Usage (Node.js)

```js
import { validateEIC } from "eicchecker-js-client";

const result = await validateEIC("12X-0000000002-J", "YOUR_API_KEY");

console.log(result);
// → { valid: true, name: "Acqua Gas Elettricità SA Chiasso", city: "Chiasso" }
```

## Simple REST Request (cURL)

```bash
curl -X POST https://api.eicchecker.ch/v1/validate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{"code": "12X-0000000002-J"}'
```

## Python Example

```python
import requests

resp = requests.post(
    "https://api.eicchecker.ch/v1/validate",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={"code": "12X-0000000002-J"},
)

print(resp.json())
```

## API

### POST /v1/validate

| Field | Type | Description |
|-------|------|-------------|
| code | string | EIC-X Code to validate |

### Response

```json
{
  "valid": true,
  "name": "Acqua Gas Elettricità SA Chiasso",
  "zip": "6830",
  "city": "Chiasso"
}
```

## Links

🌐 **API Website:** https://eicchecker.ch

📘 **Swissgrid (Official EIC Data):** https://www.swissgrid.ch/

## License

MIT License

