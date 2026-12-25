#!/bin/sh
# Lighthouse sul sito servito dal container «sito». Si usa il suo indirizzo IP perché
# l'anteprima di Astro accetta solo localhost, *.localhost e indirizzi IP come host.
set -e
B="http://$(getent hosts sito | cut -d' ' -f1):4321/giannini-infissi"
exec node scripts/misura.mjs docs/locale \
  "home=$B/" \
  "porte-blindate=$B/sicurezza/porte-blindate/" \
  "contatti=$B/contatti/"
