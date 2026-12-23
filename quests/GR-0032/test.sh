#!/usr/bin/env bash
set -euo pipefail
node --test test.ts
if grep -nE "\bany\b" parse.ts; then echo "Do not use the type any"; exit 1; fi
