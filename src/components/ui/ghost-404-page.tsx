import type { CSSProperties } from "react"
import { Ghost } from "lucide-react"

import { Button } from "@/components/ui/button"

const enter = (delay: number, { y }: { y: number }) =>
  ({ "--reveal-y": `${y}px`, "--reveal-blur": "0px", "--reveal-delay": `${delay}s` }) as CSSProperties

/** `data-go-back` is wired up in pages/404.astro. */
export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <div className="enter text-center" style={enter(0, { y: 30 })}>
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-8 md:mb-12">
            <span
              className="enter text-[80px] md:text-[120px] font-bold text-foreground opacity-70 select-none"
              style={enter(0.1, { y: 15 })}
            >
              4
            </span>
            <div className="ghost-float transition-[scale] duration-500 hover:scale-110">
              <Ghost
                aria-hidden
                className="w-20 h-20 md:w-28 md:h-28 text-foreground/70 select-none"
                strokeWidth={1.5}
              />
            </div>
            <span
              className="enter text-[80px] md:text-[120px] font-bold text-foreground opacity-70 select-none"
              style={enter(0.3, { y: 15 })}
            >
              4
            </span>
          </div>

          <h1
            className="enter text-3xl md:text-5xl font-bold text-foreground mb-4 md:mb-6 opacity-90 select-none"
            style={enter(0.4, { y: 20 })}
          >
            Page not found
          </h1>

          <p
            className="enter text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 select-none"
            style={enter(0.5, { y: 20 })}
          >
            We couldn&apos;t find the page you&apos;re looking for. It may have moved or no longer exists.
          </p>

          <div
            className="enter flex flex-col sm:flex-row items-center justify-center gap-3"
            style={enter(0.6, { y: 20 })}
          >
            <Button
              size="pill"
              render={<a href="/" />}
            >
              Back home
            </Button>
            <Button
              variant="outline"
              size="pill"
              data-go-back
            >
              Go back
            </Button>
          </div>
        </div>
    </div>
  );
}
