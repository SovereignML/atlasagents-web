import { BRANDING } from "@/configs/branding"

export const GET = () =>
  new Response(
    `User-Agent: *\nAllow: /\n\nHost: ${BRANDING.siteUrl}\nSitemap: ${BRANDING.siteUrl}/sitemap.xml\n`,
  )
