#!/bin/sh
set -eu

command -v fuser >/dev/null || { echo "Install psmisc to free port 8080." >&2; exit 1; }

if fuser -s 8080/tcp; then
  echo "Stopping processes on TCP port 8080..."
  fuser -k 8080/tcp || true
  tries=0
  while fuser -s 8080/tcp; do
    tries=$((tries + 1))
    if [ "$tries" -ge 50 ]; then
      echo "Could not free TCP port 8080. Check process ownership." >&2
      exit 1
    fi
    sleep 0.1
  done
fi
