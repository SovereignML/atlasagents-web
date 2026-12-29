# Next.js to Astro migration

**Why:** the site is fully static, yet every page shipped 340-390 KB of gzipped
JavaScript. Goal: a faster, simpler marketing site that looks and behaves the same.

**Goals:** same design, copy, URLs, meta tags, sitemap, robots, redirects, security
headers and analytics. **Non-goals:** redesign, copy edits, SEO changes.
**Anti-goal:** any visible regression.

## Approaches considered
1. **Static Astro + React islands (chosen).** Markup components render to HTML at
   build; only stateful parts hydrate.
2. Rewrite everything without React: lighter, but rebuilds every interactive part.
3. Move whole React pages in as one island each: quick, but keeps the JavaScript.

## Design
- `src/pages/*.astro` are thin routes; page bodies are TSX in `src/components/pages/`,
  rendered at build with no client JavaScript.
- Islands: homepage console demo, agent wheel, pricing toggle, closing CTA;
  `/pricing` plan picker; `/team` showcase. Nothing else hydrates.
- Entrance animations, accordions, catalog filters, the mobile menu and smooth
  scroll use CSS plus small scripts in `src/scripts/`.
- With JavaScript off, all content is visible.
- `NEXT_PUBLIC_*` variable names are kept so deployment settings do not change.
- Caddy serves the build on port 3000 and owns redirects, headers and the
  PostHog `/ingest` proxy. Vercel is no longer supported.

## Tasks
1. Scaffold Astro, port layouts, pages and static components.
2. Replace framer-motion entrances with CSS; port accordion, filter, menu.
3. Wire islands and analytics.
4. Caddyfile, Dockerfile, CI, README.
5. Verify against the running Next.js build: text, meta tags, sitemap, redirects,
   headers, screenshots (desktop and phone), interactions, JavaScript weight.
