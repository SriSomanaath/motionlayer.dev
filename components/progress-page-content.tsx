"use client"

import Link from "next/link"
import { LineChart, Squircle, SquircleDashed, Trash2 } from "lucide-react"
import { lessons } from "@/content/lessons"
import { cn } from "@/lib/utils"
import { useProgress } from "./progress-store"

function computeStreak(slugs: ReadonlySet<string>): number {
  // Streak = consecutive completed lessons from #1 forward.
  let streak = 0
  for (const lesson of lessons) {
    if (slugs.has(lesson.slug)) streak += 1
    else break
  }
  return streak
}

export function ProgressPageContent() {
  const { completed, isComplete, toggle, reset, ready } = useProgress()

  const count = ready ? completed.size : 0
  const streak = ready ? computeStreak(completed) : 0

  return (
    <>
      <div className="mb-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border/80">
        <Stat label="Completed" value={String(count)} />
        <Stat label="Released" value={String(lessons.length)} />
        <Stat label="Streak" value={String(streak)} />
      </div>

      <ul className="overflow-hidden rounded-xl border border-border bg-card">
        {lessons.map((lesson, i) => {
          const done = ready && isComplete(lesson.slug)
          const Marker = done ? Squircle : SquircleDashed
          return (
            <li
              key={lesson.slug}
              className={cn("flex items-center gap-3 px-4 py-3 sm:px-5", i > 0 && "border-t border-border")}
            >
              <button
                type="button"
                onClick={() => toggle(lesson.slug)}
                aria-pressed={done}
                aria-label={done ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}
                disabled={!ready}
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-muted disabled:opacity-60",
                  done ? "text-foreground" : "text-foreground/40 hover:text-foreground/70"
                )}
              >
                <Marker
                  className="h-4 w-4"
                  strokeWidth={2}
                  fill={done ? "currentColor" : "none"}
                />
              </button>
              <Link
                href={`/lessons/${lesson.slug}`}
                className="flex flex-1 items-center gap-3 group"
              >
                <span className="w-7 shrink-0 font-mono text-[11.5px] font-semibold tabular-nums text-foreground/55">
                  {String(lesson.number).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 truncate text-[14.5px] font-semibold tracking-[-0.005em] transition-colors group-hover:text-foreground",
                    done ? "text-foreground/65 line-through decoration-foreground/30" : "text-foreground"
                  )}
                >
                  {lesson.title}
                </span>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-foreground/55">
                  {lesson.time.challenge}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-dashed border-border bg-card/50 p-5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted">
          <LineChart className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={2} />
        </div>
        <div className="flex-1 text-[13.5px] font-medium leading-[1.55] text-foreground/70">
          Progress is stored locally in this browser only. Synced progress + streaks across
          devices will land with sign-in. Until then, ship every challenge publicly on X with{" "}
          <span className="font-mono font-semibold text-foreground">#motionlayer</span>.
        </div>
        {count > 0 && (
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined" && window.confirm("Reset all lesson progress in this browser?")) {
                reset()
              }
            }}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 self-center rounded-md border border-border bg-background px-3 text-[12px] font-semibold text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
            Reset
          </button>
        )}
      </div>
    </>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5 bg-card p-4">
      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
        {label}
      </dt>
      <dd className="text-[22px] font-semibold tracking-[-0.015em] tabular-nums text-foreground">
        {value}
      </dd>
    </div>
  )
}
