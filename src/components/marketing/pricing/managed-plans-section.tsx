import { useState } from "react"
import { BillingIntervalToggle, type BillingInterval } from "./billing-interval-toggle"
import { ManagedPlansGrid } from "./managed-plans-grid"

/**
 * The managed plan grid plus its billing toggle. Needs a `client:*`
 * directive: the interval is local state.
 */
export function ManagedPlansSection() {
  const [interval, setInterval] = useState<BillingInterval>("month")

  return (
    <>
      <div className="mb-8 flex justify-start">
        <BillingIntervalToggle value={interval} onChange={setInterval} />
      </div>
      <ManagedPlansGrid interval={interval} />
    </>
  )
}
