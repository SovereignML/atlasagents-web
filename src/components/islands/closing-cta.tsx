import { MotionConfig } from "framer-motion"
import { ConvergenceCTA } from "@/components/marketing/sections/convergence-cta"

export default function ConvergenceCTAIsland() {
  return (
    <MotionConfig reducedMotion="user">
      <ConvergenceCTA />
    </MotionConfig>
  )
}
