# atlasagents-web

The **Atlas Agents product / marketing site** — served at **atlasagents.dev**.

Frontend only: **no database, no auth backend, no secrets.** Every route is a static
HTML file built with Astro and served by Caddy.

This repo supersedes `sovereignml-web`, which served the same domain as a brand-first
landing page. The rebuild is **product-first**: what the product is, how you choose
between the ways to run it, what each agent role does, which runtime to pick, and what
it costs at spec level — modelled on the choice-architecture and depth of comparable
infrastructure sites.

`sovereignml-web` is left intact and untouched until you flip the deploy target.

## Develop

```bash
cp .env.example .env
npm install
npm run dev          # http://localhost:3002
npm run build        # static site in dist/
npm run lint
npm run typecheck
```

Dev runs on **3002** because the platform app uses 3000. The redirects, security headers
and PostHog proxy live in the `Caddyfile`, so `npm run dev` does not have them; run the
container to test those.

## Deploy

```bash
docker build -t atlasagents-web .
docker run --rm -p 3002:3000 atlasagents-web
scripts/check-server.sh http://localhost:3002     # redirects, headers, routing
```

The image is the static build served by Caddy on port 3000. `NEXT_PUBLIC_*` values are
inlined at **build** time, so pass them as `--build-arg` if they differ from the defaults
in the Dockerfile. (The names predate the move to Astro and are kept so existing
deployment settings keep working.)

## How it links to the app

There are no sessions here. Auth/app links (`/login`, `/register`, `/dashboard`,
`/forgot-password`, `/admin`, `/tenant-admin`) are **redirected** to
`NEXT_PUBLIC_APP_URL` (default `https://app.atlasagents.dev`) by the `Caddyfile`, and so
are the pre-rename hosts (`sovereignml.com`, `app.sovereignml.com`). The host list is
mirrored from `BRANDING.legacyHosts`.

## How pages render

Built with [Astro](https://astro.build). Routes in `src/pages/` are thin; page bodies and
sections are `.tsx` components rendered to HTML at build time, with **no client React**.
Hooks and event handlers in them do nothing unless the component is mounted with a
`client:*` directive in an `.astro` file. Only these are:

- `/`: console demo, agent wheel, pricing toggle, closing CTA
- `/pricing`: plan picker
- `/team`: team showcase

Everything else that moves is CSS plus a small script in `src/scripts/`: entrances
(`<Reveal>`), accordions, catalog filters, smooth scroll. With JavaScript off, all content
is visible.

## Structure

```
src/
├── pages/                    routes, sitemap.xml, robots.txt
├── layouts/                  Base (head, analytics), Marketing (navbar, footer)
├── components/
│   ├── pages/                page bodies
│   ├── islands/              homepage sections that hydrate
│   ├── layout/               navbar, footer
│   ├── marketing/
│   │   ├── primitives/       the density kit: spec tables, matrices, catalogs
│   │   ├── sections/         homepage sections
│   │   ├── pricing/          plan grids, toggles, BYOS panel
│   │   └── motion/           Reveal / RevealGroup / RevealItem
│   └── ui/                   shared UI primitives
├── configs/                  ← all page content lives here
├── scripts/                  small browser scripts
└── lib/                      helpers
```

**Content lives in `src/configs/`, not in JSX.** Pages are presentational; every fact
(plans, server sizes, runtimes, agent roles, integrations) has exactly one home. Product
facts are mirrored from `sovereignml-app/docs/` — when the platform changes, update the
config, not the page.

`src/configs/agent-categories.ts` is intentionally kept in sync with the copy in
`sovereignml-app`. Marketing-only depth for each role lives beside it in
`agent-marketing.ts` so the shared file stays syncable.
