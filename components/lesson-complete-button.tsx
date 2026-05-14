"use client"

import { Squircle, SquircleDashed } from "lucide-react"
import { cn } from "@/lib/utils"
import { useProgress } from "./progress-store"

export function LessonCompleteButton({ slug }: { slug: string }) {
  const { isComplete, toggle, ready } = useProgress()
  const done = ready && isComplete(slug)

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={done}
      disabled={!ready}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-[13px] font-semibold transition-colors disabled:opacity-60",
        done
          ? "border-foreground bg-foreground text-background hover:bg-foreground/90"
          : "border-border bg-card text-foreground hover:bg-muted"
      )}
    >
      {done ? (
        <Squircle className="h-4 w-4" strokeWidth={2} fill="currentColor" />
      ) : (
        <SquircleDashed className="h-4 w-4" strokeWidth={2} />
      )}
      {done ? "Lesson complete" : "Mark complete"}
    </button>
  )
}
