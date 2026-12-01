#!/bin/sh
set -eu

api_origin=${SPIDER_API_ORIGIN:-}
if [ -n "$api_origin" ] && ! printf '%s\n' "$api_origin" | grep -Eq '^https://[a-zA-Z0-9.-]+(:[0-9]+)?/?$'; then
    echo 'SPIDER_API_ORIGIN debe ser una URL HTTPS sin ruta.' >&2
    exit 1
fi

printf 'window.SPIDER_API_ORIGIN = "%s";\n' "$api_origin" > /usr/share/nginx/html/runtime-config.js
