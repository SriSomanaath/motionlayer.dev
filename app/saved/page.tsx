import type { Metadata } from "next"
import Link from "next/link"
import { Bookmark, BookOpen } from "lucide-react"
import { ButtonLink } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Saved",
  description: "Lessons you've bookmarked for later.",
}

export default function SavedPage() {
  return (
    <div className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 flex flex-col gap-3">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            Bookmarks
          </span>
          <h1 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[44px]">
            Saved
          </h1>
          <p className="max-w-xl text-[14.5px] font-medium leading-[1.55] text-foreground/70">
            Pin lessons to come back to. Bookmarks live in your browser — synced bookmarks
            arrive with sign-in.
          </p>
        </header>

        <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Bookmark className="h-4 w-4 text-foreground/80" strokeWidth={2.25} fill="currentColor" />
          </div>
          <h2 className="mt-4 text-[16.5px] font-semibold tracking-[-0.01em]">No saved lessons yet</h2>
          <p className="mt-1.5 max-w-sm text-[13.5px] font-medium leading-[1.55] text-foreground/65">
            Open a lesson and bookmark it from the top-right. It'll show up here.
          </p>
          <ButtonLink href="/lessons" variant="secondary" size="sm" className="mt-5">
            <BookOpen className="h-3.5 w-3.5" strokeWidth={2.25} />
            Browse lessons
          </ButtonLink>
          <Link
            href="/"
            className="mt-3 text-[12.5px] font-semibold text-foreground/55 transition-colors hover:text-foreground"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  )
}
