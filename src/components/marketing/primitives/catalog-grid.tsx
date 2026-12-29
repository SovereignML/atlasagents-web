import { cn } from "@/lib/utils"
import { Reveal } from "@/components/marketing/motion/reveal"

export type CatalogItem = {
  key: string
  name: string
  description: string
  /** Filter bucket this item belongs to. */
  group: string
  href?: string
  /** Rendered top-left — an icon element the caller builds. */
  media?: React.ReactNode
  /** Small mono labels along the bottom of the card. */
  meta?: readonly string[]
  /** Renders the card dimmed with the badge, e.g. "Coming soon". */
  badge?: string
  muted?: boolean
}

/**
 * Filterable card grid, used by /agents and /integrations.
 *
 * Every item is in the HTML, for search engines and for users with JS off, who
 * simply see everything unfiltered. `scripts/catalog-filter.ts` (imported by the
 * two pages) wires the chips: `data-filter` to `data-group`.
 */
export function CatalogGrid({
  items,
  groups,
  allLabel = "All",
  columns = 3,
}: {
  items: readonly CatalogItem[]
  /** Filter buttons, in display order. Omit to render without a filter bar. */
  groups?: readonly string[]
  allLabel?: string
  columns?: 2 | 3 | 4
}) {
  const count = (group: string) => items.filter((i) => i.group === group).length

  return (
    <div data-catalog>
      {groups && groups.length > 0 && (
        <Reveal className="mb-8 flex flex-wrap gap-2">
          <FilterChip active filter="" label={allLabel} count={items.length} />
          {groups.map((group) => (
            <FilterChip key={group} filter={group} label={group} count={count(group)} />
          ))}
        </Reveal>
      )}

      <div
        className={cn(
          "grid gap-3 sm:grid-cols-2",
          columns === 3 && "lg:grid-cols-3",
          columns === 4 && "lg:grid-cols-4",
        )}
      >
        {items.map((item) => (
          <CatalogCard key={item.key} item={item} />
        ))}
      </div>
    </div>
  )
}

function FilterChip({
  active = false,
  filter,
  label,
  count,
}: {
  active?: boolean
  /** Group this chip shows; empty shows everything. */
  filter: string
  label: string
  count: number
}) {
  return (
    <button
      type="button"
      data-filter={filter}
      aria-pressed={active}
      className="inline-flex items-center gap-2 rounded-full border border-hero/[0.10] px-4 py-1.5 text-[13px] font-medium text-hero/60 transition-colors hover:border-hero/25 hover:text-hero-white aria-pressed:border-signal/40 aria-pressed:bg-signal/10 aria-pressed:text-hero-white"
    >
      {label}
      <span className="font-mono text-[11px] tabular-nums text-hero/35">{count}</span>
    </button>
  )
}

function CatalogCard({ item }: { item: CatalogItem }) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        {item.media}
        {item.badge && (
          <span className="shrink-0 rounded-full border border-hero/[0.12] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-hero/45">
            {item.badge}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[15px] font-medium text-hero-white">{item.name}</h3>
      <p className="mt-2 text-[14px] leading-[1.55] text-hero/65">{item.description}</p>
      {item.meta && item.meta.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-hero/40">
          {item.meta.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
      {item.href && (
        <span
          aria-hidden
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-signal opacity-0 transition-opacity group-hover:opacity-100"
        >
          Learn more →
        </span>
      )}
    </>
  )

  const className = cn(
    "group flex h-full flex-col rounded-2xl border border-hero/[0.10] bg-hero/[0.02] p-5 transition-colors",
    item.href && "hover:border-hero/25 hover:bg-hero/[0.04]",
    item.muted && "opacity-55",
  )

  if (item.href) {
    // The Reveal wrapper is the grid item, so it carries the height the card
    // stretches into; the Link fills it.
    return (
      <Reveal data-group={item.group} className="h-full">
        <a href={item.href} className={className}>
          {inner}
        </a>
      </Reveal>
    )
  }

  return <Reveal data-group={item.group} className={className}>{inner}</Reveal>
}
