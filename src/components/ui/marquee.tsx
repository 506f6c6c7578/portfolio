import * as React from "react"
import { cn } from "cn"

function Marquee({
  className,
  children,
  reverse = false,
  ...props
}: React.ComponentProps<"div"> & { reverse?: boolean }) {
  return (
    <div
      data-slot="marquee"
      className={cn(
        "group flex gap-(--gap) overflow-hidden [--duration:60s] [--gap:1rem]",
        className
      )}
      {...props}
    >
      {[false, true].map((isDuplicate) => (
        <div
          key={String(isDuplicate)}
          aria-hidden={isDuplicate || undefined}
          data-ambient=""
          className={cn(
            "flex shrink-0 animate-marquee gap-(--gap) group-hover:[animation-play-state:paused] motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap",
            reverse && "[animation-direction:reverse]",
            isDuplicate && "motion-reduce:hidden"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}

export { Marquee }
