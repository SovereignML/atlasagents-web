/** Per-page head data. Everything else in <head> is site-wide (layouts/Base.astro). */
export type PageMeta = {
  /** Rendered as "<title> | Atlas Agents". Omit for the bare site name. */
  title?: string
  description?: string
  /** Site-relative path, e.g. "/pricing". */
  canonical?: string
}
