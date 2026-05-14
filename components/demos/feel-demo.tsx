"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

export function FeelDemo() {
  const [variant, setVariant] = useState<"polished" | "rough">("polished")

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5">
      <div className="flex h-7 items-center rounded-full border border-border bg-background/70 p-0.5 text-[11.5px] font-semibold backdrop-blur-sm">
        {(["polished", "rough"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            className={cn(
              "h-6 rounded-full px-3 transition-colors",
              variant === v
                ? "bg-foreground text-background"
                : "text-foreground/60 hover:text-foreground"
            )}
          >
            {v}
          </button>
        ))}
      </div>

      <Card variant={variant} />

      <p className="text-center text-[12px] font-medium text-foreground/55">
        Same content. The difference is timing, spacing, weight.
      </p>
    </div>
  )
}

function Card({ variant }: { variant: "polished" | "rough" }) {
  const polished = variant === "polished"
  return (
    <div
      className={cn(
        "w-full max-w-[280px] rounded-xl border bg-background transition-all",
        polished
          ? "border-border p-5 [transition-duration:200ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-12px_oklch(0%_0_0/0.3)]"
          : "border-foreground/40 p-[13px] [transition-duration:700ms] [transition-timing-function:linear] hover:translate-y-0"
      )}
    >
      <div className={cn("flex items-center", polished ? "gap-3" : "gap-1.5")}>
        <div
          className={cn(
            "shrink-0 rounded-full bg-foreground/85",
            polished ? "h-8 w-8" : "h-7 w-9"
          )}
        />
        <div className={cn("flex flex-1 flex-col", polished ? "gap-1.5" : "gap-0.5")}>
          <div
            className={cn(
              "rounded-full bg-foreground/85",
              polished ? "h-2 w-3/5" : "h-3 w-4/5"
            )}
          />
          <div
            className={cn(
              "rounded-full bg-foreground/25",
              polished ? "h-1.5 w-2/5" : "h-1 w-1/3"
            )}
          />
        </div>
      </div>
      <div className={cn("flex flex-col", polished ? "mt-5 gap-2" : "mt-3 gap-1")}>
        <div
          className={cn(
            "rounded-full bg-foreground/15",
            polished ? "h-2 w-full" : "h-3 w-full"
          )}
        />
        <div
          className={cn(
            "rounded-full bg-foreground/15",
            polished ? "h-2 w-5/6" : "h-3 w-[88%]"
          )}
        />
        <div
          className={cn(
            "rounded-full bg-foreground/15",
            polished ? "h-2 w-3/4" : "h-3 w-[60%]"
          )}
        />
      </div>
      <button
        type="button"
        className={cn(
          "mt-5 text-[12px] font-semibold transition-colors",
          polished
            ? "rounded-md bg-foreground px-3 py-1.5 text-background hover:bg-foreground/85"
            : "rounded-sm bg-foreground px-2.5 py-1.5 text-background"
        )}
      >
        Continue
      </button>
    </div>
  )
}
