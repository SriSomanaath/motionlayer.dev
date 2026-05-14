"use client"

import { useState } from "react"

const stops = [
  { label: "50", l: 98, c: 0.01 },
  { label: "100", l: 94, c: 0.04 },
  { label: "200", l: 87, c: 0.08 },
  { label: "300", l: 78, c: 0.12 },
  { label: "400", l: 68, c: 0.16 },
  { label: "500", l: 58, c: 0.19 },
  { label: "600", l: 48, c: 0.18 },
  { label: "700", l: 36, c: 0.14 },
  { label: "800", l: 24, c: 0.1 },
  { label: "900", l: 16, c: 0.06 },
]

export function ColorSystemDemo() {
  const [hue, setHue] = useState(250)

  const hueGradient = `linear-gradient(to right, ${Array.from(
    { length: 13 },
    (_, i) => `oklch(72% 0.18 ${(i * 360) / 12})`
  ).join(", ")})`

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <div className="flex gap-1.5">
        {stops.map((stop) => (
          <div key={stop.label} className="flex flex-1 flex-col items-stretch gap-1.5">
            <div
              className="aspect-square w-full rounded-md ring-1 ring-inset ring-foreground/10"
              style={{ background: `oklch(${stop.l}% ${stop.c} ${hue})` }}
              title={`oklch(${stop.l}% ${stop.c} ${hue})`}
            />
            <span className="text-center font-mono text-[10px] font-semibold tabular-nums text-foreground/55">
              {stop.label}
            </span>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            Hue
          </span>
          <span className="font-mono text-[13px] font-semibold tabular-nums text-foreground">
            {hue}°
          </span>
        </div>
        <div className="relative mt-2 h-3 rounded-full" style={{ background: hueGradient }}>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
            aria-label="Hue in degrees"
            className="absolute inset-0 h-full w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform"
          />
        </div>
      </div>

      <code className="block rounded-lg border border-border bg-background/60 px-3 py-2 text-center font-mono text-[12px] font-semibold tabular-nums text-foreground/85">
        oklch(60% 0.18 {hue}) → oklch(95% 0.04 {hue})
      </code>
    </div>
  )
}
