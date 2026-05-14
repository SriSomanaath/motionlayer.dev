"use client"

import { Heart } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function LikeDemo() {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(142)

  const toggle = () => {
    setLiked((l) => !l)
    setCount((c) => (liked ? c - 1 : c + 1))
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        onClick={toggle}
        aria-pressed={liked}
        aria-label={liked ? "Unlike" : "Like"}
        className="flex items-center gap-2.5 rounded-full border border-border bg-background px-5 py-2.5 shadow-[0_1px_0_oklch(0%_0_0/0.04)]"
      >
        <motion.span
          animate={liked ? { scale: [1, 1.45, 1] } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 14 }}
          className="inline-flex"
        >
          <Heart
            className={cn(
              "h-[18px] w-[18px] transition-colors duration-150",
              liked ? "text-[oklch(64%_0.21_25)]" : "text-foreground/75"
            )}
            fill={liked ? "currentColor" : "none"}
            strokeWidth={2.25}
          />
        </motion.span>
        <span className="font-mono text-[14px] font-semibold tabular-nums text-foreground">
          {count.toLocaleString()}
        </span>
      </motion.button>

      <ul className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold">
        {(["trigger", "rule", "feedback", "loop"] as const).map((layer) => (
          <li
            key={layer}
            className="inline-flex h-6 items-center rounded-full border border-border bg-background/60 px-2.5 uppercase tracking-[0.06em] text-foreground/55"
          >
            {layer}
          </li>
        ))}
      </ul>
    </div>
  )
}
