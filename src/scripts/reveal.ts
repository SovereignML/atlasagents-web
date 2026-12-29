// Scroll-into-view entrances for <Reveal>, <RevealGroup> and <RevealItem>.
// The animation itself is CSS (`reveal-in` in globals.css); this only decides when.

const STAGGER_S = 0.08

function show(el: HTMLElement) {
  if (el.hasAttribute("data-reveal-group")) {
    el.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((item, i) => {
      item.style.setProperty("--reveal-delay", `${(i * STAGGER_S).toFixed(2)}s`)
      item.setAttribute("data-shown", "")
    })
  }
  el.setAttribute("data-shown", "")
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target as HTMLElement
      const amount = Number(el.dataset.reveal || el.dataset.revealGroup) || 0.15
      // The height check covers blocks so tall (legal text on a phone) that the
      // required share of them can never fit on screen at once.
      if (
        entry.intersectionRatio < amount &&
        entry.intersectionRect.height < window.innerHeight * 0.25
      ) continue
      observer.unobserve(el)
      show(el)
    }
  },
  { threshold: [0, 0.01, 0.02, 0.05, 0.1, 0.15, 0.3, 0.5] },
)

document
  .querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-group]")
  .forEach((el) => observer.observe(el))
