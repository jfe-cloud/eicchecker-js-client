#!/bin/bash

curl -X POST https://api.eicchecker.ch/v1/validate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{"code": "12X-0000000002-J"}'

