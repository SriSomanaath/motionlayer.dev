"use client"

import { motion } from "motion/react"
import { useState } from "react"

export function SpringDemo() {
  const [open, setOpen] = useState(false)
  const [stiffness, setStiffness] = useState(400)
  const [damping, setDamping] = useState(30)
  const [mass, setMass] = useState(1)

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="relative mx-auto h-14 w-full max-w-[280px] rounded-xl border border-border bg-background/60 p-1.5">
        <motion.div
          className="h-11 w-11 rounded-lg bg-foreground"
          animate={{ x: open ? 222 : 0 }}
          transition={{ type: "spring", stiffness, damping, mass }}
        />
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="mx-auto inline-flex h-9 items-center rounded-full bg-foreground px-4 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
      >
        Toggle position
      </button>

      <div className="grid gap-4">
        <SliderRow
          label="Stiffness"
          value={stiffness}
          min={50}
          max={800}
          step={10}
          onChange={setStiffness}
          help="Spring strength"
        />
        <SliderRow
          label="Damping"
          value={damping}
          min={5}
          max={50}
          step={1}
          onChange={setDamping}
          help="Bounciness · low = bouncy"
        />
        <SliderRow
          label="Mass"
          value={mass}
          min={0.5}
          max={3}
          step={0.1}
          onChange={setMass}
          help="Weight"
        />
      </div>
    </div>
  )
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  help,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  help: string
}) {
  return (
    <div>
      <div className="flex items-end justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            {label}
          </span>
          <span className="text-[11px] font-medium text-foreground/45">{help}</span>
        </div>
        <span className="font-mono text-[13px] font-semibold tabular-nums text-foreground">
          {Number.isInteger(value) ? value : value.toFixed(1)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-2 w-full accent-foreground"
      />
    </div>
  )
}
