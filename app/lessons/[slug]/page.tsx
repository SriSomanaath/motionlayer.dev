import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Clock, Wrench, Target, Quote } from "lucide-react"
import { lessons, getLessonBySlug, getAdjacentLessons } from "@/content/lessons"
import { phases } from "@/content/types"
import { CodeBlock } from "@/components/code-block"
import { LessonDemo } from "@/components/lesson-demo"
import { LessonCompleteButton } from "@/components/lesson-complete-button"
import { Badge } from "@/components/ui/badge"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const lesson = getLessonBySlug(slug)
  if (!lesson) return { title: "Not found" }
  return {
    title: `${lesson.title}`,
    description: lesson.hook,
    openGraph: {
      title: `Lesson ${String(lesson.number).padStart(2, "0")} — ${lesson.title}`,
      description: lesson.hook,
      type: "article",
    },
  }
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const lesson = getLessonBySlug(slug)
  if (!lesson) notFound()

  const phase = phases.find((p) => p.number === lesson.phase)
  const { prev, next } = getAdjacentLessons(slug)

  return (
    <article className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[12.5px] font-semibold text-foreground/55">
          <Link href="/lessons" className="transition-colors hover:text-foreground">
            Lessons
          </Link>
          <span aria-hidden className="text-foreground/30">/</span>
          {phase && (
            <span>
              Phase {phase.number} · {phase.name}
            </span>
          )}
        </nav>

        {/* Header */}
        <header>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              Lesson {String(lesson.number).padStart(2, "0")}
            </Badge>
            <Badge variant="muted">
              <Clock className="h-3 w-3" strokeWidth={2} />
              {lesson.time.read} read · {lesson.time.challenge} build
            </Badge>
          </div>
          <h1 className="mt-5 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.028em] sm:text-[46px]">
            {lesson.title}
          </h1>

          {/* Hook */}
          <figure className="mt-7 border-l-2 border-border-strong pl-4">
            <Quote className="mb-2 h-3 w-3 text-foreground/40" strokeWidth={2.25} aria-hidden />
            <blockquote className="text-balance text-[17.5px] font-semibold leading-[1.4] tracking-[-0.01em] text-foreground">
              {lesson.hook}
            </blockquote>
          </figure>
        </header>

        {/* Concept */}
        <Section title="Concept">
          <p className="text-pretty text-[15px] font-medium leading-[1.65] text-foreground/90">
            {lesson.concept}
          </p>
        </Section>

        {/* Key concepts */}
        <Section title="Key concepts">
          <ul className="space-y-2.5">
            {lesson.keyConcepts.map((point, i) => (
              <li key={i} className="flex gap-3 text-[14.5px] font-medium leading-[1.55] text-foreground/90">
                <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-foreground/55" />
                <span className="flex-1 text-pretty">{point}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Interactive demo */}
        <Section title="Interactive demo">
          <LessonDemo lesson={lesson} />
        </Section>

        {/* Deep dive */}
        <Section title="Deep dive">
          <p className="text-pretty text-[15px] font-medium leading-[1.65] text-foreground/90">
            {lesson.deepDive}
          </p>
        </Section>

        {/* Code */}
        {lesson.code && (
          <Section title="The code">
            <CodeBlock source={lesson.code.source} language={lesson.code.language} />
          </Section>
        )}

        {/* Challenge */}
        <Section title="The challenge">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-[14.5px] font-medium leading-[1.6] text-foreground/90">{lesson.challenge}</p>
          </div>
        </Section>

        {/* The bar */}
        <Section title="The bar">
          <ul className="overflow-hidden rounded-xl border border-border bg-card">
            <li className="flex items-start gap-3 border-b border-border p-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-mono text-[10.5px] font-bold text-foreground">
                P
              </div>
              <div className="flex-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                  Passing
                </p>
                <p className="mt-1 text-[14px] font-medium leading-[1.55] text-foreground">{lesson.bar.passing}</p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-mono text-[10px] font-bold text-foreground">
                <Target className="h-3 w-3" strokeWidth={2.5} aria-hidden />
              </div>
              <div className="flex-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                  Great
                </p>
                <p className="mt-1 text-[14px] font-medium leading-[1.55] text-foreground">{lesson.bar.great}</p>
              </div>
            </li>
          </ul>
        </Section>

        {/* Mark complete */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4">
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
              Your progress
            </p>
            <p className="mt-1 text-[14px] font-medium text-foreground">
              Mark this lesson complete when you've shipped its challenge.
            </p>
          </div>
          <LessonCompleteButton slug={lesson.slug} />
        </div>

        {/* Meta footer */}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-5 text-[12.5px] font-semibold text-foreground/55">
          <span className="inline-flex items-center gap-1.5">
            <Wrench className="h-3 w-3" strokeWidth={2.25} />
            {lesson.tools}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3 w-3" strokeWidth={2.25} />
            {lesson.time.read} read · {lesson.time.challenge} challenge
          </span>
        </div>

        {/* Prev / Next */}
        <nav
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2"
          aria-label="Lesson navigation"
        >
          {prev ? (
            <Link
              href={`/lessons/${prev.slug}`}
              className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                <ArrowLeft className="h-3 w-3" strokeWidth={2.25} />
                Previous
              </span>
              <span className="mt-1.5 truncate text-[14px] font-semibold tracking-[-0.005em] text-foreground">
                {String(prev.number).padStart(2, "0")} · {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/lessons/${next.slug}`}
              className="group flex flex-col rounded-xl border border-border bg-card p-4 text-right transition-colors hover:bg-muted/40"
            >
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                Next
                <ArrowRight className="h-3 w-3" strokeWidth={2.25} />
              </span>
              <span className="mt-1.5 truncate text-[14px] font-semibold tracking-[-0.005em] text-foreground">
                {String(next.number).padStart(2, "0")} · {next.title}
              </span>
            </Link>
          ) : (
            <div className="flex flex-col rounded-xl border border-dashed border-border bg-card/40 p-4 text-right opacity-70">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                More lessons land weekly
              </span>
              <span className="mt-1.5 text-[14px] font-semibold tracking-[-0.005em] text-foreground">
                Lesson 07 · soon
              </span>
            </div>
          )}
        </nav>
      </div>
    </article>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
        {title}
      </h2>
      {children}
    </section>
  )
}
