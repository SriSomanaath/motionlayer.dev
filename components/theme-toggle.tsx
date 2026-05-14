"use client"

import { Sun, Moon, Monitor } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const options = [
  { value: "light", icon: Sun, label: "Light theme" },
  { value: "dark", icon: Moon, label: "Dark theme" },
  { value: "system", icon: Monitor, label: "System theme" },
] as const

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div aria-hidden className="h-8 w-[90px] rounded-full border bg-muted/40" />
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="relative inline-flex h-8 items-center rounded-full border bg-muted/40 p-0.5"
    >
      {options.map(({ value, icon: Icon, label }) => {
        const active = theme === value
        return (
          <button
            key={value}
            role="radio"
            aria-checked={active}
            aria-label={label}
            onClick={() => setTheme(value)}
            className={cn(
              "relative flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-150",
              active
                ? "bg-card text-foreground shadow-[0_1px_0_oklch(0%_0_0/0.04),0_0_0_1px_var(--border)]"
                : "text-muted-foreground hover:text-foreground"
            )}
            type="button"
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        )
      })}
    </div>
  )
}
