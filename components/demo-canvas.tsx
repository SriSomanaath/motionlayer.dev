import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type AspectRatio = "video" | "square" | "wide" | "tall" | "auto"

const aspectClass: Record<AspectRatio, string> = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[2.4/1]",
  tall: "aspect-[3/4]",
  auto: "min-h-[320px]",
}

type Props = {
  children: ReactNode
  caption?: ReactNode
  aspectRatio?: AspectRatio
  className?: string
  contentClassName?: string
}

export function DemoCanvas({
  children,
  caption,
  aspectRatio = "video",
  className,
  contentClassName,
}: Props) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-2xl border border-border-strong bg-card",
          aspectClass[aspectRatio],
          className
        )}
      >
        {/* Dashed grid background — quarters */}
        <div
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden
        >
          <span className="absolute left-1/4 top-0 h-full w-px border-l border-dashed border-border-strong/70" />
          <span className="absolute left-1/2 top-0 h-full w-px border-l border-dashed border-border-strong/70" />
          <span className="absolute left-3/4 top-0 h-full w-px border-l border-dashed border-border-strong/70" />
          <span className="absolute top-1/4 left-0 h-px w-full border-t border-dashed border-border-strong/70" />
          <span className="absolute top-1/2 left-0 h-px w-full border-t border-dashed border-border-strong/70" />
          <span className="absolute top-3/4 left-0 h-px w-full border-t border-dashed border-border-strong/70" />
        </div>

        {/* Subtle radial wash to anchor center */}
        <div
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--foreground) 4%, transparent) 0%, transparent 60%)",
          }}
        />

        <div className={cn("relative z-10 flex h-full items-center justify-center p-6", contentClassName)}>
          {children}
        </div>
      </div>
      {caption && (
        <figcaption className="text-center text-[12.5px] font-medium text-foreground/55">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
