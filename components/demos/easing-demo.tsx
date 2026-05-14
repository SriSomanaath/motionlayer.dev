"use client"

import { useState } from "react"

const curves = [
  { name: "linear", cubic: "linear" },
  { name: "ease-in", cubic: "cubic-bezier(0.7, 0, 0.84, 0)" },
  { name: "ease-out", cubic: "cubic-bezier(0.16, 1, 0.3, 1)" },
  { name: "ease-in-out", cubic: "cubic-bezier(0.83, 0, 0.17, 1)" },
  { name: "overshoot", cubic: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
] as const

export function EasingDemo() {
  const [playKey, setPlayKey] = useState(0)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    setPlayKey((k) => k + 1)
    setPlaying(true)
    window.setTimeout(() => setPlaying(false), 1300)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <ul className="space-y-3">
        {curves.map((curve) => (
          <li key={curve.name} className="flex items-center gap-3">
            <span className="w-[88px] shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-foreground/65">
              {curve.name}
            </span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-full border border-border bg-background/60">
              <span
                key={`${curve.name}-${playKey}`}
                className="absolute top-0 h-full aspect-square rounded-full bg-foreground"
                style={{
                  left: 0,
                  animation: playKey > 0 ? `easing-slide 1200ms ${curve.cubic} both` : undefined,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={play}
        disabled={playing}
        className="mx-auto inline-flex h-9 items-center rounded-full bg-foreground px-4 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {playing ? "Playing…" : "Play again"}
      </button>
    </div>
  )
}
