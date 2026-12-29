import type { ComponentPropsWithoutRef, CSSProperties, ElementType } from "react"

interface RevealProps extends ComponentPropsWithoutRef<"div"> {
  /** Render as a different element. */
  as?: ElementType
}

interface RevealOptions {
  /** Extra delay (s) before this element reveals. */
  delay?: number
  /** Vertical travel (px). */
  y?: number
  /** Duration (s). */
  duration?: number
  /** Starting blur (px). */
  blur?: number
  /** Starting scale. */
  scale?: number
  /** Share of the element that must be on screen first. */
  amount?: number
}

/**
 * Standard "fade up + de-blur on scroll into view" entrance.
 *
 * Renders plain markup: `scripts/reveal.ts` marks the element `data-shown` and
 * the `reveal-in` keyframes in globals.css do the rest, so using this costs no
 * client React. Reduced motion is handled in the same CSS.
 */
export function Reveal({
  as: Tag = "div",
  delay,
  y,
  duration,
  blur,
  scale,
  amount,
  style,
  ...props
}: RevealProps & RevealOptions) {
  const vars = {
    ...(delay !== undefined && { "--reveal-delay": `${delay}s` }),
    ...(y !== undefined && { "--reveal-y": `${y}px` }),
    ...(duration !== undefined && { "--reveal-duration": `${duration}s` }),
    ...(blur !== undefined && { "--reveal-blur": `${blur}px` }),
    ...(scale !== undefined && { "--reveal-scale": scale }),
    ...style,
  } as CSSProperties
  return <Tag data-reveal={amount ?? ""} style={vars} {...props} />
}

/** Staggers the entrance of any <RevealItem> inside it. */
export function RevealGroup({ as: Tag = "div", ...props }: RevealProps) {
  return <Tag data-reveal-group="" {...props} />
}

/** Child of <RevealGroup>; reveals in sequence. */
export function RevealItem({ as: Tag = "div", ...props }: RevealProps) {
  return <Tag data-reveal-item="" {...props} />
}
