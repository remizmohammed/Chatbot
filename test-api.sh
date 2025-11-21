#!/usr/bin/env bash
MSG=${1:-"Hello from test script"}

curl -sS -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"${MSG}\"}"
