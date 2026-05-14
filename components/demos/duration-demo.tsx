"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

function bandFor(ms: number) {
  if (ms < 100) return { label: "imperceptible", tone: "text-foreground/55" }
  if (ms < 300) return { label: "just right", tone: "text-[oklch(72%_0.18_145)]" }
  if (ms < 500) return { label: "noticeable", tone: "text-[oklch(78%_0.17_70)]" }
  return { label: "feels broken", tone: "text-[oklch(70%_0.2_25)]" }
}

export function DurationDemo() {
  const [duration, setDuration] = useState(250)
  const [moved, setMoved] = useState(false)
  const band = bandFor(duration)

  return (
    <div className="flex w-full max-w-md flex-col items-stretch gap-7">
      <div className="relative mx-auto h-12 w-full max-w-[280px] rounded-xl border border-border bg-background/60 p-1.5">
        <div
          className="absolute top-1.5 h-9 w-9 rounded-lg bg-foreground"
          style={{
            left: moved ? "calc(100% - 42px)" : "6px",
            transition: `left ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => setMoved((m) => !m)}
        className="mx-auto inline-flex h-9 items-center rounded-full bg-foreground px-4 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
      >
        Animate
      </button>

      <div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            Duration
          </span>
          <span className="font-mono text-[14px] font-semibold tabular-nums text-foreground">
            {duration}ms
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={1000}
          step={10}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          aria-label="Duration in milliseconds"
          className="mt-2 w-full accent-foreground"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] font-semibold tabular-nums text-foreground/35">
          <span>50</span>
          <span>250</span>
          <span>500</span>
          <span>1000</span>
        </div>
      </div>

      <div className={cn("text-center text-[13px] font-semibold uppercase tracking-[0.1em]", band.tone)}>
        {band.label}
      </div>
    </div>
  )
}
