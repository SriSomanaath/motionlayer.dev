import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, Wrench } from "lucide-react"
import { lessons } from "@/content/lessons"
import { phases } from "@/content/types"

export const metadata: Metadata = {
  title: "Lessons",
  description: "All released lessons of the design engineer syllabus.",
}

export default function LessonsPage() {
  const phase1 = phases[0]
  return (
    <div className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex flex-col gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            Syllabus
          </span>
          <h1 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[44px]">
            All lessons
          </h1>
          <p className="max-w-xl text-[14.5px] font-medium leading-[1.55] text-foreground/70">
            6 of 60 lessons released. One lesson lands every week. Each lesson has a concept, an
            interactive demo, production-grade code, and a challenge you ship publicly.
          </p>
        </header>

        {phase1 && (
          <section className="mb-12">
            <div className="mb-5 flex items-baseline justify-between">
              <div>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                  Phase {phase1.number} · {phase1.range}
                </span>
                <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.015em]">{phase1.name}</h2>
              </div>
              <span className="font-mono text-[11px] font-semibold tabular-nums text-foreground/60">
                {lessons.length}/8
              </span>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {lessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/lessons/${lesson.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-border-strong hover:bg-muted/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-6 items-center rounded-full bg-muted px-2 font-mono text-[10.5px] font-semibold tabular-nums text-foreground/75">
                        Lesson {String(lesson.number).padStart(2, "0")}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-foreground"
                        strokeWidth={2.25}
                      />
                    </div>
                    <h3 className="mt-4 text-[16.5px] font-semibold leading-[1.25] tracking-[-0.015em] text-foreground">
                      {lesson.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13.5px] font-medium leading-[1.55] text-foreground/65">
                      {lesson.hook}
                    </p>
                    <div className="mt-5 flex items-center gap-4 text-[11.5px] font-medium text-foreground/60">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3" strokeWidth={2.25} />
                        {lesson.time.read} read · {lesson.time.challenge} build
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-foreground/60">
                      <Wrench className="h-3 w-3" strokeWidth={2.25} />
                      <span className="truncate">{lesson.tools}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <div className="mb-5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
              Coming soon
            </span>
            <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.015em]">Phases 2 – 6</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {phases.slice(1).map((p) => (
              <li
                key={p.number}
                className="flex flex-col rounded-xl border border-dashed border-border bg-card/40 p-5 opacity-70"
              >
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                  Phase {p.number} · {p.range}
                </span>
                <h3 className="mt-2 text-[15.5px] font-semibold tracking-[-0.01em] text-foreground">
                  {p.name}
                </h3>
                <p className="mt-2 text-[13px] font-medium leading-[1.55] text-foreground/65">
                  {p.tagline}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
