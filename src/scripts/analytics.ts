declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

// Meta "Lead": any click on a link to /register. `fbq` only exists in production.
document.addEventListener(
  "click",
  (e) => {
    const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]")
    if (!link) return
    try {
      if (/^\/(register|signup)(\/|$)/.test(new URL(link.href, location.href).pathname)) {
        window.fbq?.("track", "Lead")
      }
    } catch {
      // Unparseable href: ignore.
    }
  },
  { capture: true },
)

// Ad click IDs (fbclid/gclid) from the landing URL, handed to /api/ads/click.
// Nothing goes to Meta/Google from here; that happens server-side at conversion.
const CLICK_GUARD_KEY = "sov_ad_click_sent"

function captureAdClick() {
  try {
    const params = new URLSearchParams(location.search)
    const fbclid = params.get("fbclid")?.trim()
    const gclid = params.get("gclid")?.trim()
    if (!fbclid && !gclid) return

    // Once per click ID per tab.
    const signature = `${fbclid ?? ""}|${gclid ?? ""}`
    if (sessionStorage.getItem(CLICK_GUARD_KEY) === signature) return
    sessionStorage.setItem(CLICK_GUARD_KEY, signature)

    void fetch("/api/ads/click", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ fbclid, gclid }),
      keepalive: true,
    }).catch(() => {})
  } catch {
    // sessionStorage/URL unavailable: capture is best-effort.
  }
}
captureAdClick()

// PostHog. Never downloaded when no key is configured. Traffic can go through
// the /ingest reverse proxy (see Caddyfile) so ad-blockers don't drop events.
const KEY = import.meta.env.NEXT_PUBLIC_POSTHOG_KEY
const HOST = import.meta.env.NEXT_PUBLIC_POSTHOG_HOST || "/ingest"

async function startPostHog(key: string) {
  const { default: posthog } = await import("posthog-js")
  posthog.init(key, {
    api_host: HOST,
    ui_host: "https://us.posthog.com", // keeps "view in PostHog" toolbar links working
    capture_pageview: false, // captured below, with the same shape as before
    capture_pageleave: true,
    autocapture: true,
    person_profiles: "identified_only",
    // Replay must also be enabled in the PostHog project settings to record.
    session_recording: { maskAllInputs: true },
  })
  // Every visitor here is anonymous; drop an identity left over from the app.
  if (posthog._isIdentified()) posthog.reset()
  posthog.capture("$pageview", {
    $current_url: location.origin + location.pathname + location.search,
  })
}
if (KEY) void startPostHog(KEY)
