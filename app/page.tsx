import Link from "next/link"
import { ArrowRight, BookOpen, Sparkles, Eye, Hand, Brain } from "lucide-react"
import { lessons } from "@/content/lessons"
import { ButtonLink } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  const firstLesson = lessons[0]
  const total = 60
  const released = lessons.length

  const stages = [
    {
      icon: Eye,
      title: "Seeing",
      range: "Lessons 1–10",
      desc: "You notice good UI but can't explain why.",
    },
    {
      icon: Brain,
      title: "Understanding",
      range: "Lessons 11–30",
      desc: "You can explain it. You start to replicate it.",
    },
    {
      icon: Hand,
      title: "Feeling",
      range: "Lessons 31–50",
      desc: "You instinctively know when something is wrong.",
    },
  ]

  return (
    <div className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        {/* Hero */}
        <section className="flex flex-col items-start">
          <Badge variant="outline" className="mb-6">
            <Sparkles className="h-3 w-3" strokeWidth={2} />
            <span>The complete design engineer syllabus</span>
          </Badge>

          <h1 className="text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.028em] sm:text-[58px]">
            From zero to&nbsp;Rauno-level.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-[15.5px] font-medium leading-[1.6] text-foreground/70">
            60 lessons. 12 months. One lesson per week. Train your eye, your hand, and your taste.
            Build what Rauno, Emil, and Jakub ship — and get hired to do it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {firstLesson && (
              <ButtonLink
                href={`/lessons/${firstLesson.slug}`}
                variant="primary"
                size="md"
                className="group"
              >
                Start lesson 01
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                />
              </ButtonLink>
            )}
            <ButtonLink href="/lessons" variant="secondary" size="md">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={2} />
              Browse all lessons
            </ButtonLink>
          </div>

          {/* Stats */}
          <dl className="mt-12 grid w-full grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border/80">
            <Stat label="Total lessons" value={total.toString()} />
            <Stat label="Released" value={`${released} / ${total}`} />
            <Stat label="Cadence" value="1 / week" />
          </dl>
        </section>

        {/* Three stages */}
        <section className="mt-20">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
              How the syllabus works
            </h2>
          </div>
          <p className="max-w-2xl text-[15.5px] font-medium leading-[1.55] text-foreground">
            Taste is not innate. It is trained. The syllabus moves you through three stages — in
            this order, without skipping.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-3">
            {stages.map((s, i) => {
              const Icon = s.icon
              return (
                <li
                  key={s.title}
                  className="relative flex flex-col rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-foreground">
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15.5px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-foreground/55">{s.range}</p>
                  <p className="mt-2 text-[13.5px] font-medium leading-[1.5] text-foreground/70">
                    {s.desc}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>

        {/* Phase 1 lesson list */}
        <section className="mt-20">
          <div className="mb-6 flex items-baseline justify-between">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                Phase 1 · Learning to See
              </h2>
              <p className="mt-1.5 text-[15.5px] font-medium text-foreground">
                Train your eye before you train your hand.
              </p>
            </div>
            <Link
              href="/lessons"
              className="hidden text-[13px] font-semibold text-foreground/65 transition-colors hover:text-foreground sm:inline-flex"
            >
              All lessons →
            </Link>
          </div>

          <ol className="overflow-hidden rounded-xl border border-border bg-card">
            {lessons.map((lesson, i) => (
              <li
                key={lesson.slug}
                className={i === 0 ? "" : "border-t border-border"}
              >
                <Link
                  href={`/lessons/${lesson.slug}`}
                  className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-muted/50 sm:px-5"
                >
                  <span className="w-7 shrink-0 font-mono text-[11.5px] font-semibold tabular-nums text-foreground/55">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-semibold tracking-[-0.005em] text-foreground">
                      {lesson.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[12.5px] font-medium text-foreground/60">
                      {lesson.hook}
                    </p>
                  </div>
                  <span className="hidden font-mono text-[11px] font-semibold tabular-nums text-foreground/55 sm:inline">
                    {lesson.time.read}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-muted-foreground/60 transition-all group-hover:translate-x-0.5 group-hover:text-foreground"
                    strokeWidth={2}
                  />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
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
