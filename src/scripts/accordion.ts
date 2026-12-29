// Buttons that open the panel in their enclosing [data-accordion]. The panel
// animates in CSS (.accordion-panel); its text is always in the HTML.
document.querySelectorAll<HTMLElement>("[data-accordion]").forEach((root) => {
  const button = root.querySelector("button")
  const panel = root.querySelector<HTMLElement>(".accordion-panel")
  if (!button || !panel) return
  const set = (open: boolean) => {
    root.toggleAttribute("data-open", open)
    button.setAttribute("aria-expanded", String(open))
    panel.inert = !open
  }
  set(false)
  button.addEventListener("click", () => set(!root.hasAttribute("data-open")))
})
