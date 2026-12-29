import { BRANDING } from "@/configs/branding"
import { AGENTS } from "@/configs/agent-marketing"

// An explicit list, so a new page is a deliberate addition. Per-role pages come
// from the config the pages themselves use. Google ignores `priority`; Bing and
// others still read it. The first group is the keyword-target pages.
const GROUPS: { paths: string[]; changefreq: "weekly" | "monthly"; priority: number }[] = [
  { paths: [""], changefreq: "weekly", priority: 1 },
  {
    paths: ["/runtimes", "/managed", "/byos", "/pricing", "/comparison", "/use-cases"],
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    paths: ["/agents", "/integrations", "/white-label", "/api", "/security"],
    changefreq: "weekly",
    priority: 0.8,
  },
  { paths: AGENTS.map((agent) => `/agents/${agent.slug}`), changefreq: "monthly", priority: 0.8 },
  {
    paths: ["/docs", "/changelog", "/community", "/team", "/careers", "/terms", "/privacy", "/refund", "/sla"],
    changefreq: "monthly",
    priority: 0.5,
  },
]

export const GET = () => {
  const urls = GROUPS.flatMap(({ paths, changefreq, priority }) =>
    paths.map(
      (path) =>
        `<url>\n<loc>${BRANDING.siteUrl}${path}</loc>\n<changefreq>${changefreq}</changefreq>\n<priority>${priority}</priority>\n</url>\n`,
    ),
  )
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  )
}
