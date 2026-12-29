import { MotionConfig } from "framer-motion"
import { PricingElevation } from "@/components/marketing/sections/pricing-elevation"

export default function PricingElevationIsland() {
  return (
    <MotionConfig reducedMotion="user">
      <PricingElevation />
    </MotionConfig>
  )
}
