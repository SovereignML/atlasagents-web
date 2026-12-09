"use client"

import Script from "next/script"
import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef } from "react"

// Meta Pixel for the Facebook/Instagram ad campaigns. Rendered once, from the
// root layout, so every page carries exactly one pixel.
//
// What it sends:
//   PageView — on first load (the stock snippet) and on every App Router client
//              navigation, which the stock snippet alone would miss.
//   Lead     — when a visitor clicks any link to /register (every "Deploy an
//              agent free" / "Connect a server" CTA). The account itself is
//              created on app.atlasagents.dev, which reports the completed
//              signup (CompleteRegistration) server-side via the Conversions
//              API — see atlasagents-app src/lib/ads.
//
// Production only, so local dev and preview builds don't pollute the pixel.
export const META_PIXEL_ID = "1165558642835616"

type Fbq = (...args: unknown[]) => void
declare global {
  interface Window {
    fbq?: Fbq
  }
}

function track(event: string) {
  window.fbq?.("track", event)
}

function RouteTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const first = useRef(true)

  // The snippet already fired PageView for the landing page; only count later
  // client-side navigations here.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    track("PageView")
  }, [pathname, searchParams])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link) return
      try {
        const url = new URL(link.href, window.location.href)
        if (/^\/(register|signup)(\/|$)/.test(url.pathname)) track("Lead")
      } catch {
        // Unparseable href — ignore.
      }
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return null
}

export function MetaPixel() {
  if (process.env.NODE_ENV !== "production") return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
      {/* useSearchParams requires a Suspense boundary in the App Router. */}
      <Suspense fallback={null}>
        <RouteTracker />
      </Suspense>
    </>
  )
}
