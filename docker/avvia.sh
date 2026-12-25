#!/bin/sh
# Avvio del container «sito»: dipendenze (solo se il lock è cambiato), build, verifica, anteprima.
set -e
if ! cmp -s package-lock.json node_modules/.package-lock.copia; then
  npm ci --no-audit --no-fund
  cp package-lock.json node_modules/.package-lock.copia
fi
npm run verifica
exec npx astro preview --host 0.0.0.0 --port 4321
