import { useState } from "react"
import { PRICING_POSITIONING } from "@/configs/plans"
import { MotionConfig } from "framer-motion"
import { Reveal } from "@/components/marketing/motion/reveal"
import { BillingIntervalToggle, type BillingInterval } from "./billing-interval-toggle"
import { ModeToggle, type PricingMode } from "./mode-toggle"
import { ManagedPlansGrid } from "./managed-plans-grid"
import { ByosPanel } from "./byos-panel"

/** Headline, toggles and plan grid: the interactive half of /pricing. */
export function PricingPicker() {
  const [interval, setInterval] = useState<BillingInterval>("month")
  const [mode, setMode] = useState<PricingMode>("managed")

  return (
    <MotionConfig reducedMotion="user">
      <section className="max-w-[1400px] mx-auto px-8 pb-10">
        <Reveal className="max-w-[880px]">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-muted bg-background-faint text-xs font-medium uppercase tracking-wider text-text-secondary mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Pricing
          </span>
          <h1 className="text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.1] text-text-loud">
            {PRICING_POSITIONING.headline}
          </h1>
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            {PRICING_POSITIONING.subheadline}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ModeToggle value={mode} onChange={setMode} />
          <BillingIntervalToggle value={interval} onChange={setInterval} />
        </Reveal>
      </section>

      <section className="max-w-[1400px] mx-auto px-8 pb-16">
        {mode === "managed" ? (
          <ManagedPlansGrid interval={interval} />
        ) : (
          <ByosPanel interval={interval} />
        )}
      </section>
    </MotionConfig>
  )
}
