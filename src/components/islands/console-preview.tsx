import { MotionConfig } from "framer-motion"
import { ConsolePreview } from "@/components/marketing/sections/console-preview"

export default function ConsolePreviewIsland() {
  return (
    <MotionConfig reducedMotion="user">
      <ConsolePreview />
    </MotionConfig>
  )
}
