// Filter chips for <CatalogGrid>. Every card is in the HTML; this hides the rest.
document.querySelectorAll<HTMLElement>("[data-catalog]").forEach((root) => {
  const chips = root.querySelectorAll<HTMLButtonElement>("[data-filter]")
  const cards = root.querySelectorAll<HTMLElement>("[data-group]")
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const group = chip.dataset.filter
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)))
      cards.forEach((card) => {
        card.hidden = Boolean(group) && card.dataset.group !== group
      })
    }),
  )
})
