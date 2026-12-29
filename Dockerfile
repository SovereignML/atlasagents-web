# Atlas Agents marketing site: a static Astro build served by Caddy.
#
#   docker build -t atlasagents-web .
#   docker run --rm -p 3002:3000 atlasagents-web

# ─── build ───────────────────────────────────────────────────────────────────
FROM node:24-alpine AS builder
WORKDIR /app
# `npm ci` needs both files; .npmrc pins legacy-peer-deps=false so the lockfile
# is honored exactly.
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .

# Inlined at build time. Defaults match .env.example; override with --build-arg.
ARG NEXT_PUBLIC_SITE_URL="https://atlasagents.dev"
ARG NEXT_PUBLIC_APP_URL="https://app.atlasagents.dev"
ARG NEXT_PUBLIC_POSTHOG_KEY=""
ARG NEXT_PUBLIC_POSTHOG_HOST="https://us.i.posthog.com"
ARG NEXT_PUBLIC_SUPPORT_WIDGET_ENDPOINT=""
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    NEXT_PUBLIC_POSTHOG_KEY=$NEXT_PUBLIC_POSTHOG_KEY \
    NEXT_PUBLIC_POSTHOG_HOST=$NEXT_PUBLIC_POSTHOG_HOST \
    NEXT_PUBLIC_SUPPORT_WIDGET_ENDPOINT=$NEXT_PUBLIC_SUPPORT_WIDGET_ENDPOINT \
    ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

# ─── runner ──────────────────────────────────────────────────────────────────
FROM caddy:2-alpine AS runner
# The redirects in the Caddyfile use the same two origins as the pages.
ARG NEXT_PUBLIC_SITE_URL="https://atlasagents.dev"
ARG NEXT_PUBLIC_APP_URL="https://app.atlasagents.dev"
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    PORT=3000

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/dist /srv

USER nobody
EXPOSE 3000
