import { isLiveChatHidden, onLiveChatVisibilityChange, setLiveChatHidden } from "@/lib/live-chat"

// Chatwoot live chat. Which Chatwoot loads is resolved by the platform app, so
// the config endpoint is configurable and BLANK BY DEFAULT: with no value set
// nothing is fetched and nothing renders. Point NEXT_PUBLIC_SUPPORT_WIDGET_ENDPOINT
// at the app host (or a same-origin proxy) to enable chat.
const ENDPOINT = import.meta.env.NEXT_PUBLIC_SUPPORT_WIDGET_ENDPOINT?.trim() ?? ""

type WidgetConfig = { baseUrl: string; websiteToken: string }

// `window.$chatwoot` exists slightly before the bubble is mounted, and calling
// it in that gap throws. Everything is re-applied on `chatwoot:ready`.
function applyState(closeButton: HTMLElement) {
  const hidden = isLiveChatHidden()
  closeButton.hidden = hidden
  try {
    window.$chatwoot?.setColorScheme("dark")
    window.$chatwoot?.toggleBubbleVisibility(hidden ? "hide" : "show")
  } catch {
    /* widget not mounted yet */
  }
}

function createCloseButton() {
  const button = document.createElement("button")
  button.type = "button"
  button.ariaLabel = "Hide live chat"
  button.title = "Hide live chat"
  // One layer above Chatwoot's own launcher (2147483000).
  button.style.zIndex = "2147483001"
  button.className =
    "fixed bottom-[76px] right-[18px] flex size-5 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-md transition-colors hover:bg-muted hover:text-foreground"
  button.innerHTML =
    '<svg class="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  button.addEventListener("click", () => setLiveChatHidden(true))
  return button
}

async function load() {
  try {
    const res = await fetch(ENDPOINT, { credentials: "include" })
    const widget: WidgetConfig | null = res.ok ? ((await res.json())?.widget ?? null) : null
    if (!widget) return

    const closeButton = createCloseButton()
    document.body.append(closeButton)
    const apply = () => applyState(closeButton)
    apply()
    window.addEventListener("chatwoot:ready", apply)
    onLiveChatVisibilityChange(apply)

    const script = document.createElement("script")
    script.src = `${widget.baseUrl}/packs/js/sdk.js`
    script.async = true
    script.onload = () =>
      window.chatwootSDK?.run({ websiteToken: widget.websiteToken, baseUrl: widget.baseUrl })
    document.body.append(script)
  } catch {
    /* no widget: fine */
  }
}
if (ENDPOINT) void load()
